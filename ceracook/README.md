# Ceracook

Website oil pot keramik handmade. React (Vite) di `frontend/`, Express di `backend/`.

## Menjalankan (butuh Node.js 18 atau lebih baru)

Terminal 1:

    cd backend
    npm install
    npm run dev

Terminal 2:

    cd frontend
    npm install
    npm run dev

Buka http://localhost:5173

## Foto
Ekspor foto dari Canva, taruh di `frontend/public/images/` dengan nama:
`hero.jpg`, `about.jpg`, `oil-pot-kecil.jpg`, `oil-pot-medium.jpg`.
Sebelum diisi, halaman menampilkan kotak penanda.

## API
- `GET /api/products` daftar produk
- `POST /api/bookings` simpan pemesanan ke `backend/storage/bookings.json`

## Batasan
Belum ada login admin, notifikasi WhatsApp/email, pengecekan kuota jadwal, atau pembatasan spam.
Untuk hosting, frontend dan API perlu satu domain (reverse proxy `/api`).
