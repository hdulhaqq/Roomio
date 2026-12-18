"""
Backend REST API untuk Roomio Scheduling System.
Menyediakan endpoint Auth, Ruangan, Pemesanan, Pengguna, dan Profil
di http://127.0.0.1:5000 tanpa dependensi eksternal.
"""

from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import os
import time


def _load_env_file():
    env_path = os.path.join(
        os.path.dirname(os.path.dirname(os.path.abspath(__file__))), ".env"
    )
    try:
        from dotenv import load_dotenv

        load_dotenv(env_path)
    except ImportError:
        if os.path.exists(env_path):
            with open(env_path, "r", encoding="utf-8") as f:
                for line in f:
                    line = line.strip()
                    if not line or line.startswith("#") or "=" not in line:
                        continue
                    key, val = line.split("=", 1)
                    os.environ.setdefault(key.strip(), val.strip())


_load_env_file()

APP_ENV = os.environ.get("APP_ENV", "development")
HOST = os.environ.get("HOST", "127.0.0.1")
PORT = int(os.environ.get("PORT", "5000"))
CORS_ORIGIN = os.environ.get("CORS_ORIGIN", "*")
ADMIN_EMAIL = os.environ.get("ADMIN_EMAIL", "admin@roomio.ac.id")
ADMIN_PASSWORD = os.environ.get("ADMIN_PASSWORD", "admin123")

# 1 Akun Admin (dari Config) + 5 Akun User
USERS = [
    {
        "id": "A001",
        "name": "Admin Unit Kampus",
        "email": ADMIN_EMAIL,
        "password": ADMIN_PASSWORD,
        "role": "Administrator",
        "status": "Aktif",
        "nim": "ADMIN-001",
        "faculty": "Unit Manajemen Kampus",
    },
    {
        "id": "U001",
        "name": "Mamang",
        "email": "muhmang@gmail.com",
        "password": "mamang123",
        "role": "Pengguna",
        "status": "Aktif",
        "nim": "220401010012",
        "faculty": "Fakultas Teknik",
    },
    {
        "id": "U002",
        "name": "Ulhaq",
        "email": "yaulhaq00@gmail.com",
        "password": "ulhaq123",
        "role": "Pengguna",
        "status": "Aktif",
        "nim": "220401010025",
        "faculty": "Fakultas Ekonomi",
    },
    {
        "id": "U003",
        "name": "Dini",
        "email": "dinidine@gmail.com",
        "password": "dini123",
        "role": "Pengguna",
        "status": "Aktif",
        "nim": "220401010033",
        "faculty": "Fakultas Kedokteran",
    },
    {
        "id": "U004",
        "name": "Ayya",
        "email": "fayyazaja@gmail.com",
        "password": "ayya123",
        "role": "Pengguna",
        "status": "Nonaktif",
        "nim": "220401010041",
        "faculty": "Mahasiswa Magister",
    },
    {
        "id": "U005",
        "name": "Budi Santoso",
        "email": "budi@gmail.com",
        "password": "budi123",
        "role": "Pengguna",
        "status": "Aktif",
        "nim": "220401010048",
        "faculty": "Teknik Informatika",
    },
]

ROOMS = [
    {
        "id": "1",
        "code": "RK-A201",
        "category": "RUANG KOLABORASI",
        "name": "Ruang Diskusi A",
        "location": "Gedung Perpustakaan Lt. 2",
        "detailLocation": "Gedung Teater & Kolaborasi, Lantai 2",
        "connectivity": "Eduroam & High-Speed WiFi 6",
        "capacity": 6,
        "facilities": ["AC", "Smart TV", "Whiteboard", "Power Plug"],
        "shortFacilities": ["AC", "Smart TV"],
        "imageName": "ruang_a.jpg",
        "available": True,
        "imageUrl": "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
        "gallery": [
            "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=900&q=80",
        ],
    },
    {
        "id": "2",
        "code": "RK-B204",
        "category": "RUANG PRESENTASI",
        "name": "Ruang Diskusi B",
        "location": "Gedung Perpustakaan Lt. 2",
        "detailLocation": "Gedung Perpustakaan Pusat, Lantai 2",
        "connectivity": "Eduroam & High-Speed WiFi 6",
        "capacity": 8,
        "facilities": ["AC", "Proyektor", "Whiteboard", "Sound System"],
        "shortFacilities": ["AC", "Proyektor"],
        "imageName": "ruang_b.jpg",
        "available": True,
        "imageUrl": "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80",
        "gallery": [
            "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
        ],
    },
    {
        "id": "3",
        "code": "RK-C302",
        "category": "RUANG KREATIF",
        "name": "Ruang Diskusi C",
        "location": "Gedung Perpustakaan Lt. 3",
        "detailLocation": "Pusat Kreativitas Mahasiswa, Lantai 3",
        "connectivity": "Eduroam & High-Speed WiFi 6",
        "capacity": 4,
        "facilities": ["AC", "Whiteboard", "Power Plug"],
        "shortFacilities": ["AC", "Whiteboard"],
        "imageName": "ruang_c.jpg",
        "available": True,
        "imageUrl": "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80",
        "gallery": [
            "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80",
        ],
    },
]

