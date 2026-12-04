import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Armchair, FileEdit, Users } from 'lucide-react'
import AdminLayout from '../../components/AdminLayout'
import { useApp } from '../../context/AppContext'

const statusBadgeMap = {
  Menunggu: 'admin-badge waiting',
  Dikonfirmasi: 'admin-badge confirmed',
  Ditolak: 'admin-badge rejected',
  Dibatalkan: 'admin-badge cancelled',
  Selesai: 'admin-badge completed',
}

export default function DashboardAdmin() {
  const navigate = useNavigate()
  const { rooms, bookings, users } = useApp()

  return (
    <AdminLayout>
      {/* Top 3 KPI Cards */}
      <section className="admin-kpi-grid-3" aria-label="Ringkasan Statistik">
        <button
          type="button"
          className="admin-kpi-card"
          onClick={() => navigate('/admin/ruangan')}
        >
          <div className="admin-kpi-icon">
            <Armchair size={22} />
          </div>
          <div className="admin-kpi-text">
            <div className="admin-kpi-value">{rooms.length + 10}</div>
            <div className="admin-kpi-label">Total Ruangan</div>
          </div>
        </button>

        <button
          type="button"
          className="admin-kpi-card"
          onClick={() => navigate('/admin/pemesanan')}
        >
          <div className="admin-kpi-icon">
            <FileEdit size={22} />
          </div>
          <div className="admin-kpi-text">
            <div className="admin-kpi-value">{bookings.length + 6}</div>
            <div className="admin-kpi-label">Total Pemesanan</div>
          </div>
        </button>

        <button
          type="button"
          className="admin-kpi-card"
          onClick={() => navigate('/admin/pengguna')}
        >
          <div className="admin-kpi-icon">
            <Users size={22} />
          </div>
          <div className="admin-kpi-text">
            <div className="admin-kpi-value">{users.length}</div>
            <div className="admin-kpi-label">Total Pengguna</div>
          </div>
        </button>
      </section>

      {/* Recent Bookings Table */}
      <section className="admin-section">
        <h2 className="admin-section-title">Pemesanan Terbaru</h2>

        <div className="table-card">
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>RUANGAN</th>
                  <th>PENGGUNA</th>
                  <th>TANGGAL</th>
                  <th>WAKTU</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {bookings.slice(0, 5).map((item) => (
                  <tr
                    key={item.id}
                    className="clickable-row"
                    onClick={() => navigate('/admin/pemesanan')}
                  >
                    <td className="font-semibold">{item.id}</td>
                    <td className="font-medium">{item.roomName}</td>
                    <td>{item.userName}</td>
                    <td>{item.date}</td>
                    <td>{item.time}</td>
                    <td>
                      <span
                        className={
                          statusBadgeMap[item.status] || 'admin-badge'
                        }
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </AdminLayout>
  )
}
