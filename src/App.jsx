import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider } from './context/AppContext'

import Login from './pages/Login'
import Register from './pages/Register'
import Members from './pages/Members'
import DashboardUser from './pages/DashboardUser'
import DetailRuangan from './pages/DetailRuangan'
import RiwayatPemesanan from './pages/RiwayatPemesanan'
import ProfileUser from './pages/ProfileUser'

import DashboardAdmin from './pages/admin/DashboardAdmin'
import KelolaRuanganAdmin from './pages/admin/KelolaRuanganAdmin'
import KelolaPemesananAdmin from './pages/admin/KelolaPemesananAdmin'
import KelolaPenggunaAdmin from './pages/admin/KelolaPenggunaAdmin'
import ProfilAdmin from './pages/admin/ProfilAdmin'

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/anggota" element={<Members />} />
          <Route path="/members" element={<Members />} />

          {/* User Routes */}
          <Route path="/dashboard" element={<DashboardUser />} />
          <Route path="/ruangan/:id" element={<DetailRuangan />} />
          <Route path="/riwayat" element={<RiwayatPemesanan />} />
          <Route path="/profil" element={<ProfileUser />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<DashboardAdmin />} />
          <Route path="/admin/ruangan" element={<KelolaRuanganAdmin />} />
          <Route path="/admin/pemesanan" element={<KelolaPemesananAdmin />} />
          <Route path="/admin/pengguna" element={<KelolaPenggunaAdmin />} />
          <Route path="/admin/profil" element={<ProfilAdmin />} />

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}
