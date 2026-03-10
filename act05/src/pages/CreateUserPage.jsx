import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Box, Typography, Paper, Grid, Divider, Button } from '@mui/material'
import AppInput from '../components/AppInput'
import { createUser } from '../services/userService'
import Swal from 'sweetalert2'

const initial = {
  email: '', username: '', password: '',
  firstname: '', lastname: '', phone: '',
  city: '', street: '', number: '', zipcode: '',
}

function validate(f) {
  const e = {}
  if (!f.email) e.email = 'Requerido'
  else if (!/\S+@\S+\.\S+/.test(f.email)) e.email = 'Email inválido'
  if (!f.username) e.username = 'Requerido'
  if (!f.password || f.password.length < 6) e.password = 'Mínimo 6 caracteres'
  if (!f.firstname) e.firstname = 'Requerido'
  if (!f.lastname) e.lastname = 'Requerido'
  if (!f.phone) e.phone = 'Requerido'
  return e
}

function CreateUserPage() {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const handleSubmit = async () => {
    const v = validate(form)
    if (Object.keys(v).length > 0) { setErrors(v); return }

    setLoading(true)
    try {
      await createUser({
        email: form.email,
        username: form.username,
        password: form.password,
        name: { firstname: form.firstname, lastname: form.lastname },
        phone: form.phone,
        address: {
          city: form.city,
          street: form.street,
          number: Number(form.number),
          zipcode: form.zipcode,
        },
      })
      Swal.fire({ icon: 'success', title: '¡Usuario creado!', confirmButtonColor: '#1565c0' })
      navigate('/usuarios')
    } catch {
      Swal.fire({ icon: 'error', title: 'Error al crear usuario', confirmButtonColor: '#d32f2f' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box>
      <Button variant="outlined" onClick={() => navigate('/usuarios')} sx={{ mb: 2 }}>
        ← Volver
      </Button>

      <Paper sx={{ p: 3, maxWidth: 600 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Nuevo Usuario</Typography>

        <Typography variant="subtitle2" sx={{ mb: 1 }}>Datos personales</Typography>
        <Grid container spacing={1}>
          <Grid item xs={6}>
            <AppInput name="firstname" label="Nombre" value={form.firstname} onChange={handleChange} error={errors.firstname} />
          </Grid>
          <Grid item xs={6}>
            <AppInput name="lastname" label="Apellido" value={form.lastname} onChange={handleChange} error={errors.lastname} />
          </Grid>
        </Grid>
        <AppInput name="phone" label="Teléfono" value={form.phone} onChange={handleChange} error={errors.phone} />

        <Divider sx={{ my: 2 }} />
        <Typography variant="subtitle2" sx={{ mb: 1 }}>Cuenta</Typography>
        <AppInput name="email" label="Email" value={form.email} onChange={handleChange} error={errors.email} />
        <AppInput name="username" label="Usuario" value={form.username} onChange={handleChange} error={errors.username} />
        <AppInput name="password" label="Contraseña" type="password" value={form.password} onChange={handleChange} error={errors.password} />

        <Divider sx={{ my: 2 }} />
        <Typography variant="subtitle2" sx={{ mb: 1 }}>Dirección (opcional)</Typography>
        <Grid container spacing={1}>
          <Grid item xs={6}>
            <AppInput name="city" label="Ciudad" value={form.city} onChange={handleChange} />
          </Grid>
          <Grid item xs={6}>
            <AppInput name="zipcode" label="C.P." value={form.zipcode} onChange={handleChange} />
          </Grid>
          <Grid item xs={8}>
            <AppInput name="street" label="Calle" value={form.street} onChange={handleChange} />
          </Grid>
          <Grid item xs={4}>
            <AppInput name="number" label="Número" type="number" value={form.number} onChange={handleChange} />
          </Grid>
        </Grid>

        <Button
          variant="contained"
          fullWidth
          onClick={handleSubmit}
          disabled={loading}
          sx={{ mt: 2 }}
        >
          {loading ? 'Creando...' : 'Crear usuario'}
        </Button>
      </Paper>
    </Box>
  )
}

export default CreateUserPage