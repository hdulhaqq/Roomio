import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, ArrowRight, Users } from 'lucide-react'
import RoomioLogo from '../components/RoomioLogo'
import roomioIcon from '../assets/roomio-icon.png'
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
    <div className="auth-hero-page">
      {/* Full-bleed background photo */}
      <img
        src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80"
        alt="Ruang kolaborasi Roomio"
        className="auth-hero-bg"
      />
      <div className="auth-hero-scrim" />

      <div className="auth-hero-shell">
        {/* Top bar */}
        <header className="auth-hero-topbar">
          <Link to="/login" className="auth-hero-brand">
            <img src={roomioIcon} alt="Roomio" className="auth-hero-brand-icon" />
            <span className="auth-hero-brand-text">
              room<span>io</span>
            </span>
          </Link>

          <nav className="auth-hero-nav" aria-label="Navigasi utama">
            <Link to="/register" className="auth-hero-nav-link">
              Register
            </Link>
            <Link to="/login" className="auth-hero-nav-btn">
              Log In
            </Link>
          </nav>
        </header>

        {/* Main 2-column content: Left headline + Right floating card */}
        <main className="auth-hero-main">
          <div className="auth-hero-left">
            <h1 className="auth-hero-headline">
              Every great idea
              <br />
              needs the right space.
            </h1>
            <p className="auth-hero-sub">
              Login dan mulai jadwalkan ruang diskusi kampus Anda dengan mudah.
            </p>
          </div>

          <div className="auth-hero-right">
            <section
              className="auth-floating-card"
              aria-labelledby="login-heading"
            >
              <RoomioLogo variant="vertical" />

              <h2 id="login-heading" className="auth-card-title">
                Login ke akun Anda
              </h2>

              <form className="register-form" onSubmit={handleSubmit} noValidate>
                <div className="auth-labeled-field">
                  <label htmlFor="login-email">Email</label>
                  <div className="input-group">
                    <span className="input-icon-left" aria-hidden="true">
                      <Mail size={16} strokeWidth={1.8} />
                    </span>
                    <input
                      id="login-email"
                      type="email"
                      name="email"
                      className="form-input"
                      placeholder="Masukkan email Anda"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value)
                        if (feedback.message)
                          setFeedback({ type: '', message: '' })
                      }}
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>

                <div className="auth-labeled-field">
                  <label htmlFor="login-password">Password</label>
                  <div className="input-group">
                    <span className="input-icon-left" aria-hidden="true">
                      <Lock size={16} strokeWidth={1.8} />
                    </span>
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      className="form-input"
                      placeholder="Masukkan password Anda"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value)
                        if (feedback.message)
                          setFeedback({ type: '', message: '' })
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

            <Link to="/members" className="login-members-link floating">
              <Users size={15} />
              <span>Kenalan dengan developer Roomio</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </main>

        <footer className="auth-hero-footer">
          &copy;2026 Kelompok 5. All rights reserved
        </footer>
      </div>
    </div>
  )
}
