import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutGrid,
  Building2,
  CalendarCheck2,
  Users,
  UserCircle2,
  LogOut,
} from 'lucide-react'
import roomioIcon from '../assets/roomio-icon.png'
import roomioWordmark from '../assets/roomio-wordmark.png'
import LogoutModal from './LogoutModal'

export default function AdminLayout({ children }) {
  const navigate = useNavigate()
  const [logoutOpen, setLogoutOpen] = useState(false)

  return (
    <div className="admin-shell">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar-top">
          <div className="admin-brand">
            <img src={roomioIcon} alt="Roomio" className="admin-brand-icon" />
            <div className="admin-brand-text">
              <img
                src={roomioWordmark}
                alt="roomio"
                className="admin-brand-wordmark"
              />
              <span className="admin-panel-sub">ADMIN PANEL</span>
            </div>
          </div>

          <div className="admin-status-pill">
            <span className="status-dot-green" />
            <span>Administrator Aktif</span>
          </div>

          <nav className="admin-nav" aria-label="Menu Admin">
            <NavLink
              to="/admin"
              end
              className={({ isActive }) =>
                `admin-nav-item ${isActive ? 'active' : ''}`
              }
            >
              <LayoutGrid size={17} />
              <span>Beranda</span>
            </NavLink>

            <div className="admin-nav-section">KELOLA DATA</div>
            <NavLink
              to="/admin/ruangan"
              className={({ isActive }) =>
                `admin-nav-item ${isActive ? 'active' : ''}`
              }
            >
              <Building2 size={17} />
              <span>Ruangan</span>
            </NavLink>
            <NavLink
              to="/admin/pemesanan"
              className={({ isActive }) =>
                `admin-nav-item ${isActive ? 'active' : ''}`
              }
            >
              <CalendarCheck2 size={17} />
              <span>Pemesanan</span>
            </NavLink>
            <NavLink
              to="/admin/pengguna"
              className={({ isActive }) =>
                `admin-nav-item ${isActive ? 'active' : ''}`
              }
            >
              <Users size={17} />
              <span>Pengguna</span>
            </NavLink>

            <div className="admin-nav-section">AKUN</div>
            <NavLink
              to="/admin/profil"
              className={({ isActive }) =>
                `admin-nav-item ${isActive ? 'active' : ''}`
              }
            >
              <UserCircle2 size={17} />
              <span>Profil Admin</span>
            </NavLink>
          </nav>
        </div>

        <div className="admin-sidebar-bottom">
          <button
            type="button"
            className="admin-logout-btn"
            onClick={() => setLogoutOpen(true)}
          >
            <LogOut size={16} />
            <span>Log Out</span>
          </button>
          <p className="admin-sidebar-copy">&copy;2026 Kelompok 5</p>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="admin-main-wrapper">
        <header className="admin-topbar">
          <span className="admin-portal-badge">Portal Manajemen Kampus</span>
          <div className="admin-profile-chip">
            <div className="admin-profile-meta">
              <span className="admin-profile-name">Admin Unit Kampus</span>
              <span className="admin-profile-email">admin@roomio.ac.id</span>
            </div>
            <div className="admin-avatar-circle" aria-hidden="true">
              A
            </div>
          </div>
        </header>

        <main className="admin-content">{children}</main>

        <footer className="admin-footer">
          <span>Roomio - Peminjaman Ruang Kampus</span>
          <span>&copy;2026 Kelompok 5. All rights reserved.</span>
        </footer>
      </div>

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
