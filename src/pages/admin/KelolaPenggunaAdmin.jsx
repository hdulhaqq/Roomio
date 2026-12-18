import React, { useState } from 'react'
import {
  Users,
  ShieldCheck,
  UserX,
  Shield,
  Search,
  SlidersHorizontal,
  GraduationCap,
  Trash2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import AdminLayout from '../../components/AdminLayout'
import CustomSelect from '../../components/CustomSelect'
import ConfirmModal from '../../components/ConfirmModal'
import { useApp } from '../../context/AppContext'

const roleFilterOptions = [
  { value: 'Semua', label: 'Semua Role' },
  { value: 'Pengguna', label: 'Pengguna' },
  { value: 'Administrator', label: 'Administrator' },
]

export default function KelolaPenggunaAdmin() {
  const { users, toggleUserStatus, deleteUser } = useApp()
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('Semua')
  const [confirmState, setConfirmState] = useState({
    open: false,
    type: '',
    user: null,
  })

  const totalUsers = users.length
  const activeUsers = users.filter((u) => u.status === 'Aktif').length
  const inactiveUsers = users.filter((u) => u.status !== 'Aktif').length
  const adminUsers = users.filter((u) => u.role === 'Administrator').length
  const activePct = totalUsers ? ((activeUsers / totalUsers) * 100).toFixed(1) : '0.0'

  const filtered = users.filter((u) => {
    const matchText =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.role.toLowerCase().includes(search.toLowerCase())
    const matchRole = roleFilter === 'Semua' || u.role === roleFilter
    return matchText && matchRole
  })

  const handleConfirmAction = () => {
    if (!confirmState.user) return
    if (confirmState.user.role === 'Administrator') {
      setConfirmState({ open: false, type: '', user: null })
      return
    }
    if (confirmState.type === 'delete') {
      deleteUser(confirmState.user.id)
    } else if (confirmState.type === 'status') {
      toggleUserStatus(confirmState.user.id)
    }
    setConfirmState({ open: false, type: '', user: null })
  }

  return (
    <AdminLayout>
      {/* Top 4 KPI Cards */}
      <section className="admin-kpi-grid-4" aria-label="Statistik Pengguna">
        <div className="admin-stat-card-sm">
          <div>
            <div className="stat-card-eyebrow">TOTAL PENGGUNA</div>
            <div className="stat-card-num">{totalUsers}</div>
            <div className="stat-card-note green">Terdaftar di sistem</div>
          </div>
          <div className="stat-card-badge blue">
            <Users size={18} />
          </div>
        </div>

        <div className="admin-stat-card-sm">
          <div>
            <div className="stat-card-eyebrow">AKUN AKTIF</div>
            <div className="stat-card-num">{activeUsers}</div>
            <div className="stat-card-note">{activePct}% partisipasi</div>
          </div>
          <div className="stat-card-badge green">
            <ShieldCheck size={18} />
          </div>
        </div>

        <div className="admin-stat-card-sm">
          <div>
            <div className="stat-card-eyebrow">NONAKTIF / DITANGGUHKAN</div>
            <div className="stat-card-num">{inactiveUsers}</div>
            <div className="stat-card-note">Perlu verifikasi ulang</div>
          </div>
          <div className="stat-card-badge slate">
            <UserX size={18} />
          </div>
        </div>

        <div className="admin-stat-card-sm">
          <div>
            <div className="stat-card-eyebrow">AKSES ADMINISTRATOR</div>
            <div className="stat-card-num">{adminUsers}</div>
            <div className="stat-card-note">Tingkat Fakultas/Unit</div>
          </div>
          <div className="stat-card-badge navy">
            <Shield size={18} />
          </div>
        </div>
      </section>

      {/* Toolbar */}
      <div className="users-toolbar">
        <div>
          <div className="users-title-row">
            <h1 className="page-title-lg">Kelola Pengguna</h1>
            <span className="selected-pill">{filtered.length} Terpilih</span>
          </div>
          <p className="page-subtitle">
            Manajemen akun mahasiswa, dosen, serta hak otorisasi staf pengelola
            ruangan kampus.
          </p>
        </div>

        <div className="users-toolbar-actions">
          <div className="search-box-white">
            <Search size={15} className="search-box-icon" />
            <input
              type="text"
              placeholder="Cari nama, email, role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <CustomSelect
            value={roleFilter}
            onChange={setRoleFilter}
            options={roleFilterOptions}
            icon={<SlidersHorizontal size={15} />}
            variant="white"
            ariaLabel="Filter Role"
          />
        </div>
      </div>

      {/* Users Table */}
      <section className="table-card">
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>NAMA</th>
                <th>EMAIL</th>
                <th>ROLE</th>
                <th>STATUS</th>
                <th className="text-right">AKSI</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((user) => (
                <tr key={user.id}>
                  <td className="font-semibold">{user.id}</td>
                  <td>
                    <div className="user-cell">
                      <div
                        className={`user-initial-avatar ${
                          user.role === 'Administrator' ? 'dark' : ''
                        }`}
                      >
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="room-cell-name">{user.name}</div>
                        <div className="room-cell-sub">{user.faculty}</div>
                      </div>
                    </div>
                  </td>
                  <td>{user.email}</td>
                  <td>
                    <span
                      className={`role-pill ${
                        user.role === 'Administrator' ? 'admin' : ''
                      }`}
                    >
                      <GraduationCap size={13} />
                      <span>{user.role}</span>
                    </span>
                  </td>
                  <td>
                    {user.role === 'Administrator' ? (
                      <span
                        className="status-pill confirmed"
                        title="Akun Administrator selalu aktif dan tidak dapat dinonaktifkan"
                      >
                        <span className="pill-dot" />
                        {user.status}
                      </span>
                    ) : (
                      <button
                        type="button"
                        className={`status-pill clickable ${
                          user.status === 'Aktif' ? 'confirmed' : 'cancelled'
                        }`}
                        title="Klik untuk ubah status"
                        onClick={() =>
                          setConfirmState({ open: true, type: 'status', user })
                        }
                      >
                        <span className="pill-dot" />
                        {user.status}
                      </button>
                    )}
                  </td>
                  <td className="text-right">
                    {user.role === 'Administrator' ? (
                      <span
                        className="role-protected-text"
                        title="Akun Administrator dilindungi"
                      >
                        Dilindungi
                      </span>
                    ) : (
                      <button
                        type="button"
                        className="icon-action-btn danger"
                        title="Hapus Pengguna"
                        onClick={() =>
                          setConfirmState({ open: true, type: 'delete', user })
                        }
                      >
                        <Trash2 size={15} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          <span>
            Menampilkan <strong>1 - {filtered.length}</strong> dari{' '}
            <strong>{users.length}</strong> pengguna terdaftar
          </span>
          <div className="pagination-mini">
            <button type="button" className="page-arrow" aria-label="Sebelumnya">
              <ChevronLeft size={14} />
            </button>
            <span className="page-num dark">1</span>
            <button type="button" className="page-arrow" aria-label="Selanjutnya">
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </section>

      <ConfirmModal
        isOpen={confirmState.open}
        variant={confirmState.type === 'delete' ? 'danger' : 'primary'}
        title={
          confirmState.type === 'delete'
            ? 'Hapus Pengguna?'
            : 'Ubah Status Pengguna?'
        }
        message={
          confirmState.type === 'delete'
            ? `Apakah Anda yakin ingin menghapus akun "${confirmState.user?.name}"? Tindakan ini tidak dapat dibatalkan.`
            : `Apakah Anda yakin ingin mengubah status "${confirmState.user?.name}" menjadi ${
                confirmState.user?.status === 'Aktif' ? 'Nonaktif' : 'Aktif'
              }?`
        }
        confirmText={
          confirmState.type === 'delete' ? 'Ya, Hapus' : 'Ya, Ubah Status'
        }
        onClose={() => setConfirmState({ open: false, type: '', user: null })}
        onConfirm={handleConfirmAction}
      />
    </AdminLayout>
  )
}
