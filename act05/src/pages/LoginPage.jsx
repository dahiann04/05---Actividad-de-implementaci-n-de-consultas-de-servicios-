import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Box, Paper, Typography, Alert } from '@mui/material'
import AppInput from '../components/AppInput'
import AppButton from '../components/AppButton'
import { loginService } from '../services/authService'
import { useAuth } from '../context/AuthContext'

function validate(form) {
  const errors = {}
  if (!form.username) errors.username = 'El usuario es requerido'
  if (!form.password) errors.password = 'La contraseñaa es requerida'
  return errors
}

function LoginPage() {
  const [form, setForm] = useState({ username: '', password: '' })
  const [errors, setErrors] = useState({})
  const [apiError, setApiError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
    setApiError('')
  }

  const handleSubmit = async () => {
    const validationErrors = validate(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    setLoading(true)
    try {
      const data = await loginService(form.username, form.password)
      login(data.token, { username: form.username })
      navigate('/usuarios')
    } catch {
      setApiError('Credenciales incorrectas. Prueba: mor_2314 / 83r5^_')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f9f9f9', display: 'flex', alignItems: 'center', justifyContent: 'center', p: 2 }}>
      <Paper sx={{ p: 4, maxWidth: 400, width: '100%' }}>
        <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
          Iniciar Sesión
        </Typography>

        {apiError && <Alert severity="error" sx={{ mb: 2 }}>{apiError}</Alert>}

        <AppInput
          name="username"
          label="Usuario"
          value={form.username}
          onChange={handleChange}
          error={errors.username}
        />
        <AppInput
          name="password"
          label="Contraseña"
          type="password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
        />

        <AppButton fullWidth loading={loading} onClick={handleSubmit} sx={{ mt: 1 }}>
          Entrar
        </AppButton>

        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textAlign: 'center', mt: 2 }}>
          Prueba: <strong>mor_2314</strong> / <strong>83r5^_</strong>
        </Typography>

        <Box sx={{ textAlign: 'center', mt: 2 }}>
          <Link to="/" style={{ color: '#f8fbff' }}>← Volver al inicio</Link>
        </Box>
      </Paper>
    </Box>
  )
}

export default LoginPage