import React, { createContext, useContext, useEffect, useState } from 'react'
import { API_BASE_URL } from '../config'
import { formatIndonesianDate, getTodayISO } from '../utils/dateUtils'

const AppContext = createContext(null)

const initialRooms = [
  {
    id: '1',
    code: 'RK-A201',
    category: 'RUANG KOLABORASI',
    name: 'Ruang Diskusi A',
    location: 'Gedung Perpustakaan Lt. 2',
    detailLocation: 'Gedung Teater & Kolaborasi, Lantai 2',
    connectivity: 'Eduroam & High-Speed WiFi 6',
    capacity: 6,
    facilities: ['AC', 'Smart TV', 'Whiteboard', 'Power Plug'],
    shortFacilities: ['AC', 'Smart TV'],
    imageName: 'ruang_a.jpg',
    available: true,
    imageUrl:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=900&q=80',
    ],
  },
  {
    id: '2',
    code: 'RK-B204',
    category: 'RUANG PRESENTASI',
    name: 'Ruang Diskusi B',
    location: 'Gedung Perpustakaan Lt. 2',
    detailLocation: 'Gedung Perpustakaan Pusat, Lantai 2',
    connectivity: 'Eduroam & High-Speed WiFi 6',
    capacity: 8,
    facilities: ['AC', 'Proyektor', 'Whiteboard', 'Sound System'],
    shortFacilities: ['AC', 'Proyektor'],
    imageName: 'ruang_b.jpg',
    available: true,
    imageUrl:
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80',
    ],
  },
  {
    id: '3',
    code: 'RK-C302',
    category: 'RUANG KREATIF',
    name: 'Ruang Diskusi C',
    location: 'Gedung Perpustakaan Lt. 3',
    detailLocation: 'Pusat Kreativitas Mahasiswa, Lantai 3',
    connectivity: 'Eduroam & High-Speed WiFi 6',
    capacity: 4,
    facilities: ['AC', 'Whiteboard', 'Power Plug'],
    shortFacilities: ['AC', 'Whiteboard'],
    imageName: 'ruang_c.jpg',
    available: true,
    imageUrl:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80',
    ],
  },
]

const initialBookings = [
  {
    id: 'B001',
    roomId: '1',
    roomName: 'Ruang Diskusi A',
    location: 'Gedung Riset Lt. 2',
    userName: 'Ulhaq',
    date: '20 November 2026',
    time: '11.00 - 12.00',
    status: 'Menunggu',
    purpose: 'Diskusi Tugas Akhir',
  },
  {
    id: 'B002',
    roomId: '2',
    roomName: 'Ruang Diskusi B',
    location: 'Gedung Perpustakaan Lt. 1',
    userName: 'Mamang',
    date: '14 November 2026',
    time: '12.00 - 14.00',
    status: 'Dikonfirmasi',
    purpose: 'Presentasi Kelompok Cloud Computing',
  },
  {
    id: 'B003',
    roomId: '2',
    roomName: 'Ruang Diskusi B',
    location: 'Gedung Perpustakaan Lt. 1',
    userName: 'Mamang',
    date: '10 November 2026',
    time: '09.00 - 11.00',
    status: 'Ditolak',
    purpose: 'Rapat Organisasi',
  },
  {
    id: 'B004',
    roomId: '3',
    roomName: 'Ruang Diskusi C',
    location: 'Pusat Kreativitas Lt. 3',
    userName: 'Dini',
    date: '10 November 2026',
    time: '13.00 - 15.00',
    status: 'Dibatalkan',
    purpose: 'Brainstorming Lomba UI/UX',
  },
  {
    id: 'B005',
    roomId: '1',
    roomName: 'Ruang Diskusi A',
    location: 'Gedung Riset Lt. 2',
    userName: 'Ayya',
    date: '10 November 2026',
    time: '10.00 - 14.00',
    status: 'Selesai',
    purpose: 'Kerja Kelompok Pemrograman Web',
  },
]

