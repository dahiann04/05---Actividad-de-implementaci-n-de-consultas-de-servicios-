import axios from 'axios'

// Instancia reutilizable de axios usando variable de entorno VITE_
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export default api
