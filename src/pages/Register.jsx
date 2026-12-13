import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { User, Mail, Lock, Eye, EyeOff } from 'lucide-react'
import RoomioLogo from '../components/RoomioLogo'
import { API_BASE_URL } from '../config'

export default function Register() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [feedback, setFeedback] = useState({ type: '', message: '' })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (feedback.message) {
      setFeedback({ type: '', message: '' })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.fullName.trim() || !formData.email.trim()) {
      setFeedback({
        type: 'error',
        message: 'Nama lengkap dan email wajib diisi.',
      })
      return
    }

    if (formData.password.length < 6) {
      setFeedback({
        type: 'error',
        message: 'Password minimal 6 karakter.',
      })
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setFeedback({
        type: 'error',
        message: 'Konfirmasi password tidak cocok.',
      })
      return
    }

    setLoading(true)
    try {
      const res = await fetch(`${API_BASE_URL}/api/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          password: formData.password,
        }),
      })
      const data = await res.json()

      if (!res.ok) {
        setFeedback({
          type: 'error',
          message: data.message || 'Registrasi gagal.',
        })
        setLoading(false)
        return
      }

      setFeedback({
        type: 'success',
        message: 'Registrasi berhasil! Mengalihkan ke halaman login...',
      })
      setTimeout(() => {
        navigate('/login')
      }, 900)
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
          <Link to="/register" className="nav-link active">
            Register
          </Link>
          <Link to="/login" className="nav-btn-login">
            Log In
          </Link>
        </nav>
      </header>

      <main className="register-main">
        <section className="register-card" aria-labelledby="register-heading">
          <RoomioLogo variant="vertical" />

          <h1 id="register-heading" className="register-title">
            Buat Akun Baru
          </h1>

          <form className="register-form" onSubmit={handleSubmit} noValidate>
            <div className="input-group">
              <span className="input-icon-left" aria-hidden="true">
                <User size={16} strokeWidth={1.8} />
              </span>
              <input
                type="text"
                name="fullName"
                className="form-input"
                placeholder="Nama Lengkap"
                aria-label="Nama Lengkap"
                value={formData.fullName}
                onChange={handleChange}
                autoComplete="name"
                required
              />
            </div>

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
                value={formData.email}
                onChange={handleChange}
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
                value={formData.password}
                onChange={handleChange}
                autoComplete="new-password"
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

            <div className="input-group">
              <span className="input-icon-left" aria-hidden="true">
                <Lock size={16} strokeWidth={1.8} />
              </span>
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                name="confirmPassword"
                className="form-input"
                placeholder="Konfirmasi Password"
                aria-label="Konfirmasi Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                autoComplete="new-password"
                required
              />
              <button
                type="button"
                className="input-toggle-btn"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                aria-label={
                  showConfirmPassword
                    ? 'Sembunyikan konfirmasi password'
                    : 'Lihat konfirmasi password'
                }
              >
                {showConfirmPassword ? (
                  <EyeOff size={17} strokeWidth={1.8} />
                ) : (
                  <Eye size={17} strokeWidth={1.8} />
                )}
              </button>
            </div>

            {feedback.message && (
              <p className={`form-feedback ${feedback.type}`} role="alert">
                {feedback.message}
              </p>
            )}

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Mendaftarkan...' : 'Register'}
            </button>
          </form>

          <p className="login-prompt">
            Sudah punya akun?{' '}
            <Link to="/login" className="login-link">
              Login
            </Link>
          </p>
        </section>
      </main>

      <footer className="footer">
        &copy;2026 Kelompok 5. All rights reserved
      </footer>
    </div>
  )
}
