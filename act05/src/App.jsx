import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import UsersPage from './pages/UsersPage'
import UserDetailPage from './pages/UserDetailPage'
import CreateUserPage from './pages/CreateUserPage'
import ProtectedRoute from './routes/ProtectedRoute'
import Layout from './components/Layout'

function App() {
  return (
    <Routes>
      {/* Rutas públicas */}
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />

      {/* Rutas protegidas */}
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/usuarios" element={<UsersPage />} />
          <Route path="/usuarios/:id" element={<UserDetailPage />} />
          <Route path="/usuarios/nuevo" element={<CreateUserPage />} />
        </Route>
      </Route>
    </Routes>
  )
}

export default App
