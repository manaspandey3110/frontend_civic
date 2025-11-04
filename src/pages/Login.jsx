import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

 const handleLogin = async (e) => {
  e.preventDefault()
  try {
    const res = await axios.post('/api/auth/login', { email, password })

    // Save to localStorage
    localStorage.setItem('token', res.data.token)
    localStorage.setItem('userId', res.data.user.id)
    localStorage.setItem('role', res.data.user.role)  // ← CRITICAL

    // Set default header for all future requests
    axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`

    // Role-based redirect
    if (res.data.user.role === 'admin') {
      navigate('/admin', { replace: true })  // ← GO TO ADMIN
    } else {
      navigate('/dashboard', { replace: true })  // ← CITIZEN
    }
  } catch (err) {
    alert('Login failed: ' + (err.response?.data?.message || 'Check credentials'))
  }
}


  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          CivicPulse
        </h1>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 border border-gray-300 rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 border border-gray-300 rounded-xl mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:from-blue-700"
          >
            Login
          </button>
        </form>
        <p className="text-center mt-4 text-sm text-gray-500">
          Demo: admin@city.gov / password123
        </p>
      </div>
    </div>
  )
}