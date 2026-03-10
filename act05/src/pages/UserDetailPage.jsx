import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Box, Typography, Paper, Grid,
  Divider, CircularProgress, Alert, Button
} from '@mui/material'
import { getUserById } from '../services/userService'

function UserDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true)
      try {
        const data = await getUserById(id)
        setUser(data)
      } catch {
        setError('No se pudo cargar la información del usuario.')
      } finally {
        setLoading(false)
      }
    }
    fetchUser()
  }, [id])

  if (loading) return <CircularProgress sx={{ mt: 4 }} />

  if (error) return (
    <Box>
      <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>
      <Button variant="outlined" onClick={() => navigate('/usuarios')}>Volver</Button>
    </Box>
  )

  return (
    <Box>
      <Button variant="outlined" onClick={() => navigate('/usuarios')} sx={{ mb: 2 }}>
        ← Volver a usuarios
      </Button>

      <Paper sx={{ p: 3, maxWidth: 600 }}>
        <Typography variant="h6" sx={{ mb: 1 }}>
          {user.name?.firstname} {user.name?.lastname}
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 2 }}>
          @{user.username} — ID #{user.id}
        </Typography>

        <Divider sx={{ mb: 2 }} />

        <Grid container spacing={2}>
          <Grid item xs={6}>
            <Typography variant="body2"><strong>Email:</strong> {user.email}</Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography variant="body2"><strong>Teléfono:</strong> {user.phone || '—'}</Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography variant="body2"><strong>Ciudad:</strong> {user.address?.city || '—'}</Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography variant="body2"><strong>C.P.:</strong> {user.address?.zipcode || '—'}</Typography>
          </Grid>
          <Grid item xs={12}>
            <Typography variant="body2">
              <strong>Dirección:</strong> {user.address?.street} {user.address?.number}
            </Typography>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  )
}

export default UserDetailPage