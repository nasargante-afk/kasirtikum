# Titik Kumpul Coffee POS — Paket Perbaikan Awal

Paket ini disiapkan sebagai baseline yang bersih dan siap pakai karena riwayat file ZIP dari sesi sebelumnya tidak tersedia di konteks saat ini.

## Isi Paket
- `index.html` — Struktur halaman POS responsif
- `css/style.css` — Styling dasar
- `js/firebase-config.js` — Konfigurasi Firebase Firestore & deteksi mode fallback
- `js/app.js` — Logika keranjang, format Rupiah, reset, dan penyimpanan transaksi lokal (`localStorage`)
- `manifest.json` — Metadata PWA dasar

## Catatan Integrasi
1. Masukkan kredensial Firestore di `js/firebase-config.js` bila ingin sinkronisasi cloud.
2. Jika ada bug spesifik (mis. loyalti poin, cetak struk, stok bahan, atau aturan Firestore), kirimkan potongan kodenya agar langsung ditambal ke versi berikutnya.
