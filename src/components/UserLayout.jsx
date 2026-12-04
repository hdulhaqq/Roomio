import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import RoomioLogo from './RoomioLogo'
import LogoutModal from './LogoutModal'

export default function UserLayout({ children }) {
  const navigate = useNavigate()
  const [logoutOpen, setLogoutOpen] = useState(false)

  return (
    <div className="app-shell">
      <header className="user-navbar">
        <div className="user-navbar-inner">
          <RoomioLogo variant="horizontal" to="/dashboard" />

          <nav className="user-nav-links" aria-label="Navigasi Pengguna">
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `user-nav-link ${isActive ? 'active' : ''}`
              }
            >
              Beranda
            </NavLink>
            <NavLink
              to="/riwayat"
              className={({ isActive }) =>
                `user-nav-link ${isActive ? 'active' : ''}`
              }
            >
              Riwayat
            </NavLink>
            <NavLink
              to="/profil"
              className={({ isActive }) =>
                `user-nav-link ${isActive ? 'active' : ''}`
              }
            >
              Profil
            </NavLink>
          </nav>

          <button
            type="button"
            className="btn-logout-navy"
            onClick={() => setLogoutOpen(true)}
          >
            Log Out
          </button>
        </div>
      </header>

      <main className="user-main-content">{children}</main>

      <footer className="user-footer">
        <div className="user-footer-inner">
          <span>&copy;2026 Kelompok 5. All rights reserved</span>
          <span>Roomio Scheduling System</span>
        </div>
      </footer>

      <LogoutModal
        isOpen={logoutOpen}
        onClose={() => setLogoutOpen(false)}
        onConfirm={() => {
          setLogoutOpen(false)
          navigate('/login')
        }}
      />
    </div>
  )
}
