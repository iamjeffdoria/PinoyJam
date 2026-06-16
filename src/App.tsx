import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import SignInPage from './pages/SignInPage'
import Dashboard from './pages/Dashboard'
import RoomPage from './pages/RoomPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/sign-in" element={<SignInPage />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/room/:id" element={<RoomPage />} />
    </Routes>
  )
}

export default App