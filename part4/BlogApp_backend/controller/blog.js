const blogRouter = require('express').Router()
const Blog = require('../models/blog')
const Comment = require('../models/comment')
const User = require('../models/user')
const middleware = require('../utils/middleware')
const { escapeRegex } = require('../utils/search')

const USER_POPULATE = {
  username: 1,
  name: 1,
  avatarUrl: 1,
  bio: 1,
  title: 1,
}

blogRouter.get('/', async (request, response, next) => {
  try {
    const search =
      typeof request.query.search === 'string' ? request.query.search.trim() : ''

    const filter = {}

    if (search) {
      const regex = new RegExp(escapeRegex(search), 'i')
      const matchingUsers = await User.find({
        $or: [{ username: regex }, { name: regex }],
      }).select('_id')

      filter.$or = [
        { title: regex },
        { author: regex },
        { content: regex },
        { user: { $in: matchingUsers.map((user) => user._id) } },
      ]
    }

    const blogs = await Blog.find(filter).populate('user', USER_POPULATE)
    response.json(blogs)
  } catch (exception) {
    next(exception)
  }
})

blogRouter.post('/', middleware.userExtractor, async (request, response, next) => {
  const body = request.body

  if (!body.title || !body.url) {
    return response.status(400).json({ error: 'title and url are required' })
  }

  try {
    const user = request.user

    const blog = new Blog({
      title: body.title,
      author: body.author,
      url: body.url,
      content: typeof body.content === 'string' ? body.content.trim() : '',
      likes: body.likes || 0,
      user: user._id,
    })

    const savedBlog = await blog.save()
    user.blogs = user.blogs.concat(savedBlog._id)
    await user.save()

    await savedBlog.populate('user', USER_POPULATE)

    response.status(201).json(savedBlog)
  } catch (exception) {
    next(exception)
  }
})

blogRouter.delete(
  '/:id',
  middleware.userExtractor,
  async (request, response, next) => {
    try {
      const blog = await Blog.findById(request.params.id)
      if (!blog) {
        return response.status(404).json({ error: 'blog not found' })
      }

      if (blog.user && blog.user.toString() !== request.user._id.toString()) {
        return response
          .status(403)
          .json({ error: 'forbidden: only the creator can delete this blog' })
      }

      await Blog.findByIdAndDelete(request.params.id)
      await Comment.deleteMany({ blog: request.params.id })
      request.user.blogs = request.user.blogs.filter(
        (b) => b.toString() !== request.params.id,
      )
      await request.user.save()

      response.status(204).end()
    } catch (exception) {
      next(exception)
    }
  },
)

blogRouter.put('/:id', async (request, response, next) => {
  try {
    const { author, title, url, content, likes } = request.body
    const blog = await Blog.findById(request.params.id)

    if (!blog) {
      return response.status(404).end()
    }

    if (author !== undefined) blog.author = author
    if (title !== undefined) blog.title = title
    if (url !== undefined) blog.url = url
    if (content !== undefined) blog.content = String(content).trim()
    if (likes !== undefined) blog.likes = likes

    const updatedBlog = await blog.save()
    await updatedBlog.populate('user', USER_POPULATE)

    response.json(updatedBlog)
  } catch (error) {
    next(error)
  }
})

blogRouter.post(
  '/:id/like',
  middleware.userExtractor,
  async (request, response, next) => {
    try {
      const userId = request.user._id
      const existingBlog = await Blog.findById(request.params.id)
      if (!existingBlog) {
        return response.status(404).json({ error: 'blog not found' })
      }

      const alreadyLiked = (existingBlog.likedBy || []).some(
        (id) => id.toString() === userId.toString(),
      )

      const updatedBlog = alreadyLiked
        ? await Blog.findOneAndUpdate(
          { _id: existingBlog._id, likedBy: userId },
          [
            {
              $set: {
                likedBy: {
                  $setDifference: [{ $ifNull: ['$likedBy', []] }, [userId]],
                },
                likes: {
                  $max: [0, { $subtract: [{ $ifNull: ['$likes', 0] }, 1] }],
                },
              },
            },
          ],
          { new: true, updatePipeline: true },
        )
        : await Blog.findOneAndUpdate(
          { _id: existingBlog._id, likedBy: { $ne: userId } },
          [
            {
              $set: {
                likedBy: {
                  $setUnion: [{ $ifNull: ['$likedBy', []] }, [userId]],
                },
                likes: { $add: [{ $ifNull: ['$likes', 0] }, 1] },
              },
            },
          ],
          { new: true, updatePipeline: true },
        )

      const blog = updatedBlog || (await Blog.findById(request.params.id))
      if (!blog) {
        return response.status(404).json({ error: 'blog not found' })
      }

      await blog.populate('user', USER_POPULATE)

      response.json(blog)
    } catch (exception) {
      next(exception)
    }
  },
)

blogRouter.get('/:id/comments', async (request, response, next) => {
  try {
    const blog = await Blog.findById(request.params.id)
    if (!blog) {
      return response.status(404).json({ error: 'blog not found' })
    }

    const comments = await Comment.find({ blog: request.params.id })
      .sort({ createdAt: -1 })
      .populate('user', {
        username: 1,
        name: 1,
        avatarUrl: 1,
      })

    response.json(comments)
  } catch (exception) {
    next(exception)
  }
})

blogRouter.post(
  '/:id/comments',
  middleware.userExtractor,
  async (request, response, next) => {
    try {
      const content =
        typeof request.body.content === 'string'
          ? request.body.content.trim()
          : ''

      if (!content) {
        return response
          .status(400)
          .json({ error: 'comment content is required' })
      }

      const blog = await Blog.findById(request.params.id)
      if (!blog) {
        return response.status(404).json({ error: 'blog not found' })
      }

      const comment = new Comment({
        content,
        blog: blog._id,
        user: request.user._id,
      })

      const savedComment = await comment.save()
      await savedComment.populate('user', {
        username: 1,
        name: 1,
        avatarUrl: 1,
      })

      response.status(201).json(savedComment)
    } catch (exception) {
      next(exception)
    }
  },
)

blogRouter.get('/:id', async (request, response, next) => {
  try {
    const blog = await Blog.findById(request.params.id).populate(
      'user',
      USER_POPULATE,
    )

    if (!blog) {
      return response.status(404).json({ error: 'blog not found' })
    }

    response.json(blog)
  } catch (exception) {
    next(exception)
  }
})

module.exports = blogRouter
