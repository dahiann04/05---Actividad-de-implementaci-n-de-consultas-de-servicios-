import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Box, Typography, Alert, CircularProgress, Button } from '@mui/material'
import UsersTable from '../components/UsersTable'
import { getAllUsers, deleteUser } from '../services/userService'
import Swal from 'sweetalert2'

function UsersPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const fetchUsers = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await getAllUsers()
      setUsers(data)
    } catch {
      setError('Error al cargar los usuarios.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const handleView = (id) => navigate(`/usuarios/${id}`)

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: '¿Borrar usuario?',
      text: `Se eliminará el usuario con ID #${id}`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d32f2f',
      cancelButtonColor: '#1565c0',
      confirmButtonText: 'Sí, borrar',
      cancelButtonText: 'Cancelar',
    })

    if (!result.isConfirmed) return

    try {
      await deleteUser(id)
      Swal.fire({ icon: 'success', title: 'Eliminado', timer: 1500, showConfirmButton: false })
      setUsers((prev) => prev.filter((u) => u.id !== id))
    } catch {
      Swal.fire({ icon: 'error', title: 'No se pudo borrar el usuario' })
    }
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 600 }}>Usuarios</Typography>
        <Button variant="contained" onClick={() => navigate('/usuarios/nuevo')}>
          + Crear usuario
        </Button>
      </Box>

      {loading && <CircularProgress />}
      {error && <Alert severity="error">{error}</Alert>}
      {!loading && !error && (
        <UsersTable users={users} onView={handleView} onDelete={handleDelete} />
      )}
    </Box>
  )
}

export default UsersPage