import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import '../styles/auth.css'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!email || !password) {
      window.alert('Please enter both email and password.')
      return
    }
    navigate('/dashboard')
  }

  return (
    <div
      className="auth-page"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1400')`
      }}
    >
      <nav className="auth-navbar">
        <div className="auth-navbar-brand">Light Bootstrap Dashboard Pro React</div>
        <div className="auth-navbar-links">
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/register">Register</NavLink>
          <NavLink to="/login" className="active">Login</NavLink>
        </div>
      </nav>

      <div className="auth-body">
        <div className="login-card">
          <h2>Login</h2>
          <form onSubmit={handleSubmit}>
            <div className="auth-form-group">
              <label htmlFor="login-email">Email Address</label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter email"
              />
            </div>

            <div className="auth-form-group">
              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Password"
              />
            </div>

            <label className="auth-checkbox">
              <input type="checkbox" defaultChecked />
              Subscribe To Newsletter
            </label>

            <button className="btn-login" type="submit">Login</button>
          </form>
        </div>
      </div>

      <div className="auth-footer">
        <div>
          <a href="#">Home</a>
          <a href="#">Company</a>
          <a href="#">Portfolio</a>
          <a href="#">Blog</a>
        </div>
        <div>© 2026 <span><a href="#">Creative Tim</a></span>, made with love for a better web</div>
      </div>
    </div>
  )
}
