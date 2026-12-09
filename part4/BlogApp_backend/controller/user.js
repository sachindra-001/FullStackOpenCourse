const bcrypt = require('bcrypt')
const usersRouter = require('express').Router()
const User = require('../models/user')
const middleware = require('../utils/middleware')

const BLOG_FIELDS = 'url title author likes content'
const PROFILE_FIELDS = 'username name avatarUrl bio title'

const PROFILE_POPULATE = [
  { path: 'blogs', select: BLOG_FIELDS },
  { path: 'followers', select: PROFILE_FIELDS },
  { path: 'following', select: PROFILE_FIELDS },
]

const populateProfile = (query) => query.populate(PROFILE_POPULATE)

usersRouter.post('/', async (request, response, next) => {
  const { username, name, password } = request.body

  if (
    typeof username !== 'string' ||
    typeof password !== 'string' ||
    !username.trim() ||
    !password
  ) {
    return response.status(400).json({
      error: 'username and password are required',
    })
  }

  const trimmedUsername = username.trim()

  if (trimmedUsername.length < 3 || password.length < 3) {
    return response.status(400).json({
      error: 'username and password must be at least 3 characters long',
    })
  }

  try {
    const existingUser = await User.findOne({ username: trimmedUsername })
    if (existingUser) {
      return response
        .status(400)
        .json({ error: 'expected `username` to be unique' })
    }
    const saltRounds = 10
    const passwordHash = await bcrypt.hash(password, saltRounds)
    const user = new User({
      username: trimmedUsername,
      name: typeof name === 'string' ? name.trim() : '',
      passwordHash,
      blogs: [],
    })
    const savedUser = await user.save()
    response.status(201).json(savedUser)
  } catch (exception) {
    next(exception)
  }
})

usersRouter.get('/', async (request, response, next) => {
  try {
    const users = await User.find({}).populate('blogs', BLOG_FIELDS)

    response.json(users)
  } catch (exception) {
    next(exception)
  }
})

usersRouter.get(
  '/me/dashboard',
  middleware.userExtractor,
  async (request, response, next) => {
    try {
      const user = await User.findById(request.user._id).populate(
        'blogs',
        BLOG_FIELDS,
      )

      if (!user) {
        return response.status(404).json({ error: 'user not found' })
      }

      const blogs = user.blogs || []
      const totalBlogs = blogs.length
      const totalLikes = blogs.reduce((sum, blog) => sum + (blog.likes || 0), 0)

      response.json({
        user,
        stats: {
          totalBlogs,
          totalLikes,
          totalFollowers: (user.followers || []).length,
          totalFollowing: (user.following || []).length,
        },
        blogs,
      })
    } catch (exception) {
      next(exception)
    }
  },
)

usersRouter.post(
  '/:id/follow',
  middleware.userExtractor,
  async (request, response, next) => {
    try {
      const targetId = request.params.id

      if (targetId === request.user._id.toString()) {
        return response.status(400).json({ error: 'you cannot follow yourself' })
      }

      const target = await User.findById(targetId)
      if (!target) {
        return response.status(404).json({ error: 'user not found' })
      }

      const alreadyFollowing = (request.user.following || []).some(
        (id) => id.toString() === targetId,
      )

      if (alreadyFollowing) {
        return response
          .status(400)
          .json({ error: 'you are already following this user' })
      }

      request.user.following = (request.user.following || []).concat(target._id)
      target.followers = (target.followers || []).concat(request.user._id)

      await request.user.save()
      await target.save()

      await populateProfile(target)

      response.json({ following: true, profile: target })
    } catch (exception) {
      next(exception)
    }
  },
)

usersRouter.delete(
  '/:id/follow',
  middleware.userExtractor,
  async (request, response, next) => {
    try {
      const targetId = request.params.id

      if (targetId === request.user._id.toString()) {
        return response.status(400).json({ error: 'you cannot follow yourself' })
      }

      const target = await User.findById(targetId)
      if (!target) {
        return response.status(404).json({ error: 'user not found' })
      }

      const isFollowing = (request.user.following || []).some(
        (id) => id.toString() === targetId,
      )

      if (!isFollowing) {
        return response
          .status(400)
          .json({ error: 'you are not following this user' })
      }

      request.user.following = (request.user.following || []).filter(
        (id) => id.toString() !== targetId,
      )
      target.followers = (target.followers || []).filter(
        (id) => id.toString() !== request.user._id.toString(),
      )

      await request.user.save()
      await target.save()

      await populateProfile(target)

      response.json({ following: false, profile: target })
    } catch (exception) {
      next(exception)
    }
  },
)

usersRouter.get('/:id', async (request, response, next) => {
  try {
    const user = await populateProfile(User.findById(request.params.id))

    if (!user) {
      return response.status(404).json({ error: 'user not found' })
    }

    response.json(user)
  } catch (exception) {
    next(exception)
  }
})

usersRouter.put(
  '/:id',
  middleware.userExtractor,
  async (request, response, next) => {
    try {
      if (request.user._id.toString() !== request.params.id) {
        return response
          .status(403)
          .json({ error: 'forbidden: you can only edit your own profile' })
      }

      const { name, title, bio, avatarUrl, location, website } = request.body
      const updates = {}

      if (name !== undefined) updates.name = String(name).trim()
      if (title !== undefined) updates.title = String(title).trim()
      if (bio !== undefined) updates.bio = String(bio).trim()
      if (avatarUrl !== undefined) updates.avatarUrl = String(avatarUrl).trim()
      if (location !== undefined) updates.location = String(location).trim()
      if (website !== undefined) updates.website = String(website).trim()

      const updatedUser = await User.findByIdAndUpdate(
        request.params.id,
        updates,
        { new: true, runValidators: true },
      )

      if (!updatedUser) {
        return response.status(404).json({ error: 'user not found' })
      }

      await populateProfile(updatedUser)

      response.json(updatedUser)
    } catch (exception) {
      next(exception)
    }
  },
)

module.exports = usersRouter