const initialUsers = [
  {
    id: 'U001',
    name: 'Mamang',
    faculty: 'Fakultas Teknik',
    email: 'muhmang@gmail.com',
    role: 'Pengguna',
    status: 'Aktif',
  },
  {
    id: 'U002',
    name: 'Ulhaq',
    faculty: 'Fakultas Ekonomi',
    email: 'yaulhaq00@gmail.com',
    role: 'Pengguna',
    status: 'Aktif',
  },
  {
    id: 'U003',
    name: 'Dini',
    faculty: 'Fakultas Kedokteran',
    email: 'dinidine@gmail.com',
    role: 'Pengguna',
    status: 'Aktif',
  },
  {
    id: 'U004',
    name: 'Ayya',
    faculty: 'Mahasiswa Magister',
    email: 'fayyazaja@gmail.com',
    role: 'Pengguna',
    status: 'Nonaktif',
  },
  {
    id: 'U005',
    name: 'Imas',
    faculty: 'Bagian Umum & Perlengkapan',
    email: 'limakelima@gmail.com',
    role: 'Administrator',
    status: 'Aktif',
  },
]

const STORAGE_KEYS = {
  rooms: 'roomio_rooms_v1',
  bookings: 'roomio_bookings_v1',
  users: 'roomio_users_v1',
  currentUser: 'roomio_current_user_v1',
}

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function AppProvider({ children }) {
  const [rooms, setRooms] = useState(() =>
    loadFromStorage(STORAGE_KEYS.rooms, initialRooms)
  )
  const [bookings, setBookings] = useState(() =>
    loadFromStorage(STORAGE_KEYS.bookings, initialBookings)
  )
  const [users, setUsers] = useState(() =>
    loadFromStorage(STORAGE_KEYS.users, initialUsers)
  )
  const [currentUser, setCurrentUser] = useState(() =>
    loadFromStorage(STORAGE_KEYS.currentUser, {
      name: 'Budi Santoso',
      email: 'budi@gmail.com',
      nim: '220401010048',
      faculty: 'Teknik Informatika',
      role: 'user',
      avatarUrl:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    })
  )

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.rooms, JSON.stringify(rooms))
    } catch {}
  }, [rooms])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(bookings))
    } catch {}
  }, [bookings])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users))
    } catch {}
  }, [users])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(currentUser))
    } catch {}
  }, [currentUser])

  useEffect(() => {
    const syncFromBackend = async () => {
      try {
        const [roomsRes, bookingsRes, usersRes] = await Promise.all([
          fetch(`${API_BASE_URL}/api/rooms`),
          fetch(`${API_BASE_URL}/api/bookings`),
          fetch(`${API_BASE_URL}/api/users`),
        ])
        if (roomsRes.ok) {
          const data = await roomsRes.json()
          if (Array.isArray(data.rooms)) setRooms(data.rooms)
        }
        if (bookingsRes.ok) {
          const data = await bookingsRes.json()
          if (Array.isArray(data.bookings)) setBookings(data.bookings)
        }
        if (usersRes.ok) {
          const data = await usersRes.json()
          if (Array.isArray(data.users)) setUsers(data.users)
        }
      } catch {
        // Fallback ke state lokal jika backend Python tidak aktif (mis. mode frontend-only Vercel)
      }
    }
    syncFromBackend()
  }, [])

  const addBooking = ({ room, date, startTime, endTime, purpose }) => {
    const nextNumber = bookings.length + 1
    const id = `B${String(nextNumber).padStart(3, '0')}`
    const formattedDate = formatIndonesianDate(date || getTodayISO())
    const newBooking = {
      id,
      roomId: room.id,
      roomName: room.name,
      location: room.location,
      userName: currentUser.name,
      date: formattedDate,
      time: `${startTime} - ${endTime}`,
      status: 'Menunggu',
      purpose: purpose || 'Kegiatan Akademik',
    }
    setBookings((prev) => [newBooking, ...prev])
    fetch(`${API_BASE_URL}/api/bookings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newBooking),
    }).catch(() => {})
    return newBooking
  }

  const updateBookingStatus = (id, status) => {
    setBookings((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    )
    fetch(`${API_BASE_URL}/api/bookings/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    }).catch(() => {})
  }

  const deleteBooking = (id) => {
    setBookings((prev) => prev.filter((item) => item.id !== id))
    fetch(`${API_BASE_URL}/api/bookings/${id}`, { method: 'DELETE' }).catch(() => {})
  }

  const addRoom = (roomData) => {
    const nextId = String(Date.now())
    const facilitiesArr = roomData.facilities
      .split(',')
      .map((f) => f.trim())
      .filter(Boolean)
    const newRoom = {
      id: nextId,
      code: `RK-${nextId.slice(-4)}`,
      category: 'RUANG KOLABORASI',
      name: roomData.name,
      location: roomData.location,
      detailLocation: roomData.location,
      connectivity: 'Eduroam & High-Speed WiFi 6',
      capacity: Number(roomData.capacity) || 6,
      facilities: facilitiesArr.length ? facilitiesArr : ['AC', 'Whiteboard'],
      shortFacilities: facilitiesArr.slice(0, 2),
      imageName: roomData.imageName || 'ruang_baru.jpg',
      available: true,
      imageUrl:
        'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80',
      ],
    }
    setRooms((prev) => [...prev, newRoom])
    fetch(`${API_BASE_URL}/api/rooms`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(roomData),
    }).catch(() => {})
  }

  const updateRoom = (id, updated) => {
    setRooms((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r
        const facilitiesArr =
          typeof updated.facilities === 'string'
            ? updated.facilities
                .split(',')
                .map((f) => f.trim())
                .filter(Boolean)
            : r.facilities
        return {
          ...r,
          name: updated.name ?? r.name,
          location: updated.location ?? r.location,
          capacity: Number(updated.capacity) || r.capacity,
          facilities: facilitiesArr,
          shortFacilities: facilitiesArr.slice(0, 2),
        }
      })
    )
    fetch(`${API_BASE_URL}/api/rooms/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated),
    }).catch(() => {})
  }

  const deleteRoom = (id) => {
    setRooms((prev) => prev.filter((r) => r.id !== id))
    fetch(`${API_BASE_URL}/api/rooms/${id}`, { method: 'DELETE' }).catch(() => {})
  }

  const addUser = (userData) => {
    const nextNum = users.length + 1
    const newUser = {
      id: `U${String(nextNum).padStart(3, '0')}`,
      name: userData.name,
      faculty: userData.faculty || 'Fakultas Teknik',
      email: userData.email,
      role: userData.role || 'Pengguna',
      status: 'Aktif',
    }
    setUsers((prev) => [...prev, newUser])
    fetch(`${API_BASE_URL}/api/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    }).catch(() => {})
  }

  const toggleUserStatus = (id) => {
    const target = users.find((u) => u.id === id)
    if (target?.role === 'Administrator') return
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, status: u.status === 'Aktif' ? 'Nonaktif' : 'Aktif' }
          : u
      )
    )
    fetch(`${API_BASE_URL}/api/users/${id}/status`, { method: 'PATCH' }).catch(() => {})
  }

  const deleteUser = (id) => {
    const target = users.find((u) => u.id === id)
    if (target?.role === 'Administrator') return
    setUsers((prev) => prev.filter((u) => u.id !== id))
    fetch(`${API_BASE_URL}/api/users/${id}`, { method: 'DELETE' }).catch(() => {})
  }

  const updateProfile = (profileData) => {
    setCurrentUser((prev) => ({ ...prev, ...profileData }))
    fetch(`${API_BASE_URL}/api/profile`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: profileData.email || currentUser.email,
        name: profileData.name || currentUser.name,
      }),
    }).catch(() => {})
  }

  const loginUser = (userObj) => {
    setCurrentUser((prev) => ({
      ...prev,
      ...userObj,
    }))
  }

  return (
    <AppContext.Provider
      value={{
        rooms,
        bookings,
        users,
        currentUser,
        addBooking,
        updateBookingStatus,
        deleteBooking,
        addRoom,
        updateRoom,
        deleteRoom,
        addUser,
        toggleUserStatus,
        deleteUser,
        updateProfile,
        loginUser,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
