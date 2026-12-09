const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true, // This ensures uniqueness at the DB level
  },
  name: String,
  passwordHash: String,
  title: {
    type: String,
    maxlength: 100,
    default: '',
  },
  bio: {
    type: String,
    maxlength: 300,
    default: '',
  },
  avatarUrl: {
    type: String,
    default: '',
  },
  location: {
    type: String,
    maxlength: 100,
    default: '',
  },
  website: {
    type: String,
    maxlength: 200,
    default: '',
  },
  blogs: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Blog', // This must match the name used in mongoose.model('Blog', ...)
    },
  ],
  followers: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  ],
  following: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  ],
})

userSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()
    delete returnedObject._id
    delete returnedObject.__v
    delete returnedObject.passwordHash // Never reveal the hash
  },
})

const User = mongoose.model('User', userSchema)

module.exports = User
