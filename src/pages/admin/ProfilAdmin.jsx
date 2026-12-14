import React, { useState } from 'react'
import { Check, ShieldCheck } from 'lucide-react'
import AdminLayout from '../../components/AdminLayout'
import ConfirmModal from '../../components/ConfirmModal'

export default function ProfilAdmin() {
  const [name, setName] = useState('Admin Unit Kampus')
  const [email, setEmail] = useState('admin@roomio.ac.id')
  const [saved, setSaved] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setConfirmOpen(true)
  }

  const handleConfirmSave = () => {
    setConfirmOpen(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <AdminLayout>
      <div className="admin-page-head-simple">
        <h1 className="page-title-lg">Profil Admin</h1>
        <p className="page-subtitle">
          Informasi akun administrator pengelola ruangan kampus Roomio.
        </p>
      </div>

      <section className="profile-card">
        <div className="profile-avatar-col">
          <div className="admin-profile-avatar-lg">A</div>
          <span className="profile-active-badge">
            <ShieldCheck size={14} />
            Administrator Aktif
          </span>
        </div>

        <form className="profile-form-col" onSubmit={handleSubmit}>
          <div className="profile-field">
            <label htmlFor="admin-name">Nama Unit / Admin</label>
            <input
              id="admin-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="profile-field">
            <label htmlFor="admin-email">Email Administrator</label>
            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="profile-actions-row">
            <button type="submit" className="btn-save-profile">
              <span>Simpan Perubahan</span>
              <Check size={15} />
            </button>
            {saved && (
              <span className="profile-saved-toast">Profil admin disimpan!</span>
            )}
          </div>
        </form>
      </section>

      <ConfirmModal
        isOpen={confirmOpen}
        title="Simpan Profil Admin?"
        message="Apakah Anda yakin ingin menyimpan perubahan pada profil administrator?"
        confirmText="Ya, Simpan"
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleConfirmSave}
      />
    </AdminLayout>
  )
}