BOOKINGS = [
    {
        "id": "B001",
        "roomId": "1",
        "roomName": "Ruang Diskusi A",
        "location": "Gedung Riset Lt. 2",
        "userName": "Ulhaq",
        "date": "20 November 2026",
        "time": "11.00 - 12.00",
        "status": "Menunggu",
        "purpose": "Diskusi Tugas Akhir",
    },
    {
        "id": "B002",
        "roomId": "2",
        "roomName": "Ruang Diskusi B",
        "location": "Gedung Perpustakaan Lt. 1",
        "userName": "Mamang",
        "date": "14 November 2026",
        "time": "12.00 - 14.00",
        "status": "Dikonfirmasi",
        "purpose": "Presentasi Kelompok Cloud Computing",
    },
    {
        "id": "B003",
        "roomId": "2",
        "roomName": "Ruang Diskusi B",
        "location": "Gedung Perpustakaan Lt. 1",
        "userName": "Mamang",
        "date": "10 November 2026",
        "time": "09.00 - 11.00",
        "status": "Ditolak",
        "purpose": "Rapat Organisasi",
    },
    {
        "id": "B004",
        "roomId": "3",
        "roomName": "Ruang Diskusi C",
        "location": "Pusat Kreativitas Lt. 3",
        "userName": "Dini",
        "date": "10 November 2026",
        "time": "13.00 - 15.00",
        "status": "Dibatalkan",
        "purpose": "Brainstorming Lomba UI/UX",
    },
    {
        "id": "B005",
        "roomId": "1",
        "roomName": "Ruang Diskusi A",
        "location": "Gedung Riset Lt. 2",
        "userName": "Ayya",
        "date": "10 November 2026",
        "time": "10.00 - 14.00",
        "status": "Selesai",
        "purpose": "Kerja Kelompok Pemrograman Web",
    },
]


def _safe_user(u):
    data = {k: v for k, v in u.items() if k != "password"}
    data["authRole"] = "admin" if u["role"] == "Administrator" else "user"
    return data


