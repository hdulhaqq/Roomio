import React, { useState } from 'react'
import {
  Calendar,
  SlidersHorizontal,
  Search,
  DoorOpen,
  FileEdit,
  Trash2,
  X,
} from 'lucide-react'
import AdminLayout from '../../components/AdminLayout'
import CustomSelect from '../../components/CustomSelect'
import ConfirmModal from '../../components/ConfirmModal'
import { useApp } from '../../context/AppContext'
import { extractMonthYear } from '../../utils/dateUtils'

const statusOptions = [
  { value: 'Semua Status', label: 'Semua Status' },
  { value: 'Menunggu', label: 'Menunggu' },
  { value: 'Dikonfirmasi', label: 'Dikonfirmasi' },
  { value: 'Ditolak', label: 'Ditolak' },
  { value: 'Dibatalkan', label: 'Dibatalkan' },
  { value: 'Selesai', label: 'Selesai' },
]

const modalStatusOptions = statusOptions.filter(
  (opt) => opt.value !== 'Semua Status'
)

const statusClassMap = {
  Menunggu: 'status-pill waiting',
  Dikonfirmasi: 'status-pill confirmed',
  Ditolak: 'status-pill rejected',
  Dibatalkan: 'status-pill cancelled',
  Selesai: 'status-pill completed',
}

