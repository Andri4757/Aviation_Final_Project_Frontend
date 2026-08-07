import React, { useState } from 'react'
import { apiRequest } from '../api.js'

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('admin')
  const [password, setPassword] = useState('admin123')
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    const credentials = { username, password }

    try {
      await apiRequest('/airports', credentials)
      onLogin(credentials)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main className="login-page">
      <form className="card login-card" onSubmit={handleSubmit}>
        <h1>Aviation Login</h1>
        <p>Enter the username and password required by the API.</p>

        <label>Username</label>
        <input value={username} onChange={e => setUsername(e.target.value)} required />

        <label>Password</label>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />

        {error && <p className="error">{error}</p>}
        <button type="submit">Login</button>
      </form>
    </main>
  )
}
