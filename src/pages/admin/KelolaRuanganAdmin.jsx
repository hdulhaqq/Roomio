import React, { useState } from 'react'
import {
  Plus,
  Search,
  Filter,
  RotateCw,
  DoorOpen,
  Users,
  Wind,
  Tv,
  Projector,
  PenTool,
  Image as ImageIcon,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react'
import AdminLayout from '../../components/AdminLayout'
import CustomSelect from '../../components/CustomSelect'
import ConfirmModal from '../../components/ConfirmModal'
import { useApp } from '../../context/AppContext'

const capacityFilterOptions = [
  { value: 'all', label: 'Semua Kapasitas' },
  { value: '4', label: 'Min. 4 Orang' },
  { value: '6', label: 'Min. 6 Orang' },
  { value: '8', label: 'Min. 8 Orang' },
]

export default function KelolaRuanganAdmin() {
  const { rooms, addRoom, updateRoom, deleteRoom } = useApp()
  const [search, setSearch] = useState('')
  const [capacityFilter, setCapacityFilter] = useState('all')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState({
    name: '',
    location: '',
    capacity: '6',
    facilities: 'AC, Smart TV',
    imageName: 'ruang_baru.jpg',
  })
  const [confirmState, setConfirmState] = useState({
    open: false,
    type: '',
    room: null,
  })

  const filtered = rooms.filter((r) => {
    const matchText =
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.facilities.some((f) => f.toLowerCase().includes(search.toLowerCase()))
    const matchCap =
      capacityFilter === 'all' || r.capacity >= Number(capacityFilter)
    return matchText && matchCap
  })

  const openAdd = () => {
    setEditingId(null)
    setForm({
      name: '',
      location: 'Gedung Perpustakaan Lt. 2',
      capacity: '6',
      facilities: 'AC, Smart TV',
      imageName: 'ruang_baru.jpg',
    })
    setModalOpen(true)
  }

  const openEdit = (room) => {
    setEditingId(room.id)
    setForm({
      name: room.name,
      location: room.location,
      capacity: String(room.capacity),
      facilities: room.shortFacilities.join(', '),
      imageName: room.imageName,
    })
    setModalOpen(true)
  }

  const handleSave = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return
    if (editingId) {
      setConfirmState({
        open: true,
        type: 'edit',
        room: { id: editingId, name: form.name },
      })
    } else {
      addRoom(form)
      setModalOpen(false)
    }
  }

  const handleConfirmAction = () => {
    if (confirmState.type === 'edit' && editingId) {
      updateRoom(editingId, form)
      setModalOpen(false)
    } else if (confirmState.type === 'delete' && confirmState.room) {
      deleteRoom(confirmState.room.id)
    }
    setConfirmState({ open: false, type: '', room: null })
  }

  const renderFacilityIcon = (label) => {
    const lower = label.toLowerCase()
    if (lower.includes('ac')) return <Wind size={13} />
    if (lower.includes('tv')) return <Tv size={13} />
    if (lower.includes('proyektor')) return <Projector size={13} />
    return <PenTool size={13} />
  }

  return (
    <AdminLayout>
      <div className="admin-page-head">
        <div>
          <div className="admin-breadcrumb">
            MANAJEMEN FASILITAS &bull; <strong>Kampus Terpadu</strong>
          </div>
          <h1 className="page-title-lg">Kelola Ruangan</h1>
        </div>

        <div className="admin-head-actions">
          <span className="total-active-pill">
            <span className="status-dot-green" />
            Total: <strong>{rooms.length} Ruangan Aktif</strong>
          </span>
          <button type="button" className="btn-add-soft" onClick={openAdd}>
            <Plus size={16} />
            <span>Tambah Ruangan</span>
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="admin-filter-card">
        <div className="search-box-soft flex-1">
          <Search size={16} className="search-box-icon" />
          <input
            type="text"
            placeholder="Cari nama ruangan atau fasilitas..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <CustomSelect
          value={capacityFilter}
          onChange={setCapacityFilter}
          options={capacityFilterOptions}
          icon={<Filter size={15} />}
          variant="soft"
          ariaLabel="Filter Kapasitas"
        />

        <button
          type="button"
          className="btn-refresh-icon"
          title="Reset filter"
          onClick={() => {
            setSearch('')
            setCapacityFilter('all')
          }}
        >
          <RotateCw size={15} />
        </button>
      </div>

      {/* Table */}
      <section className="table-card">
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>Nama Ruangan</th>
                <th>Kapasitas</th>
                <th>Fasilitas</th>
                <th>Gambar</th>
                <th className="text-right">Status / Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((room) => (
                <tr key={room.id}>
                  <td>
                    <div className="room-cell">
                      <div className="room-cell-icon">
                        <DoorOpen size={16} />
                      </div>
                      <div>
                        <div className="room-cell-name">{room.name}</div>
                        <div className="room-cell-sub">{room.location}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="capacity-pill">
                      <Users size={13} />
                      <span>{room.capacity} Orang</span>
                    </span>
                  </td>
                  <td>
                    <div className="facility-tags">
                      {room.shortFacilities.map((f, i) => (
                        <span key={i} className="facility-tag">
                          {renderFacilityIcon(f)}
                          <span>{f}</span>
                        </span>
                      ))}
                    </div>
                  </td>
                  <td>
                    <span className="image-file-link">
                      <ImageIcon size={14} />
                      <span>{room.imageName}</span>
                    </span>
                  </td>
                  <td className="text-right">
                    <div className="table-actions-inline">
                      <button
                        type="button"
                        className="icon-action-btn"
                        title="Edit Ruangan"
                        onClick={() => openEdit(room)}
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        type="button"
                        className="icon-action-btn danger"
                        title="Hapus Ruangan"
                        onClick={() =>
                          setConfirmState({ open: true, type: 'delete', room })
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
            Menampilkan <strong>{filtered.length}</strong> dari{' '}
            <strong>{rooms.length}</strong> total ruangan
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
              <h3>{editingId ? 'Edit Ruangan' : 'Tambah Ruangan Baru'}</h3>
              <button
                type="button"
                className="modal-close"
                onClick={() => setModalOpen(false)}
              >
                <X size={18} />
              </button>
            </div>
            <form className="modal-form" onSubmit={handleSave}>
              <label>
                Nama Ruangan
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Contoh: Ruang Diskusi D"
                  required
                />
              </label>
              <label>
                Lokasi
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) =>
                    setForm({ ...form, location: e.target.value })
                  }
                  required
                />
              </label>
              <label>
                Kapasitas (Orang)
                <input
                  type="number"
                  min="1"
                  value={form.capacity}
                  onChange={(e) =>
                    setForm({ ...form, capacity: e.target.value })
                  }
                  required
                />
              </label>
              <label>
                Fasilitas (pisahkan dengan koma)
                <input
                  type="text"
                  value={form.facilities}
                  onChange={(e) =>
                    setForm({ ...form, facilities: e.target.value })
                  }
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
                  Simpan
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
            ? 'Hapus Ruangan?'
            : 'Simpan Perubahan Ruangan?'
        }
        message={
          confirmState.type === 'delete'
            ? `Apakah Anda yakin ingin menghapus "${confirmState.room?.name}"? Tindakan ini tidak dapat dibatalkan.`
            : `Apakah Anda yakin ingin menyimpan perubahan data untuk "${confirmState.room?.name}"?`
        }
        confirmText={
          confirmState.type === 'delete' ? 'Ya, Hapus' : 'Ya, Simpan'
        }
        onClose={() => setConfirmState({ open: false, type: '', room: null })}
        onConfirm={handleConfirmAction}
      />
    </AdminLayout>
  )
}
