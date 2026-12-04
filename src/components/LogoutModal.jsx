import React from 'react'
import { LogOut, X } from 'lucide-react'

export default function LogoutModal({ isOpen, onClose, onConfirm }) {
  if (!isOpen) return null

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="logout-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-card logout-modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="logout-modal-top">
          <div className="logout-modal-icon">
            <LogOut size={22} />
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Tutup"
          >
            <X size={18} />
          </button>
        </div>

        <h3 id="logout-modal-title" className="logout-modal-title">
          Konfirmasi Log Out
        </h3>
        <p className="logout-modal-desc">
          Apakah Anda yakin ingin keluar dari akun Roomio? Anda perlu login
          kembali untuk mengakses layanan peminjaman ruangan.
        </p>

        <div className="modal-actions">
          <button
            type="button"
            className="btn-secondary-modal"
            onClick={onClose}
          >
            Batal
          </button>
          <button
            type="button"
            className="btn-danger-modal"
            onClick={onConfirm}
          >
            Ya, Log Out
          </button>
        </div>
      </div>
    </div>
  )
}
