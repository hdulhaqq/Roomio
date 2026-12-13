import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, ArrowRight, Users } from 'lucide-react'
import RoomioLogo from '../components/RoomioLogo'
import { useApp } from '../context/AppContext'
import { API_BASE_URL } from '../config'

export default function Login() {
  const navigate = useNavigate()
  const { loginUser } = useApp()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [feedback, setFeedback] = useState({ type: '', message: '' })

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!email.trim() || !password.trim()) {
      setFeedback({
        type: 'error',
        message: 'Masukkan email dan password Anda.',
      })
      return
    }

    setLoading(true)
    setFeedback({ type: '', message: '' })

    try {
      const res = await fetch(`${API_BASE_URL}/api/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const data = await res.json()

      if (!res.ok) {
        setFeedback({
          type: 'error',
          message: data.message || 'Login gagal. Periksa kembali akun Anda.',
        })
        setLoading(false)
        return
      }

      loginUser(data.user)
      if (data.user.role === 'admin') {
        navigate('/admin')
      } else {
        navigate('/dashboard')
      }
    } catch {
      setFeedback({
        type: 'error',
        message:
          'Gagal terhubung ke backend Python. Pastikan server backend/app.py sedang berjalan.',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="register-page">
      <header className="navbar">
        <RoomioLogo variant="horizontal" to="/login" />
        <nav className="navbar-actions" aria-label="Navigasi utama">
          <Link to="/register" className="nav-link">
            Register
          </Link>
          <Link to="/login" className="nav-btn-login">
            Log In
          </Link>
        </nav>
      </header>

      <main className="register-main">
        <div className="login-stack">
          <section className="register-card" aria-labelledby="login-heading">
          <RoomioLogo variant="vertical" />

          <h1 id="login-heading" className="register-title">
            Login ke akun Anda
          </h1>

          <form className="register-form" onSubmit={handleSubmit} noValidate>
            <div className="input-group">
              <span className="input-icon-left" aria-hidden="true">
                <Mail size={16} strokeWidth={1.8} />
              </span>
              <input
                type="email"
                name="email"
                className="form-input"
                placeholder="Email"
                aria-label="Email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (feedback.message) setFeedback({ type: '', message: '' })
                }}
                autoComplete="email"
                required
              />
            </div>

            <div className="input-group">
              <span className="input-icon-left" aria-hidden="true">
                <Lock size={16} strokeWidth={1.8} />
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                className="form-input"
                placeholder="Password"
                aria-label="Password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  if (feedback.message) setFeedback({ type: '', message: '' })
                }}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="input-toggle-btn"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword ? 'Sembunyikan password' : 'Lihat password'
                }
              >
                {showPassword ? (
                  <EyeOff size={17} strokeWidth={1.8} />
                ) : (
                  <Eye size={17} strokeWidth={1.8} />
                )}
              </button>
            </div>

            <div className="forgot-row">
              <button
                type="button"
                className="forgot-link"
                onClick={() =>
                  setFeedback({
                    type: 'info',
                    message:
                      'Hubungi Admin Unit Kampus (admin@roomio.ac.id) untuk reset kata sandi.',
                  })
                }
              >
                Lupa kata sandi?
              </button>
            </div>

            {feedback.message && (
              <p className={`form-feedback ${feedback.type}`} role="alert">
                {feedback.message}
              </p>
            )}

            <button
              type="submit"
              className="submit-btn submit-btn-icon"
              disabled={loading}
            >
              <span>{loading ? 'Memproses...' : 'Login'}</span>
              {!loading && <ArrowRight size={16} />}
            </button>
          </form>

          <p className="login-prompt">
            Belum punya akun?{' '}
            <Link to="/register" className="login-link">
              Register
            </Link>
          </p>
        </section>

          <Link to="/members" className="login-members-link">
            <Users size={15} />
            <span>Kenalan dengan developer Roomio</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </main>

      <footer className="footer">
        &copy;2026 Kelompok 5. All rights reserved
      </footer>
    </div>
  )
}