export default function KelolaPemesananAdmin() {
  const { bookings, updateBookingStatus, deleteBooking } = useApp()
  const [monthFilter, setMonthFilter] = useState('Semua Bulan')
  const [statusFilter, setStatusFilter] = useState('Semua Status')
  const [search, setSearch] = useState('')
  const [editingBooking, setEditingBooking] = useState(null)
  const [selectedStatus, setSelectedStatus] = useState('Menunggu')
  const [confirmState, setConfirmState] = useState({
    open: false,
    type: '',
    booking: null,
  })

  const uniqueMonths = Array.from(
    new Set(bookings.map((b) => extractMonthYear(b.date)).filter(Boolean))
  )
  const monthOptions = [
    { value: 'Semua Bulan', label: 'Semua Bulan' },
    ...uniqueMonths.map((m) => ({ value: m, label: m })),
  ]

  const filtered = bookings.filter((b) => {
    const matchMonth =
      monthFilter === 'Semua Bulan' || extractMonthYear(b.date) === monthFilter
    const matchStatus =
      statusFilter === 'Semua Status' || b.status === statusFilter
    const matchText =
      b.id.toLowerCase().includes(search.toLowerCase()) ||
      b.roomName.toLowerCase().includes(search.toLowerCase()) ||
      b.userName.toLowerCase().includes(search.toLowerCase())
    return matchMonth && matchStatus && matchText
  })

  const openEditStatus = (booking) => {
    setEditingBooking(booking)
    setSelectedStatus(booking.status)
  }

  const handleSaveStatus = (e) => {
    e.preventDefault()
    if (editingBooking) {
      setConfirmState({
        open: true,
        type: 'edit',
        booking: editingBooking,
      })
    }
  }

  const handleConfirmAction = () => {
    if (confirmState.type === 'edit' && editingBooking) {
      updateBookingStatus(editingBooking.id, selectedStatus)
      setEditingBooking(null)
    } else if (confirmState.type === 'delete' && confirmState.booking) {
      deleteBooking(confirmState.booking.id)
    }
    setConfirmState({ open: false, type: '', booking: null })
  }

  return (
    <AdminLayout>
      <div className="admin-page-head-simple">
        <h1 className="page-title-lg">Kelola Pemesanan</h1>
        <p className="page-subtitle">
          Kelola persetujuan, jadwal penggunaan, serta riwayat reservasi ruang
          kampus.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="admin-filter-card">
        <CustomSelect
          value={monthFilter}
          onChange={setMonthFilter}
          options={monthOptions}
          icon={<Calendar size={15} />}
          variant="soft"
          ariaLabel="Bulan"
        />

        <CustomSelect
          value={statusFilter}
          onChange={setStatusFilter}
          options={statusOptions}
          icon={<SlidersHorizontal size={15} />}
          variant="soft"
          ariaLabel="Status"
        />

        <div className="search-box-soft flex-1">
          <Search size={16} className="search-box-icon" />
          <input
            type="text"
            placeholder="Cari ID / Ruangan"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button type="button" className="btn-search-navy">
          <Search size={15} />
          <span>Cari</span>
        </button>
      </div>

      {/* Table */}
      <section className="table-card">
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Ruangan</th>
                <th>Pengguna</th>
                <th>Tanggal</th>
                <th>Waktu</th>
                <th>Status</th>
                <th className="text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td className="font-semibold">{item.id}</td>
                  <td>
                    <div className="room-cell">
                      <div className="room-cell-icon">
                        <DoorOpen size={15} />
                      </div>
                      <span className="room-cell-name">{item.roomName}</span>
                    </div>
                  </td>
                  <td>{item.userName}</td>
                  <td>{item.date}</td>
                  <td>{item.time}</td>
                  <td>
                    <span className={statusClassMap[item.status] || 'status-pill'}>
                      <span className="pill-dot" />
                      {item.status}
                    </span>
                  </td>
                  <td className="text-right">
                    <div className="table-actions-inline">
                      <button
                        type="button"
                        className="icon-action-btn"
                        title="Ubah Status Pemesanan"
                        onClick={() => openEditStatus(item)}
                      >
                        <FileEdit size={15} />
                      </button>
                      <button
                        type="button"
                        className="icon-action-btn danger"
                        title="Hapus Pemesanan"
                        onClick={() =>
                          setConfirmState({
                            open: true,
                            type: 'delete',
                            booking: item,
                          })
                        }
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          <span>
            Menampilkan <strong>1 - {filtered.length}</strong> dari{' '}
            <strong>{bookings.length}</strong> data reservasi
          </span>
          <div className="pagination-text">
            <span>&lsaquo; Sebelumnya</span>
            <span className="page-num dark">1</span>
            <span>Selanjutnya &rsaquo;</span>
          </div>
        </div>
      </section>

      {editingBooking && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-card">
            <div className="modal-header">
              <h3>Ubah Status ({editingBooking.id})</h3>
              <button
                type="button"
                className="modal-close"
                onClick={() => setEditingBooking(null)}
              >
                <X size={18} />
              </button>
            </div>
            <form className="modal-form" onSubmit={handleSaveStatus}>
              <p className="modal-sub-info">
                <strong>{editingBooking.roomName}</strong> &bull; Pemohon:{' '}
                {editingBooking.userName}
              </p>
              <label>
                Status Pemesanan
                <CustomSelect
                  value={selectedStatus}
                  onChange={setSelectedStatus}
                  options={modalStatusOptions}
                  variant="bordered"
                  ariaLabel="Status Pemesanan"
                />
              </label>
              <div className="modal-actions">
                <button
                  type="button"
                  className="btn-secondary-modal"
                  onClick={() => setEditingBooking(null)}
                >
                  Batal
                </button>
                <button type="submit" className="btn-primary-modal">
                  Simpan Status
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={confirmState.open}
        variant={confirmState.type === 'delete' ? 'danger' : 'primary'}
        title={
          confirmState.type === 'delete'
            ? 'Hapus Pemesanan?'
            : 'Ubah Status Pemesanan?'
        }
        message={
          confirmState.type === 'delete'
            ? `Apakah Anda yakin ingin menghapus data pemesanan "${confirmState.booking?.id}" (${confirmState.booking?.roomName})?`
            : `Apakah Anda yakin ingin mengubah status pemesanan "${confirmState.booking?.id}" menjadi "${selectedStatus}"?`
        }
        confirmText={
          confirmState.type === 'delete' ? 'Ya, Hapus' : 'Ya, Simpan'
        }
        onClose={() =>
          setConfirmState({ open: false, type: '', booking: null })
        }
        onConfirm={handleConfirmAction}
      />
    </AdminLayout>
  )
}
