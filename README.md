# Roomio Scheduling System

Aplikasi manajemen peminjaman ruangan kampus berbasis **React + Vite** (Frontend) dan **Python** (Backend REST API), dibangun dengan mengadopsi prinsip **Twelve-Factor App**:

1. **Codebase**: Satu codebase yang dikelola dalam satu repositori Git (`https://github.com/hdulhaqq/Roomio`) untuk deployment lokal maupun produksi (Vercel).
2. **Dependencies**: Seluruh dependensi dideklarasikan secara eksplisit dan terisolasi melalui `package.json` + `package-lock.json` (JavaScript) dan `requirements.txt` (Python).
3. **Config**: Konfigurasi aplikasi (`HOST`, `PORT`, `CORS_ORIGIN`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `VITE_BACKEND_URL`, `VITE_API_BASE_URL`) disimpan di environment variables (`.env` / `.env.example`), terpisah dari kode sumber.

## Menjalankan di Lokal (Development)

### 1. Backend Python
```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python backend/app.py
```

### 2. Frontend React + Vite
```powershell
npm install
npm run dev
```
