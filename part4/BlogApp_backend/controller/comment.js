const commentRouter = require('express').Router()
const Comment = require('../models/comment')
const middleware = require('../utils/middleware')

commentRouter.put(
  '/:id',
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

      const comment = await Comment.findById(request.params.id)
      if (!comment) {
        return response.status(404).json({ error: 'comment not found' })
      }

      if (comment.user.toString() !== request.user._id.toString()) {
        return response
          .status(403)
          .json({ error: 'forbidden: you can only edit your own comments' })
      }

      comment.content = content
      const updatedComment = await comment.save()
      await updatedComment.populate('user', {
        username: 1,
        name: 1,
        avatarUrl: 1,
      })

      response.json(updatedComment)
    } catch (exception) {
      next(exception)
    }
  },
)

commentRouter.delete(
  '/:id',
  middleware.userExtractor,
  async (request, response, next) => {
    try {
      const comment = await Comment.findById(request.params.id)
      if (!comment) {
        return response.status(404).json({ error: 'comment not found' })
      }

      if (comment.user.toString() !== request.user._id.toString()) {
        return response
          .status(403)
          .json({ error: 'forbidden: you can only delete your own comments' })
      }

      await Comment.findByIdAndDelete(request.params.id)
      response.status(204).end()
    } catch (exception) {
      next(exception)
    }
  },
)

module.exports = commentRouter
