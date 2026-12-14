import React from 'react'
import { AlertTriangle, CheckCircle2, X } from 'lucide-react'

export default function ConfirmModal({
  isOpen,
  title = 'Konfirmasi Tindakan',
  message = 'Apakah Anda yakin ingin melanjutkan tindakan ini?',
  confirmText = 'Ya, Lanjutkan',
  cancelText = 'Batal',
  variant = 'primary',
  onClose,
  onConfirm,
}) {
  if (!isOpen) return null

  const isDanger = variant === 'danger'

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-card logout-modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="logout-modal-top">
          <div
            className={`confirm-modal-icon ${isDanger ? 'danger' : 'primary'}`}
          >
            {isDanger ? <AlertTriangle size={22} /> : <CheckCircle2 size={22} />}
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

        <h3 id="confirm-modal-title" className="logout-modal-title">
          {title}
        </h3>
        <p className="logout-modal-desc">{message}</p>

        <div className="modal-actions">
          <button
            type="button"
            className="btn-secondary-modal"
            onClick={onClose}
          >
            {cancelText}
          </button>
          <button
            type="button"
            className={isDanger ? 'btn-danger-modal' : 'btn-primary-modal'}
            onClick={onConfirm}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  )
}
