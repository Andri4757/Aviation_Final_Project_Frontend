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
    <div className="app-shell">

      <header className="site-header">
        <div className="brand">
          <div className="brand-mark">✈</div>

          <div>
            <h1>Aviation Management System</h1>
            <p>Arrivals • Departures • Airport Operations</p>
          </div>
        </div>

        <nav>
          <button
            className={page === 'home' ? 'active' : ''}
            onClick={() => setPage('home')}
          >
            ✈ Flights
          </button>

          <button
            className={page === 'admin' ? 'active' : ''}
            onClick={() => setPage('admin')}
          >
            ⚙ Admin
          </button>

          <button
            className="logout-button"
            onClick={() => setCredentials(null)}
          >
            Logout
          </button>
        </nav>
      </header>

      <main className="container">
        {page === 'home'
          ? <HomePage credentials={credentials} />
          : <AdminPage credentials={credentials} />
        }
      </main>

    </div>
  )
}