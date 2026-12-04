"""
Backend sederhana (hardcoded) untuk autentikasi Roomio (Login & Register).
Menjalankan server HTTP di http://127.0.0.1:5000 tanpa dependensi eksternal.
"""

from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json

# 1 Akun Admin + 5 Akun User (Hardcoded)
USERS = [
    {
        "id": "A001",
        "name": "Admin Unit Kampus",
        "email": "admin@roomio.ac.id",
        "password": "admin123",
        "role": "admin",
        "nim": "ADMIN-001",
        "faculty": "Unit Manajemen Kampus",
    },
    {
        "id": "U001",
        "name": "Budi Santoso",
        "email": "budi@gmail.com",
        "password": "budi123",
        "role": "user",
        "nim": "220401010048",
        "faculty": "Teknik Informatika",
    },
    {
        "id": "U002",
        "name": "Mamang",
        "email": "muhmang@gmail.com",
        "password": "mamang123",
        "role": "user",
        "nim": "220401010012",
        "faculty": "Fakultas Teknik",
    },
    {
        "id": "U003",
        "name": "Ulhaq",
        "email": "yaulhaq00@gmail.com",
        "password": "ulhaq123",
        "role": "user",
        "nim": "220401010025",
        "faculty": "Fakultas Ekonomi",
    },
    {
        "id": "U004",
        "name": "Dini",
        "email": "dinidine@gmail.com",
        "password": "dini123",
        "role": "user",
        "nim": "220401010033",
        "faculty": "Fakultas Kedokteran",
    },
    {
        "id": "U005",
        "name": "Ayya",
        "email": "fayyazaja@gmail.com",
        "password": "ayya123",
        "role": "user",
        "nim": "220401010041",
        "faculty": "Mahasiswa Magister",
    },
]


class RoomioAuthHandler(BaseHTTPRequestHandler):
    def _send_json(self, status_code, payload):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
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
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def do_GET(self):
        if self.path == "/api/health":
            self._send_json(200, {"status": "ok", "total_users": len(USERS)})
            return
        self._send_json(404, {"message": "Endpoint tidak ditemukan."})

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

            safe_user = {k: v for k, v in user.items() if k != "password"}
            self._send_json(200, {"message": "Login berhasil.", "user": safe_user})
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
                "role": "user",
                "nim": f"22040101{100 + len(USERS):04d}",
                "faculty": "Mahasiswa Kampus",
            }
            USERS.append(new_user)
            safe_user = {k: v for k, v in new_user.items() if k != "password"}
            self._send_json(201, {"message": "Registrasi berhasil.", "user": safe_user})
            return

        self._send_json(404, {"message": "Endpoint tidak ditemukan."})

    def log_message(self, format, *args):
        print(f"[Roomio Backend] {self.address_string()} - {format % args}")


if __name__ == "__main__":
    server = ThreadingHTTPServer(("127.0.0.1", 5000), RoomioAuthHandler)
    print("Roomio Auth Backend berjalan di http://127.0.0.1:5000")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer dihentikan.")
        server.server_close()
