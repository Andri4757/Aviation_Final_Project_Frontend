import React, { useState } from 'react'
import Login from './components/Login.jsx'
import HomePage from './pages/HomePage.jsx'
import AdminPage from './pages/AdminPage.jsx'

export default function App() {
  const [credentials, setCredentials] = useState(null)
  const [page, setPage] = useState('home')

  if (!credentials) {
    return <Login onLogin={setCredentials} />
  }

  return (
    <div>
      <header className="site-header">
        <div>
          <h1>Aviation Arrivals & Departures</h1>
          <p>Semester 4 Final Sprint</p>
        </div>
        <nav>
          <button className={page === 'home' ? 'active' : ''} onClick={() => setPage('home')}>Flights</button>
          <button className={page === 'admin' ? 'active' : ''} onClick={() => setPage('admin')}>Admin</button>
          <button onClick={() => setCredentials(null)}>Logout</button>
        </nav>
      </header>

      <main className="container">
        {page === 'home'
          ? <HomePage credentials={credentials} />
          : <AdminPage credentials={credentials} />}
      </main>
    </div>
  )
}
