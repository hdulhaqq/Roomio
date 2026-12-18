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
import {
  formatIndonesianDate,
  getTodayISO,
  parseBookingRange,
} from '../utils/dateUtils'

const ALL_HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19]
const MAX_BOOKING_HOURS = 3

const DAILY_SESSIONS = [
  { label: '08.00 - 11.00 WIB', start: 8, end: 11 },
  { label: '11.00 - 14.00 WIB', start: 11, end: 14 },
  { label: '14.00 - 17.00 WIB', start: 14, end: 17 },
  { label: '17.00 - 19.00 WIB', start: 17, end: 19 },
]

const formatJamOption = (hour) => {
  const val = `${String(hour).padStart(2, '0')}.00`
  return { value: val, label: `${val} WIB` }
}

const parseHour = (timeStr) =>
  timeStr ? parseInt(timeStr.split('.')[0], 10) : null

const startJamOptions = ALL_HOURS.filter((h) => h < 19).map(formatJamOption)

export default function DetailRuangan() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { rooms, bookings, addBooking } = useApp()

  const room = rooms.find((r) => r.id === id) || rooms[0]
  const todayISO = getTodayISO()

  const [activePhoto, setActivePhoto] = useState(0)
  const [date, setDate] = useState(todayISO)
  const [startTime, setStartTime] = useState('')
  const [endTime, setEndTime] = useState('')
  const [purpose, setPurpose] = useState('')
  const [message, setMessage] = useState({ type: '', text: '' })

  const photos = room.gallery?.length ? room.gallery : [room.imageUrl]

  const formattedSelectedDate = formatIndonesianDate(date)
  const activeBookingsForDate = bookings.filter((b) => {
    if (b.roomId !== room.id && b.roomName !== room.name) return false
    if (b.status === 'Dibatalkan' || b.status === 'Ditolak') return false
    return b.date === formattedSelectedDate
  })

  const sessionStatuses = DAILY_SESSIONS.map((session) => {
    const isBusy = activeBookingsForDate.some((b) => {
      const range = parseBookingRange(b.time)
      if (!range) return false
      const [bStart, bEnd] = range
      return session.start < bEnd && session.end > bStart
    })
    return { ...session, isBusy }
  })

  const freeSessionCount = sessionStatuses.filter((s) => !s.isBusy).length

  const startHour = parseHour(startTime)
  const validEndJamOptions = ALL_HOURS.filter((h) => {
    if (startHour === null) return h >= 9 && h <= 19
    return h > startHour && h <= Math.min(19, startHour + MAX_BOOKING_HOURS)
  }).map(formatJamOption)

  const handleStartTimeChange = (newStart) => {
    setStartTime(newStart)
    const newStartHour = parseHour(newStart)
    const currentEndHour = parseHour(endTime)
    if (
      currentEndHour !== null &&
      (currentEndHour <= newStartHour ||
        currentEndHour - newStartHour > MAX_BOOKING_HOURS)
    ) {
      setEndTime('')
    }
    if (message.text) setMessage({ type: '', text: '' })
  }

  const handleBooking = (e) => {
    e.preventDefault()
    if (!date || date < todayISO) {
      setMessage({
        type: 'error',
        text: 'Tanggal pemesanan tidak boleh sebelum hari ini.',
      })
      return
    }
    if (!startTime || !endTime) {
      setMessage({
        type: 'error',
        text: 'Silakan pilih Jam Mulai dan Jam Selesai terlebih dahulu.',
      })
      return
    }
    const sHour = parseHour(startTime)
    const eHour = parseHour(endTime)
    if (eHour <= sHour || eHour > 19 || eHour - sHour > MAX_BOOKING_HOURS) {
      setMessage({
        type: 'error',
        text: 'Jam selesai harus setelah jam mulai (maks. 3 jam, paling malam 19.00 WIB).',
      })
      return
    }

    const hasConflict = activeBookingsForDate.some((b) => {
      const range = parseBookingRange(b.time)
      if (!range) return false
      const [bStart, bEnd] = range
      return sHour < bEnd && eHour > bStart
    })
    if (hasConflict) {
      setMessage({
        type: 'error',
        text: 'Jadwal tersebut sudah terpesan. Silakan pilih jam lain yang tersedia.',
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
            <span
              className={`room-badge-available ${
                freeSessionCount === 0 ? 'busy' : ''
              }`}
            >
              <span
                className={
                  freeSessionCount === 0
                    ? 'status-dot-amber'
                    : 'status-dot-green'
                }
              />
              {freeSessionCount === 0 ? 'Penuh' : 'Tersedia'}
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
                  Tanggal ({formattedSelectedDate})
                </label>
                <div className="booking-input-box">
                  <Calendar size={16} className="booking-input-icon" />
                  <input
                    id="booking-date"
                    type="date"
                    min={todayISO}
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value || todayISO)
                      if (message.text) setMessage({ type: '', text: '' })
                    }}
                  />
                </div>
              </div>

              <div className="booking-time-row">
                <div className="booking-field">
                  <label className="booking-label">Jam Mulai</label>
                  <CustomSelect
                    value={startTime}
                    onChange={handleStartTimeChange}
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
                    onChange={(val) => {
                      setEndTime(val)
                      if (message.text) setMessage({ type: '', text: '' })
                    }}
                    options={validEndJamOptions}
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
                  <span>Slot Tersedia ({formattedSelectedDate})</span>
                  <span
                    className={`slot-free-text ${
                      freeSessionCount === 0 ? 'full' : ''
                    }`}
                  >
                    {freeSessionCount} Sesi Bebas
                  </span>
                </div>
                <div className="slot-bars">
                  {sessionStatuses.map((s) => (
                    <span
                      key={s.label}
                      className={`slot-bar ${s.isBusy ? 'busy' : 'free'}`}
                      title={`${s.label}: ${
                        s.isBusy ? 'Sudah Terpesan' : 'Tersedia'
                      }`}
                    />
                  ))}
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
