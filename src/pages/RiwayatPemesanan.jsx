import React, { useState } from 'react'
import {
  Search,
  SlidersHorizontal,
  ChevronRight,
  ChevronLeft,
  Calendar,
  CheckCircle2,
  Hourglass,
  DoorOpen,
} from 'lucide-react'
import UserLayout from '../components/UserLayout'
import CustomSelect from '../components/CustomSelect'
import ConfirmModal from '../components/ConfirmModal'
import { useApp } from '../context/AppContext'

const statusFilterOptions = [
  { value: 'Semua', label: 'Semua Status' },
  { value: 'Menunggu', label: 'Menunggu' },
  { value: 'Dikonfirmasi', label: 'Dikonfirmasi' },
  { value: 'Ditolak', label: 'Ditolak' },
  { value: 'Dibatalkan', label: 'Dibatalkan' },
  { value: 'Selesai', label: 'Selesai' },
]

const statusClassMap = {
  Menunggu: 'status-pill waiting',
  Dikonfirmasi: 'status-pill confirmed',
  Ditolak: 'status-pill rejected',
  Dibatalkan: 'status-pill cancelled',
  Selesai: 'status-pill completed',
}

export default function RiwayatPemesanan() {
  const { bookings, updateBookingStatus } = useApp()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('Semua')
  const [cancelTarget, setCancelTarget] = useState(null)

  const filtered = bookings.filter((b) => {
    const matchesSearch =
      b.id.toLowerCase().includes(search.toLowerCase()) ||
      b.roomName.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = statusFilter === 'Semua' || b.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const totalCount = bookings.length
  const approvedCount = bookings.filter(
    (b) => b.status === 'Dikonfirmasi' || b.status === 'Selesai'
  ).length
  const waitingCount = bookings.filter((b) => b.status === 'Menunggu').length

  return (
    <UserLayout>
      <div className="page-header-row">
        <div>
          <h1 className="page-title-lg">Riwayat Pemesanan</h1>
          <p className="page-subtitle">
            Daftar rekaman reservasi ruangan fasilitas kampus terkini.
          </p>
        </div>

        <div className="page-header-tools">
          <div className="search-box-white">
            <Search size={16} className="search-box-icon" />
            <input
              type="text"
              placeholder="Cari ID atau Ruangan..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <CustomSelect
            value={statusFilter}
            onChange={setStatusFilter}
            options={statusFilterOptions}
            icon={<SlidersHorizontal size={15} />}
            variant="white"
            ariaLabel="Filter Status"
          />
        </div>
      </div>

      {/* Table Card */}
      <section className="table-card">
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>RUANGAN</th>
                <th>TANGGAL</th>
                <th>WAKTU</th>
                <th>STATUS</th>
                <th className="text-right">AKSI</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td className="font-semibold">{item.id}</td>
                  <td>
                    <div className="room-cell">
                      <div className="room-cell-icon">
                        <DoorOpen size={16} />
                      </div>
                      <div>
                        <div className="room-cell-name">{item.roomName}</div>
                        <div className="room-cell-sub">{item.location}</div>
                      </div>
                    </div>
                  </td>
                  <td>{item.date}</td>
                  <td>{item.time}</td>
                  <td>
                    <span className={statusClassMap[item.status] || 'status-pill'}>
                      <span className="pill-dot" />
                      {item.status}
                    </span>
                  </td>
                  <td className="text-right">
                    {item.status === 'Menunggu' ? (
                      <button
                        type="button"
                        className="btn-cancel-inline"
                        title="Batalkan reservasi"
                        onClick={() => setCancelTarget(item)}
                      >
                        Batalkan
                      </button>
                    ) : (
                      <span className="action-chevron" aria-hidden="true">
                        <ChevronRight size={16} />
                      </span>
                    )}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="6" className="empty-table-cell">
                    Tidak ada riwayat pemesanan yang cocok.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          <span>
            Menampilkan <strong>{filtered.length}</strong> dari{' '}
            <strong>{totalCount}</strong> permohonan
          </span>
          <div className="pagination-mini">
            <button type="button" className="page-arrow" aria-label="Sebelumnya">
              <ChevronLeft size={14} />
            </button>
            <span className="page-num active">1</span>
            <button type="button" className="page-arrow" aria-label="Selanjutnya">
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* Bottom Summary Cards */}
      <section className="summary-grid-3" aria-label="Ringkasan Pemesanan">
        <div className="summary-stat-card">
          <div className="summary-stat-icon blue">
            <Calendar size={20} />
          </div>
          <div>
            <div className="summary-stat-label">Total Pengajuan</div>
            <div className="summary-stat-value">{totalCount} Sesi</div>
          </div>
        </div>

        <div className="summary-stat-card">
          <div className="summary-stat-icon green">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <div className="summary-stat-label">Disetujui / Selesai</div>
            <div className="summary-stat-value">{approvedCount} Reservasi</div>
          </div>
        </div>

        <div className="summary-stat-card">
          <div className="summary-stat-icon indigo">
            <Hourglass size={20} />
          </div>
          <div>
            <div className="summary-stat-label">Perlu Peninjauan</div>
            <div className="summary-stat-value">{waitingCount} Menunggu</div>
          </div>
        </div>
      </section>

      <ConfirmModal
        isOpen={Boolean(cancelTarget)}
        variant="danger"
        title="Batalkan Reservasi?"
        message={`Apakah Anda yakin ingin membatalkan reservasi ${cancelTarget?.id} (${cancelTarget?.roomName})?`}
        confirmText="Ya, Batalkan"
        onClose={() => setCancelTarget(null)}
        onConfirm={() => {
          if (cancelTarget) {
            updateBookingStatus(cancelTarget.id, 'Dibatalkan')
            setCancelTarget(null)
          }
        }}
      />
    </UserLayout>
  )
}
