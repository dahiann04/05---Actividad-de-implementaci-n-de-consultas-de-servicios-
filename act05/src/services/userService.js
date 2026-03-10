import api from './api'

// GET /users - Obtener todos los usuarios
export const getAllUsers = async () => {
  const response = await api.get('/users')
  return response.data
}

// GET /users/:id - Obtener un usuario por ID
export const getUserById = async (id) => {
  const response = await api.get(`/users/${id}`)
  return response.data
}

// POST /users - Crear un nuevo usuario
export const createUser = async (userData) => {
  const response = await api.post('/users', userData)
  return response.data
}

// DELETE /users/:id - Borrar usuario por ID
export const deleteUser = async (id) => {
  const response = await api.delete(`/users/${id}`)
  return response.data
}
