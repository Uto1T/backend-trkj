
# Backend Sederhana TRKJ

## 1. Deskripsi

Backend Sederhana TRKJ adalah aplikasi REST API yang dibuat menggunakan Node.js dan Express.js.

Aplikasi ini menyediakan data informasi mengenai program TRKJ, dosen, berita, lowongan pekerjaan, pedoman tugas akhir, dan jadwal yudisium.

## 2. Teknologi

- Node.js
- Express.js
- CORS
- JavaScript (ES Modules)

## 3. Struktur Proyek

```text
backend-trkj/
├── src/
│   ├── data/
│   ├── controllers/
│   ├── routes/
│   ├── app.js
│   └── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## 4. Daftar Endpoint

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/api/profil` | Menampilkan profil TRKJ |
| GET | `/api/dosen` | Menampilkan daftar dosen |
| GET | `/api/berita` | Menampilkan berita |
| GET | `/api/karir` | Menampilkan informasi lowongan pekerjaan |
| GET | `/api/pedoman` | Menampilkan pedoman tugas akhir |
| GET | `/api/yudisium` | Menampilkan informasi yudisium |

## 5. Cara Instalasi

Pastikan Node.js dan npm sudah terpasang.

Buka terminal di folder proyek, kemudian jalankan:

```bash
npm install
```

## 6. Cara Menjalankan

Jalankan server menggunakan perintah:

```bash
npm run dev
```

Server berjalan di alamat:

`http://localhost:3000`

## 7. Catatan

Proyek ini menggunakan data statis (hardcoded) JavaScript dan tidak menggunakan database.