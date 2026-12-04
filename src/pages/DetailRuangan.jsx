import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  ChevronLeft,
  Camera,
  MapPin,
  Wifi,
  Users,
  CheckCircle2,
  Calendar,
  Clock,
  Pencil,
  Info,
} from 'lucide-react'
import UserLayout from '../components/UserLayout'
import CustomSelect from '../components/CustomSelect'
import { useApp } from '../context/AppContext'

const startJamOptions = [
  { value: '08.00', label: '08.00 WIB' },
  { value: '10.00', label: '10.00 WIB' },
  { value: '13.00', label: '13.00 WIB' },
  { value: '15.00', label: '15.00 WIB' },
]

const endJamOptions = [
  { value: '10.00', label: '10.00 WIB' },
  { value: '12.00', label: '12.00 WIB' },
  { value: '15.00', label: '15.00 WIB' },
  { value: '17.00', label: '17.00 WIB' },
]

export default function DetailRuangan() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { rooms, addBooking } = useApp()

  const room = rooms.find((r) => r.id === id) || rooms[0]
  const [activePhoto, setActivePhoto] = useState(0)
  const [date, setDate] = useState('2026-03-30')
  const [startTime, setStartTime] = useState('')
  const [endTime, setEndTime] = useState('')
  const [purpose, setPurpose] = useState('')
  const [message, setMessage] = useState({ type: '', text: '' })

  const photos = room.gallery?.length ? room.gallery : [room.imageUrl]

  const handleBooking = (e) => {
    e.preventDefault()
    if (!startTime || !endTime) {
      setMessage({
        type: 'error',
        text: 'Silakan pilih Jam Mulai dan Jam Selesai terlebih dahulu.',
      })
      return
    }
    addBooking({
      room,
      date,
      startTime,
      endTime,
      purpose,
    })
    setMessage({
      type: 'success',
      text: 'Pemesanan berhasil diajukan! Mengalihkan ke Riwayat Pemesanan...',
    })
    setTimeout(() => {
      navigate('/riwayat')
    }, 1000)
  }

  return (
    <UserLayout>
      <div className="detail-back-row">
        <button
          type="button"
          className="back-link-btn"
          onClick={() => navigate('/dashboard')}
        >
          <ChevronLeft size={16} />
          <span>Kembali</span>
        </button>
      </div>

      <div className="detail-grid">
        {/* Left Column: Gallery & Info */}
        <div className="detail-left">
          <div className="detail-main-photo-wrap">
            <img
              src={photos[activePhoto] || room.imageUrl}
              alt={room.name}
              className="detail-main-photo"
            />
            <span className="room-badge-available">
              <span className="status-dot-green" />
              Tersedia
            </span>
            <div className="detail-photo-caption">
              <Camera size={14} />
              <span>Foto Utama - {room.location}</span>
            </div>
          </div>

          <div className="detail-thumbs">
            {photos.map((img, idx) => (
              <button
                key={idx}
                type="button"
                className={`detail-thumb-btn ${
                  activePhoto === idx ? 'active' : ''
                }`}
                onClick={() => setActivePhoto(idx)}
              >
                <img src={img} alt={`${room.name} ${idx + 1}`} />
              </button>
            ))}
          </div>

          <div className="detail-info-cards">
            <div className="detail-info-card">
              <div className="detail-info-icon">
                <MapPin size={18} />
              </div>
              <div>
                <div className="detail-info-label">LOKASI</div>
                <div className="detail-info-value">{room.detailLocation}</div>
              </div>
            </div>

            <div className="detail-info-card">
              <div className="detail-info-icon">
                <Wifi size={18} />
              </div>
              <div>
                <div className="detail-info-label">KONEKTIVITAS</div>
                <div className="detail-info-value">{room.connectivity}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Booking Form & Rules */}
        <div className="detail-right">
          <section className="detail-booking-card">
            <div className="detail-card-top">
              <span className="detail-category-badge">{room.category}</span>
              <span className="detail-code-text">Kode: {room.code}</span>
            </div>

            <h1 className="detail-room-title">{room.name}</h1>

            <div className="detail-room-specs">
              <div className="room-meta-item">
                <Users size={15} className="room-meta-icon" />
                <span>
                  Kapasitas : <strong>{room.capacity} Orang</strong>
                </span>
              </div>
              <div className="room-meta-item">
                <CheckCircle2 size={15} className="room-meta-icon" />
                <span>
                  Fasilitas : <strong>{room.facilities.join(', ')}</strong>
                </span>
              </div>
            </div>

            <hr className="detail-divider" />

            <div className="booking-header-row">
              <h2 className="booking-section-title">Pilih Jadwal Pemesanan</h2>
              <span className="booking-limit-note">Maks. 3 Jam / Hari</span>
            </div>

            <form className="booking-form" onSubmit={handleBooking}>
              <div className="booking-field">
                <label className="booking-label" htmlFor="booking-date">
                  Tanggal
                </label>
                <div className="booking-input-box">
                  <Calendar size={16} className="booking-input-icon" />
                  <input
                    id="booking-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>
              </div>

              <div className="booking-time-row">
                <div className="booking-field">
                  <label className="booking-label">Jam Mulai</label>
                  <CustomSelect
                    value={startTime}
                    onChange={setStartTime}
                    options={startJamOptions}
                    placeholder="Pilih Jam"
                    icon={<Clock size={16} />}
                    variant="soft"
                    ariaLabel="Jam Mulai"
                  />
                </div>

                <div className="booking-field">
                  <label className="booking-label">Jam Selesai</label>
                  <CustomSelect
                    value={endTime}
                    onChange={setEndTime}
                    options={endJamOptions}
                    placeholder="Pilih Jam"
                    icon={<Clock size={16} />}
                    variant="soft"
                    ariaLabel="Jam Selesai"
                  />
                </div>
              </div>

              <div className="booking-field">
                <label className="booking-label" htmlFor="purpose">
                  Keperluan / Nama Kegiatan
                </label>
                <div className="booking-input-box">
                  <Pencil size={15} className="booking-input-icon" />
                  <input
                    id="purpose"
                    type="text"
                    placeholder="Contoh: Kerja Kelompok Tugas Besar Pemrograman Web"
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                  />
                </div>
              </div>

              <div className="slot-status-box">
                <div className="slot-status-header">
                  <span>Slot Tersedia Hari Ini</span>
                  <span className="slot-free-text">4 Sesi Bebas</span>
                </div>
                <div className="slot-bars" aria-hidden="true">
                  <span className="slot-bar free" />
                  <span className="slot-bar busy" />
                  <span className="slot-bar free" />
                  <span className="slot-bar free" />
                </div>
              </div>

              {message.text && (
                <p className={`form-feedback ${message.type}`} role="alert">
                  {message.text}
                </p>
              )}

              <button type="submit" className="btn-book-room">
                <Pencil size={15} />
                <span>Pesan Ruangan</span>
              </button>

              <p className="booking-instant-note">
                Persetujuan instan berlaku untuk civitas akademika aktif.
              </p>
            </form>
          </section>

          <section className="detail-rules-card">
            <div className="rules-title-row">
              <Info size={17} className="rules-icon" />
              <h3>Tata Tertib Penggunaan</h3>
            </div>
            <p className="rules-text">
              Harap menjaga kebersihan ruangan, mematikan AC dan Smart TV sebelum
              meninggalkan ruangan, serta membatalkan reservasi 30 menit
              sebelumnya jika ada perubahan jadwal.
            </p>
          </section>
        </div>
      </div>
    </UserLayout>
  )
}
