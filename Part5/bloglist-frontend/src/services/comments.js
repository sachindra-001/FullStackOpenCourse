import axios from 'axios'

let token = null

const setToken = (newToken) => {
  token = newToken ? `Bearer ${newToken}` : null
}

const getByBlogId = async (blogId) => {
  const response = await axios.get(`/api/blogs/${blogId}/comments`)
  return response.data
}

const create = async (blogId, content) => {
  const config = {
    headers: { Authorization: token },
  }
  const response = await axios.post(
    `/api/blogs/${blogId}/comments`,
    { content },
    config,
  )
  return response.data
}

const update = async (commentId, content) => {
  const config = {
    headers: { Authorization: token },
  }
  const response = await axios.put(
    `/api/comments/${commentId}`,
    { content },
    config,
  )
  return response.data
}

const remove = async (commentId) => {
  const config = {
    headers: { Authorization: token },
  }
  await axios.delete(`/api/comments/${commentId}`, config)
}

export default { setToken, getByBlogId, create, update, remove }
