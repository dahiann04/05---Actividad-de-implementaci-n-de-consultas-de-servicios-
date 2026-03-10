import { Box, Typography, Button } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function HomePage() {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#1565c0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Box sx={{ textAlign: 'center' }}>
        <Typography variant="h3" sx={{ color: 'white', fontWeight: 700, mb: 1 }}>
          FakeStore Admin
        </Typography>
        <Typography variant="h6" sx={{ color: 'rgba(255,255,255,0.8)', mb: 4 }}>
          Gestión de usuarios
        </Typography>
        <Button
          variant="contained"
          size="large"
          onClick={() => navigate(isAuthenticated ? '/usuarios' : '/login')}
          sx={{ bgcolor: 'white', color: '#1565c0', fontWeight: 700, '&:hover': { bgcolor: '#e3f2fd' } }}
        >
          {isAuthenticated ? 'Ir al Panel' : 'Iniciar Sesión'}
        </Button>
      </Box>
    </Box>
  )
}

export default HomePage