class RoomioHandler(BaseHTTPRequestHandler):
    def _send_json(self, status_code, payload):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", CORS_ORIGIN)
        self.send_header("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()
        self.wfile.write(body)

    def _read_json_body(self):
        length = int(self.headers.get("Content-Length", 0))
        if length == 0:
            return {}
        raw = self.rfile.read(length).decode("utf-8")
        return json.loads(raw)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", CORS_ORIGIN)
        self.send_header("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    # -------------------- GET --------------------
    def do_GET(self):
        if self.path == "/api/health":
            self._send_json(200, {
                "status": "ok",
                "rooms": len(ROOMS),
                "bookings": len(BOOKINGS),
                "users": len(USERS),
            })
            return

        if self.path == "/api/rooms":
            self._send_json(200, {"rooms": ROOMS})
            return

        if self.path == "/api/bookings":
            self._send_json(200, {"bookings": BOOKINGS})
            return

        if self.path == "/api/users":
            self._send_json(200, {"users": [_safe_user(u) for u in USERS]})
            return

        self._send_json(404, {"message": "Endpoint tidak ditemukan."})

    # -------------------- POST --------------------
    def do_POST(self):
        try:
            data = self._read_json_body()
        except json.JSONDecodeError:
            self._send_json(400, {"message": "Format JSON tidak valid."})
            return

        if self.path == "/api/login":
            email = str(data.get("email", "")).strip().lower()
            password = str(data.get("password", ""))

            if not email or not password:
                self._send_json(400, {"message": "Email dan password wajib diisi."})
                return

            user = next(
                (u for u in USERS if u["email"].lower() == email and u["password"] == password),
                None,
            )
            if not user:
                self._send_json(401, {"message": "Email atau password salah."})
                return

            safe = _safe_user(user)
            safe["role"] = safe["authRole"]
            self._send_json(200, {"message": "Login berhasil.", "user": safe})
            return

        if self.path == "/api/register":
            name = str(data.get("fullName", "")).strip()
            email = str(data.get("email", "")).strip().lower()
            password = str(data.get("password", ""))

            if not name or not email or not password:
                self._send_json(400, {"message": "Nama lengkap, email, dan password wajib diisi."})
                return

            if len(password) < 6:
                self._send_json(400, {"message": "Password minimal 6 karakter."})
                return

            if any(u["email"].lower() == email for u in USERS):
                self._send_json(409, {"message": "Email sudah terdaftar."})
                return

            new_user = {
                "id": f"U{len(USERS):03d}",
                "name": name,
                "email": email,
                "password": password,
                "role": "Pengguna",
                "status": "Aktif",
                "nim": f"22040101{100 + len(USERS):04d}",
                "faculty": "Mahasiswa Kampus",
            }
            USERS.append(new_user)
            self._send_json(201, {"message": "Registrasi berhasil.", "user": _safe_user(new_user)})
            return

        if self.path == "/api/rooms":
            name = str(data.get("name", "")).strip()
            if not name:
                self._send_json(400, {"message": "Nama ruangan wajib diisi."})
                return

            raw_fac = str(data.get("facilities", "AC, Whiteboard"))
            fac_list = [f.strip() for f in raw_fac.split(",") if f.strip()] or ["AC", "Whiteboard"]
            room_id = str(int(time.time() * 1000))
            new_room = {
                "id": room_id,
                "code": f"RK-{room_id[-4:]}",
                "category": "RUANG KOLABORASI",
                "name": name,
                "location": str(data.get("location", "Gedung Perpustakaan Lt. 2")),
                "detailLocation": str(data.get("location", "Gedung Perpustakaan Lt. 2")),
                "connectivity": "Eduroam & High-Speed WiFi 6",
                "capacity": int(data.get("capacity", 6)),
                "facilities": fac_list,
                "shortFacilities": fac_list[:2],
                "imageName": str(data.get("imageName", "ruang_baru.jpg")),
                "available": True,
                "imageUrl": "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
                "gallery": [
                    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
                ],
            }
            ROOMS.append(new_room)
            self._send_json(201, {"room": new_room})
            return

        if self.path == "/api/bookings":
            new_id = f"B{len(BOOKINGS) + 1:03d}"
            new_booking = {
                "id": new_id,
                "roomId": str(data.get("roomId", "1")),
                "roomName": str(data.get("roomName", "Ruang Diskusi A")),
                "location": str(data.get("location", "Gedung Perpustakaan Lt. 2")),
                "userName": str(data.get("userName", "Pengguna")),
                "date": str(data.get("date", "30 Maret 2026")),
                "time": str(data.get("time", "10.00 - 12.00")),
                "status": "Menunggu",
                "purpose": str(data.get("purpose", "Kegiatan Akademik")),
            }
            BOOKINGS.insert(0, new_booking)
            self._send_json(201, {"booking": new_booking})
            return

        if self.path == "/api/users":
            name = str(data.get("name", "")).strip()
            email = str(data.get("email", "")).strip().lower()
            if not name or not email:
                self._send_json(400, {"message": "Nama dan email wajib diisi."})
                return

            new_user = {
                "id": f"U{len(USERS) + 1:03d}",
                "name": name,
                "faculty": str(data.get("faculty", "Fakultas Teknik")),
                "email": email,
                "password": "password123",
                "role": str(data.get("role", "Pengguna")),
                "status": "Aktif",
                "nim": f"22040101{200 + len(USERS):04d}",
            }
            USERS.append(new_user)
            self._send_json(201, {"user": _safe_user(new_user)})
            return

        self._send_json(404, {"message": "Endpoint tidak ditemukan."})

    # -------------------- PUT --------------------
    def do_PUT(self):
        try:
            data = self._read_json_body()
        except json.JSONDecodeError:
            self._send_json(400, {"message": "Format JSON tidak valid."})
            return

        if self.path.startswith("/api/rooms/"):
            room_id = self.path.split("/api/rooms/")[-1]
            room = next((r for r in ROOMS if r["id"] == room_id), None)
            if not room:
                self._send_json(404, {"message": "Ruangan tidak ditemukan."})
                return

            if "name" in data:
                room["name"] = data["name"]
            if "location" in data:
                room["location"] = data["location"]
            if "capacity" in data:
                room["capacity"] = int(data["capacity"])
            if "facilities" in data:
                fac = (
                    [f.strip() for f in data["facilities"].split(",") if f.strip()]
                    if isinstance(data["facilities"], str)
                    else data["facilities"]
                )
                room["facilities"] = fac
                room["shortFacilities"] = fac[:2]

            self._send_json(200, {"room": room})
            return

        if self.path == "/api/profile":
            email = str(data.get("email", "")).strip().lower()
            user = next((u for u in USERS if u["email"].lower() == email), None)
            if user and "name" in data:
                user["name"] = data["name"]
            self._send_json(200, {"message": "Profil diperbarui."})
            return

        self._send_json(404, {"message": "Endpoint tidak ditemukan."})

    # -------------------- PATCH --------------------
    def do_PATCH(self):
        try:
            data = self._read_json_body()
        except json.JSONDecodeError:
            self._send_json(400, {"message": "Format JSON tidak valid."})
            return

        if self.path.startswith("/api/bookings/"):
            booking_id = self.path.split("/api/bookings/")[-1]
            booking = next((b for b in BOOKINGS if b["id"] == booking_id), None)
            if not booking:
                self._send_json(404, {"message": "Pemesanan tidak ditemukan."})
                return
            if "status" in data:
                booking["status"] = data["status"]
            self._send_json(200, {"booking": booking})
            return

        if self.path.startswith("/api/users/") and self.path.endswith("/status"):
            user_id = self.path.split("/api/users/")[-1].replace("/status", "")
            user = next((u for u in USERS if u["id"] == user_id), None)
            if not user:
                self._send_json(404, {"message": "Pengguna tidak ditemukan."})
                return
            if user["role"] == "Administrator":
                self._send_json(403, {"message": "Akun Administrator tidak dapat dinonaktifkan."})
                return
            user["status"] = "Nonaktif" if user["status"] == "Aktif" else "Aktif"
            self._send_json(200, {"user": _safe_user(user)})
            return

        self._send_json(404, {"message": "Endpoint tidak ditemukan."})

    # -------------------- DELETE --------------------
    def do_DELETE(self):
        if self.path.startswith("/api/rooms/"):
            room_id = self.path.split("/api/rooms/")[-1]
            before = len(ROOMS)
            ROOMS[:] = [r for r in ROOMS if r["id"] != room_id]
            if len(ROOMS) == before:
                self._send_json(404, {"message": "Ruangan tidak ditemukan."})
                return
            self._send_json(200, {"deleted": room_id})
            return

        if self.path.startswith("/api/bookings/"):
            booking_id = self.path.split("/api/bookings/")[-1]
            before = len(BOOKINGS)
            BOOKINGS[:] = [b for b in BOOKINGS if b["id"] != booking_id]
            if len(BOOKINGS) == before:
                self._send_json(404, {"message": "Pemesanan tidak ditemukan."})
                return
            self._send_json(200, {"deleted": booking_id})
            return

        if self.path.startswith("/api/users/"):
            user_id = self.path.split("/api/users/")[-1]
            target = next((u for u in USERS if u["id"] == user_id), None)
            if target and target["role"] == "Administrator":
                self._send_json(403, {"message": "Akun Administrator tidak dapat dihapus."})
                return
            before = len(USERS)
            USERS[:] = [u for u in USERS if u["id"] != user_id]
            if len(USERS) == before:
                self._send_json(404, {"message": "Pengguna tidak ditemukan."})
                return
            self._send_json(200, {"deleted": user_id})
            return

        self._send_json(404, {"message": "Endpoint tidak ditemukan."})

    def log_message(self, format, *args):
        print(f"[Roomio Backend] {self.address_string()} - {format % args}")


if __name__ == "__main__":
    server = ThreadingHTTPServer((HOST, PORT), RoomioHandler)
    print(f"Roomio Backend API ({APP_ENV}) berjalan di http://{HOST}:{PORT}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer dihentikan.")
        server.server_close()
