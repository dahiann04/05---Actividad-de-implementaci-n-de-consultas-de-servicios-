import { Button, CircularProgress } from '@mui/material'

// Componente botón reutilizable - acepta props para variante, color, icono, loading
function AppButton({ children, loading = false, startIcon, variant = 'contained', color = 'primary', ...rest }) {
  return (
    <Button
      variant={variant}
      color={color}
      startIcon={!loading && startIcon}
      disabled={loading}
      {...rest}
      sx={{ textTransform: 'none', borderRadius: 2, ...rest.sx }}
    >
      {loading ? <CircularProgress size={20} color="inherit" /> : children}
    </Button>
  )
}

export default AppButton
