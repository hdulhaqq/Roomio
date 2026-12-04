import React, { useState } from 'react'
import {
  Users,
  ShieldCheck,
  UserX,
  Shield,
  Search,
  SlidersHorizontal,
  Plus,
  GraduationCap,
  Trash2,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react'
import AdminLayout from '../../components/AdminLayout'
import CustomSelect from '../../components/CustomSelect'
import { useApp } from '../../context/AppContext'

const roleFilterOptions = [
  { value: 'Semua', label: 'Semua Role' },
  { value: 'Pengguna', label: 'Pengguna' },
  { value: 'Administrator', label: 'Administrator' },
]

const userRoleOptions = [
  { value: 'Pengguna', label: 'Pengguna' },
  { value: 'Administrator', label: 'Administrator' },
]

export default function KelolaPenggunaAdmin() {
  const { users, addUser, toggleUserStatus, deleteUser } = useApp()
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('Semua')
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState({
    name: '',
    faculty: 'Fakultas Teknik',
    email: '',
    role: 'Pengguna',
  })

  const filtered = users.filter((u) => {
    const matchText =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.role.toLowerCase().includes(search.toLowerCase())
    const matchRole = roleFilter === 'Semua' || u.role === roleFilter
    return matchText && matchRole
  })

  const handleAddUser = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim()) return
    addUser(form)
    setForm({
      name: '',
      faculty: 'Fakultas Teknik',
      email: '',
      role: 'Pengguna',
    })
    setModalOpen(false)
  }

  return (
    <AdminLayout>
      {/* Top 4 KPI Cards */}
      <section className="admin-kpi-grid-4" aria-label="Statistik Pengguna">
        <div className="admin-stat-card-sm">
          <div>
            <div className="stat-card-eyebrow">TOTAL PENGGUNA</div>
            <div className="stat-card-num">1,248</div>
            <div className="stat-card-note green">&uarr; +12% bulan ini</div>
          </div>
          <div className="stat-card-badge blue">
            <Users size={18} />
          </div>
        </div>

        <div className="admin-stat-card-sm">
          <div>
            <div className="stat-card-eyebrow">AKUN AKTIF</div>
            <div className="stat-card-num">1,205</div>
            <div className="stat-card-note">96.5% partisipasi</div>
          </div>
          <div className="stat-card-badge green">
            <ShieldCheck size={18} />
          </div>
        </div>

        <div className="admin-stat-card-sm">
          <div>
            <div className="stat-card-eyebrow">NONAKTIF / DITANGGUHKAN</div>
            <div className="stat-card-num">43</div>
            <div className="stat-card-note">Perlu verifikasi ulang</div>
          </div>
          <div className="stat-card-badge slate">
            <UserX size={18} />
          </div>
        </div>

        <div className="admin-stat-card-sm">
          <div>
            <div className="stat-card-eyebrow">AKSES ADMINISTRATOR</div>
            <div className="stat-card-num">8</div>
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

          <button
            type="button"
            className="btn-navy-solid"
            onClick={() => setModalOpen(true)}
          >
            <Plus size={16} />
            <span>Tambah Pengguna</span>
          </button>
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
                    <button
                      type="button"
                      className={`status-pill clickable ${
                        user.status === 'Aktif' ? 'confirmed' : 'cancelled'
                      }`}
                      title="Klik untuk ubah status"
                      onClick={() => toggleUserStatus(user.id)}
                    >
                      <span className="pill-dot" />
                      {user.status}
                    </button>
                  </td>
                  <td className="text-right">
                    <button
                      type="button"
                      className="icon-action-btn danger"
                      title="Hapus Pengguna"
                      onClick={() => deleteUser(user.id)}
                    >
                      <Trash2 size={15} />
                    </button>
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

      {modalOpen && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-card">
            <div className="modal-header">
              <h3>Tambah Pengguna Baru</h3>
              <button
                type="button"
                className="modal-close"
                onClick={() => setModalOpen(false)}
              >
                <X size={18} />
              </button>
            </div>
            <form className="modal-form" onSubmit={handleAddUser}>
              <label>
                Nama Lengkap
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Contoh: Raka Pratama"
                  required
                />
              </label>
              <label>
                Fakultas / Unit
                <input
                  type="text"
                  value={form.faculty}
                  onChange={(e) =>
                    setForm({ ...form, faculty: e.target.value })
                  }
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="email@gmail.com"
                  required
                />
              </label>
              <label>
                Role
                <CustomSelect
                  value={form.role}
                  onChange={(val) => setForm({ ...form, role: val })}
                  options={userRoleOptions}
                  variant="bordered"
                  ariaLabel="Role"
                />
              </label>
              <div className="modal-actions">
                <button
                  type="button"
                  className="btn-secondary-modal"
                  onClick={() => setModalOpen(false)}
                >
                  Batal
                </button>
                <button type="submit" className="btn-primary-modal">
                  Tambah
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}
