import api from './api'

// POST /auth/login
export const loginService = async (username, password) => {
  const response = await api.post('/auth/login', { username, password })
  return response.data // { token: "..." }
}
