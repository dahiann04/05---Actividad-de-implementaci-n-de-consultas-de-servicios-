import { useState } from 'react'
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Grid, Typography, IconButton, Divider, Box
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import PersonAddIcon from '@mui/icons-material/PersonAdd'
import AppInput from './AppInput'
import AppButton from './AppButton'
import { createUser } from '../services/userService'
import Swal from 'sweetalert2'

const initialState = {
  email: '', username: '', password: '',
  firstname: '', lastname: '', phone: '',
  city: '', street: '', number: '', zipcode: '',
}

// Validación de formulario
function validate(form) {
  const errors = {}
  if (!form.email) errors.email = 'El email es requerido'
  else if (!/\S+@\S+\.\S+/.test(form.email)) errors.email = 'Email inválido'
  if (!form.username) errors.username = 'El usuario es requerido'
  if (!form.password || form.password.length < 6) errors.password = 'Mínimo 6 caracteres'
  if (!form.firstname) errors.firstname = 'El nombre es requerido'
  if (!form.lastname) errors.lastname = 'El apellido es requerido'
  if (!form.phone) errors.phone = 'El teléfono es requerido'
  return errors
}

function CreateUserModal({ open, onClose, onSuccess }) {
  const [form, setForm] = useState(initialState)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const handleSubmit = async () => {
    const validationErrors = validate(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setLoading(true)
    try {
      const newUser = {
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
          geolocation: { lat: '0', long: '0' },
        },
      }
      await createUser(newUser)
      Swal.fire({
        icon: 'success',
        title: '¡Usuario creado!',
        text: 'El usuario fue registrado exitosamente.',
        confirmButtonColor: '#1565c0',
      })
      setForm(initialState)
      setErrors({})
      onSuccess?.()
      onClose()
    } catch {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'No se pudo crear el usuario.',
        confirmButtonColor: '#d32f2f',
      })
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    setForm(initialState)
    setErrors({})
    onClose()
  }

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1, bgcolor: '#1565c0', color: 'white' }}>
        <PersonAddIcon />
        <Typography variant="h6" sx={{ flex: 1 }}>Crear nuevo usuario</Typography>
        <IconButton onClick={handleClose} sx={{ color: 'white' }}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        <Typography variant="subtitle2" color="primary" sx={{ mb: 1, fontWeight: 700 }}>
          Información personal
        </Typography>
        <Grid container spacing={1}>
          <Grid item xs={6}>
            <AppInput name="firstname" label="Nombre" value={form.firstname} onChange={handleChange} error={errors.firstname} />
          </Grid>
          <Grid item xs={6}>
            <AppInput name="lastname" label="Apellido" value={form.lastname} onChange={handleChange} error={errors.lastname} />
          </Grid>
        </Grid>
        <AppInput name="phone" label="Teléfono" value={form.phone} onChange={handleChange} error={errors.phone} />

        <Divider sx={{ my: 1 }} />
        <Typography variant="subtitle2" color="primary" sx={{ mb: 1, fontWeight: 700 }}>
          Cuenta
        </Typography>
        <AppInput name="email" label="Email" type="email" value={form.email} onChange={handleChange} error={errors.email} />
        <AppInput name="username" label="Usuario" value={form.username} onChange={handleChange} error={errors.username} />
        <AppInput name="password" label="Contraseña" type="password" value={form.password} onChange={handleChange} error={errors.password} />

        <Divider sx={{ my: 1 }} />
        <Typography variant="subtitle2" color="primary" sx={{ mb: 1, fontWeight: 700 }}>
          Dirección (opcional)
        </Typography>
        <Grid container spacing={1}>
          <Grid item xs={6}>
            <AppInput name="city" label="Ciudad" value={form.city} onChange={handleChange} />
          </Grid>
          <Grid item xs={6}>
            <AppInput name="zipcode" label="Código Postal" value={form.zipcode} onChange={handleChange} />
          </Grid>
          <Grid item xs={8}>
            <AppInput name="street" label="Calle" value={form.street} onChange={handleChange} />
          </Grid>
          <Grid item xs={4}>
            <AppInput name="number" label="Número" type="number" value={form.number} onChange={handleChange} />
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions sx={{ p: 2, gap: 1 }}>
        <AppButton variant="outlined" color="inherit" onClick={handleClose}>Cancelar</AppButton>
        <AppButton loading={loading} onClick={handleSubmit} startIcon={<PersonAddIcon />}>
          Crear usuario
        </AppButton>
      </DialogActions>
    </Dialog>
  )
}

export default CreateUserModal
