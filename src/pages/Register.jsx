import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { MdShield, MdSupportAgent, MdRocketLaunch } from 'react-icons/md'
import '../styles/auth.css'

export default function Register() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!name || !email || !password || !confirmPassword) {
      window.alert('Please complete all fields before registering.')
      return
    }
    if (password !== confirmPassword) {
      window.alert('Passwords do not match.')
      return
    }
    window.alert(`Registered successfully as ${name}`)
    navigate('/login')
  }

  return (
    <div
      className="auth-page register-page"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1400')`
      }}
    >
      <nav className="auth-navbar">
        <div className="auth-navbar-brand">Light Bootstrap Dashboard Pro React</div>
        <div className="auth-navbar-links">
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/register" className="active">Register</NavLink>
          <NavLink to="/login">Login</NavLink>
        </div>
      </nav>

      <div className="auth-body register-body">
        <div className="register-features">
          <h1>Build your account in seconds</h1>
          <p className="subtitle">Get access to analytics, workflows and premium dashboard tools designed for teams.</p>

          <div className="feature-item">
            <div className="feature-icon"><MdRocketLaunch /></div>
            <div className="feature-text">
              <h3>Fast onboarding</h3>
              <p>Start with an intuitive registration flow and access your workspace instantly.</p>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon"><MdShield /></div>
            <div className="feature-text">
              <h3>Secure account</h3>
              <p>Strong password checks and modern auth styling that feels smooth and reliable.</p>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon"><MdSupportAgent /></div>
            <div className="feature-text">
              <h3>Expert support</h3>
              <p>Enjoy responsive design with friendly UI feedback across every page.</p>
            </div>
          </div>
        </div>

        <div className="register-card">
          <h2>Create account</h2>
          <form onSubmit={handleSubmit} className="register-form">
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Full Name"
            />
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Email address"
            />
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Password"
            />
            <input
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="Confirm password"
            />
            <button className="btn-register" type="submit">Create account</button>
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
