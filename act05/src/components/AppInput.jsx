import { TextField } from '@mui/material'

// Input reutilizable con soporte para error y helper text
function AppInput({ label, error, helperText, ...rest }) {
  return (
    <TextField
      label={label}
      error={!!error}
      helperText={error || helperText}
      fullWidth
      size="small"
      sx={{ mb: 2 }}
      {...rest}
    />
  )
}

export default AppInput
