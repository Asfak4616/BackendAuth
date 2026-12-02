import { RouterProvider } from 'react-router'
import router from './app.route'
import { AuthProvider } from '../modules/auth/context/useAuthContext'
import './App.css'

function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  )
}

export default App
