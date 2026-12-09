import axios from 'axios'

const baseUrl = '/api/users'
let token = null

const setToken = (newToken) => {
  token = newToken ? `Bearer ${newToken}` : null
}

const getAll = async () => {
  const response = await axios.get(baseUrl)
  return response.data
}

const getById = async (id) => {
  const response = await axios.get(`${baseUrl}/${id}`)
  return response.data
}

const updateProfile = async (id, profileData) => {
  const config = {
    headers: { Authorization: token },
  }
  const response = await axios.put(`${baseUrl}/${id}`, profileData, config)
  return response.data
}

const register = async (userData) => {
  const response = await axios.post(baseUrl, userData)
  return response.data
}

const getDashboard = async () => {
  const config = {
    headers: { Authorization: token },
  }
  const response = await axios.get(`${baseUrl}/me/dashboard`, config)
  return response.data
}

const followUser = async (id) => {
  const config = {
    headers: { Authorization: token },
  }
  const response = await axios.post(`${baseUrl}/${id}/follow`, {}, config)
  return response.data
}

const unfollowUser = async (id) => {
  const config = {
    headers: { Authorization: token },
  }
  const response = await axios.delete(`${baseUrl}/${id}/follow`, config)
  return response.data
}

export default {
  setToken,
  getAll,
  getById,
  updateProfile,
  register,
  getDashboard,
  followUser,
  unfollowUser,
}
