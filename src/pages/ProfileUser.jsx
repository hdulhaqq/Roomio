import React, { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Camera,
  Check,
  Calendar,
  ClipboardCheck,
  DoorOpen,
} from 'lucide-react'
import UserLayout from '../components/UserLayout'
import { useApp } from '../context/AppContext'

export default function ProfileUser() {
  const navigate = useNavigate()
  const { currentUser, updateProfile } = useApp()
  const fileInputRef = useRef(null)

  const [name, setName] = useState(currentUser.name)
  const [email, setEmail] = useState(currentUser.email)
  const [avatarPreview, setAvatarPreview] = useState(currentUser.avatarUrl)
  const [saved, setSaved] = useState(false)

  const handlePhotoClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
      const dataUrl = reader.result
      setAvatarPreview(dataUrl)
      updateProfile({ avatarUrl: dataUrl })
      setSaved(true)
      setTimeout(() => setSaved(false), 2500)
    }
    reader.readAsDataURL(file)
  }

  const handleSave = (e) => {
    e.preventDefault()
    updateProfile({ name, email, avatarUrl: avatarPreview })
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <UserLayout>
      <div className="detail-back-row">
        <button
          type="button"
          className="back-link-btn"
          onClick={() => navigate('/dashboard')}
        >
          <ArrowLeft size={16} />
          <span>Kembali</span>
        </button>
      </div>

      <div className="profile-header">
        <h1 className="page-title-lg">Profil Saya</h1>
        <p className="page-subtitle">
          Kelola data profil dan preferensi akun Anda di Roomio.
        </p>
      </div>

      <section className="profile-card">
        <div className="profile-avatar-col">
          <div className="profile-avatar-wrap">
            <img
              src={avatarPreview}
              alt={name}
              className="profile-avatar-img"
            />
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden-file-input"
              onChange={handleFileChange}
              aria-label="Pilih foto profil"
            />
            <button
              type="button"
              className="profile-camera-btn"
              title="Ubah Foto Profil"
              onClick={handlePhotoClick}
            >
              <Camera size={15} />
            </button>
          </div>
          <span className="profile-active-badge">
            <span className="status-dot-green" />
            Akun Mahasiswa Aktif
          </span>
        </div>

        <form className="profile-form-col" onSubmit={handleSave}>
          <div className="profile-field">
            <label htmlFor="prof-name">Nama Lengkap</label>
            <input
              id="prof-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="profile-field">
            <label htmlFor="prof-email">Email</label>
            <input
              id="prof-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="profile-readonly-row">
            <div className="profile-readonly-box">
              <span className="readonly-label">NIM / IDENTITAS</span>
              <span className="readonly-value">{currentUser.nim}</span>
            </div>
            <div className="profile-readonly-box">
              <span className="readonly-label">FAKULTAS / PRODI</span>
              <span className="readonly-value">{currentUser.faculty}</span>
            </div>
          </div>

          <div className="profile-actions-row">
            <button type="submit" className="btn-save-profile">
              <span>Simpan Profil</span>
              <Check size={15} />
            </button>
            {saved && (
              <span className="profile-saved-toast">Profil tersimpan!</span>
            )}
          </div>
        </form>
      </section>

      <section className="summary-grid-3" aria-label="Statistik Peminjaman">
        <div className="summary-stat-card">
          <div className="summary-stat-icon blue">
            <Calendar size={20} />
          </div>
          <div>
            <div className="summary-stat-value-lg">12</div>
            <div className="summary-stat-label">Peminjaman Sukses</div>
          </div>
        </div>

        <div className="summary-stat-card">
          <div className="summary-stat-icon indigo">
            <ClipboardCheck size={20} />
          </div>
          <div>
            <div className="summary-stat-value-lg">1</div>
            <div className="summary-stat-label">Menunggu Konfirmasi</div>
          </div>
        </div>

        <div className="summary-stat-card">
          <div className="summary-stat-icon blue">
            <DoorOpen size={20} />
          </div>
          <div>
            <div className="summary-stat-value-lg">Lab 3</div>
            <div className="summary-stat-label">Ruangan Favorit</div>
          </div>
        </div>
      </section>
    </UserLayout>
  )
}
