import React from 'react'
import { Link } from 'react-router-dom'
import { Users, Mail, GraduationCap, IdCard, ArrowLeft } from 'lucide-react'
import RoomioLogo from '../components/RoomioLogo'

const members = [
  {
    id: 1,
    name: 'Hafizh Dhiya Ulhaq',
    nim: '103012580005',
    role: 'Frontend Developer',
    faculty: 'Informatika',
    email: 'hd.ulhaaaqq@gmail.com',
    initials: 'HDU',
  },
  {
    id: 2,
    name: 'Ghania Raushan Fayyaza',
    nim: '103012580029',
    role: 'UI/UX Designer',
    faculty: 'Informatika',
    email: 'fayyaza.160305@gmail.com',
    initials: 'GRF',
  },
  {
    id: 3,
    name: 'Dianne Dini Al-Haq',
    nim: '103012580032',
    role: 'UI/UX Designer',
    faculty: 'Informatika',
    email: 'dindiannee@gmail.com',
    initials: 'DDA',
  },
  {
    id: 4,
    name: 'Muhammad',
    nim: '103012580058',
    role: 'Backend Developer',
    faculty: 'Informatika',
    email: 'basalamhm@gmail.com',
    initials: 'MMD',
  },
]

export default function Members() {
  return (
    <div className="members-page">
      <header className="user-navbar">
        <div className="user-navbar-inner">
          <RoomioLogo variant="horizontal" to="/login" />
          <nav className="navbar-actions" aria-label="Navigasi Anggota">
            <Link to="/login" className="nav-link">
              Login
            </Link>
            <Link to="/register" className="nav-btn-login">
              Register
            </Link>
          </nav>
        </div>
      </header>

      <main className="members-main">
        <div className="members-header">
          <Link to="/login" className="back-link-btn">
            <ArrowLeft size={16} />
            <span>Kembali ke Halaman Login</span>
          </Link>

          <div className="members-hero">
            <span className="members-badge">
              <Users size={14} />
              <span>Kelompok 5 &bull; Cloud Computing</span>
            </span>
            <h1 className="members-title">Profil Anggota Tim Roomio</h1>
            <p className="members-subtitle">
              Daftar profil seluruh anggota pengembang aplikasi Roomio Scheduling
              System.
            </p>
          </div>
        </div>

        <section className="members-grid" aria-label="Daftar Anggota Kelompok 5">
          {members.map((member) => (
            <article key={member.id} className="member-card">
              <div className="member-card-top">
                <div className="member-avatar" aria-hidden="true">
                  {member.initials}
                </div>
                <div>
                  <h2 className="member-name">{member.name}</h2>
                  <span className="member-role-pill">{member.role}</span>
                </div>
              </div>

              <div className="member-info-list">
                <div className="member-info-item">
                  <IdCard size={15} className="member-info-icon" />
                  <span>NIM: {member.nim}</span>
                </div>
                <div className="member-info-item">
                  <GraduationCap size={15} className="member-info-icon" />
                  <span>{member.faculty}</span>
                </div>
                <div className="member-info-item">
                  <Mail size={15} className="member-info-icon" />
                  <span>{member.email}</span>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>

      <footer className="user-footer">
        <div className="user-footer-inner">
          <span>&copy;2026 Kelompok 5. All rights reserved</span>
          <span>Roomio Scheduling System</span>
        </div>
      </footer>
    </div>
  )
}
