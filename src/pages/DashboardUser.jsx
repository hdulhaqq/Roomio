import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Calendar,
  Clock,
  Users,
  Search,
  CheckCircle2,
} from 'lucide-react'
import UserLayout from '../components/UserLayout'
import CustomSelect from '../components/CustomSelect'
import { useApp } from '../context/AppContext'

const dateOptions = [
  { value: '24 Okt 2026', label: '24 Okt 2026' },
  { value: '25 Okt 2026', label: '25 Okt 2026' },
  { value: '26 Okt 2026', label: '26 Okt 2026' },
]

const ALL_FILTER_HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19]

const formatFilterTime = (h) => `${String(h).padStart(2, '0')}:00 WIB`
const parseFilterHour = (str) => parseInt(str.split(':')[0], 10)

const startTimeOptions = ALL_FILTER_HOURS.filter((h) => h < 19).map((h) => ({
  value: formatFilterTime(h),
  label: formatFilterTime(h),
}))

const capacityOptions = [
  { value: 'all', label: 'Semua Kapasitas' },
  { value: '4', label: '4 Orang' },
  { value: '6', label: '6 Orang' },
  { value: '8', label: '8 Orang' },
]

export default function DashboardUser() {
  const { rooms } = useApp()
  const navigate = useNavigate()

  const [date, setDate] = useState('24 Okt 2026')
  const [startTime, setStartTime] = useState('10:00 WIB')
  const [endTime, setEndTime] = useState('12:00 WIB')
  const [capacityFilter, setCapacityFilter] = useState('all')
  const [appliedCapacity, setAppliedCapacity] = useState('all')

  const startHour = parseFilterHour(startTime)
  const validEndTimeOptions = ALL_FILTER_HOURS.filter(
    (h) => h > startHour && h <= 19
  ).map((h) => ({
    value: formatFilterTime(h),
    label: formatFilterTime(h),
  }))

  const handleStartTimeChange = (newStart) => {
    setStartTime(newStart)
    const newStartHour = parseFilterHour(newStart)
    if (parseFilterHour(endTime) <= newStartHour) {
      setEndTime(formatFilterTime(Math.min(19, newStartHour + 2)))
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    setAppliedCapacity(capacityFilter)
  }

  const filteredRooms = rooms.filter((room) => {
    if (appliedCapacity === 'all') return true
    return room.capacity >= Number(appliedCapacity)
  })

  return (
    <UserLayout>
      {/* Search Filter Banner */}
      <section className="search-banner" aria-label="Cari Ruangan Tersedia">
        <h1 className="search-banner-title">Cari Ruangan Tersedia</h1>

        <form className="search-filter-bar" onSubmit={handleSearch}>
          <CustomSelect
            value={date}
            onChange={setDate}
            options={dateOptions}
            icon={<Calendar size={16} />}
            variant="white-shadow"
            ariaLabel="Tanggal"
          />

          <CustomSelect
            value={startTime}
            onChange={handleStartTimeChange}
            options={startTimeOptions}
            icon={<Clock size={16} />}
            variant="white-shadow"
            ariaLabel="Jam Mulai"
          />

          <CustomSelect
            value={endTime}
            onChange={setEndTime}
            options={validEndTimeOptions}
            icon={<Clock size={16} />}
            variant="white-shadow"
            ariaLabel="Jam Selesai"
          />

          <CustomSelect
            value={capacityFilter}
            onChange={setCapacityFilter}
            options={capacityOptions}
            icon={<Users size={16} />}
            variant="white-shadow"
            ariaLabel="Kapasitas"
          />

          <button type="submit" className="btn-search-navy">
            <Search size={16} />
            <span>Cari</span>
          </button>
        </form>
      </section>

      {/* Room Cards Grid */}
      <section className="rooms-grid" aria-label="Daftar Ruangan">
        {filteredRooms.map((room) => (
          <article key={room.id} className="room-card">
            <div className="room-card-img-wrap">
              <img
                src={room.imageUrl}
                alt={room.name}
                className="room-card-img"
              />
              <span className="room-badge-available">
                <span className="status-dot-green" />
                Tersedia
              </span>
            </div>

            <div className="room-card-body">
              <h2 className="room-card-title">{room.name}</h2>

              <div className="room-meta-list">
                <div className="room-meta-item">
                  <Users size={15} className="room-meta-icon" />
                  <span>
                    Kapasitas : <strong>{room.capacity} Orang</strong>
                  </span>
                </div>
                <div className="room-meta-item">
                  <CheckCircle2 size={15} className="room-meta-icon" />
                  <span>
                    Fasilitas :{' '}
                    <strong>{room.shortFacilities.join(', ')}</strong>
                  </span>
                </div>
              </div>

              <button
                type="button"
                className="btn-detail-soft"
                onClick={() => navigate(`/ruangan/${room.id}`)}
              >
                Lihat Detail
              </button>
            </div>
          </article>
        ))}
      </section>
    </UserLayout>
  )
}
