<!-- ALL Create by LamberthRumpaidus -->
<div align="center">
  <img src="./assets/images/logo-lr-web.png" alt="Identitas visual Lamberth Rumpaidus — Portofolio" width="140" />
  <h1>Lamberth Rumpaidus — Portofolio</h1>
  <p>Portofolio digital · Pengembangan kreatif · Pengalaman interaktif</p>
  <p><a href="https://lamberthrumpaidus.tech/">Website</a> · <a href="https://lamberthrumpaidus.tech/documentation.html">Dokumentasi</a> · <a href="https://github.com/lamberthrumpaidus/lamberthrumpaidus">Profil pengembang</a></p>
</div>

---

## Gambaran umum

Portofolio pribadi Lamberth Paulinus Rumpaidus menyajikan profil, karya, dokumentasi, serta pengalaman visual interaktif. Website ini bertindak sebagai **gateway utama** pada domain `https://lamberthrumpaidus.tech/` yang mengintegrasikan seluruh proyek web melalui reverse proxy Netlify.

## Bagian utama & Integrasi Domain

| Halaman / Path | Keterangan |
|---|---|
| [`/`](https://lamberthrumpaidus.tech/) | Profil, proyek, keahlian dan kontak |
| [`/documentation.html`](https://lamberthrumpaidus.tech/documentation.html) | Studi kasus dan dokumentasi teknis |
| [`/design-system.html`](https://lamberthrumpaidus.tech/design-system.html) | Identitas visual, tipografi, warna, dan komponen |
| [`/landlord/`](https://lamberthrumpaidus.tech/landlord/) | LANDLORD — 3D Fantasy Browser Game |
| [`/rubaka/`](https://lamberthrumpaidus.tech/rubaka/) | Rubaka — 2D Action Platformer |
| [`/lastasylum/`](https://lamberthrumpaidus.tech/lastasylum/) | Last Asylum — 3D Survival Game |
| [`/ilai/`](https://lamberthrumpaidus.tech/ilai/) | Indie Legends Arcade Island |
| [`/mentalcare/`](https://lamberthrumpaidus.tech/mentalcare/) | MentalCare — Flutter Web Wellness App |
| [`/arcade/`](https://lamberthrumpaidus.tech/arcade/) | Arcade Collection Game (20-in-1) |
| [`/omniscience/`](https://lamberthrumpaidus.tech/omniscience/) | Omni-Science Computing Lab |
| [`/pixelpay/`](https://lamberthrumpaidus.tech/pixelpay/) | PixelPay — FinTech Top-Up Interface |
| `/404.html` | THE LOST DIMENSION — Custom WebGL 404 Experience |

## Struktur

| Lokasi | Fungsi |
|---|---|
| `index.html` | Halaman portofolio |
| `404.html` | Halaman 404 interaktif WebGL (*The Lost Dimension*) |
| `documentation.html` | Dokumentasi proyek |
| `design-system.html` | Sistem desain |
| `netlify.toml` | Konfigurasi reverse proxy, header keamanan, dan HTTP 404 |
| `sitemap.xml` & `robots.txt` | Metadata pengindeksan mesin pencari |
| `assets/` | Tipografi, identitas visual, kode interaksi dan gaya |
| `server.cjs` | Server lokal tanpa dependensi eksternal |

## Formulir kontak dan konfirmasi email

Formulir mengirim pesan melalui Netlify Functions dan Resend, dengan konfirmasi otomatis berdasarkan kategori dan bahasa situs. Tetapkan environment variables di Netlify untuk proyek profil, scope Functions (Production):

- `RESEND_API_KEY`: API key khusus Portfolio, Sending access, domain auth.lamberthrumpaidus.tech.
- `CONTACT_TO`: alamat email pemilik yang menerima pesan.
- `CONTACT_FROM`: opsional, default `Portfolio <portfolio@auth.lamberthrumpaidus.tech>`.

Jangan menyimpan API key dalam source code. Setelah deployment, uji pengiriman, cek kotak masuk pengunjung dan pemilik serta Resend Logs. Endpoint memiliki validasi, honeypot, pembatasan per IP/domain, dan idempotensi. Pengiriman menggunakan dua email per permintaan dan berbagi kuota akun Resend.

## Pengujian deployment produksi

Deployment produksi perlu dijalankan ulang setelah perubahan alamat penerima `CONTACT_TO`. Pastikan konfigurasi terbaru diterapkan pada fungsi kontak sebelum menguji pengiriman baru.

Setelah konfigurasi variabel lingkungan Resend diperbarui, lakukan deployment produksi terbaru untuk menerapkan konfigurasi fungsi kontak. Verifikasi status Published di Netlify dan uji formulir kontak serta email konfirmasi menggunakan alamat pengujian yang Anda miliki.

Pemeriksaan produksi: pastikan `CONTACT_TO` sesuai alamat aktif pemilik (termasuk seluruh huruf pada nama pengguna Gmail), lalu periksa dua pengiriman terpisah di Resend: notifikasi admin berisi pesan lengkap dan konfirmasi pengunjung. Jika alamat lama berstatus Suppressed, gunakan alamat yang benar pada deployment baru; jangan mengirim ulang ke alamat yang tidak valid.

## Menjalankan secara lokal

```bash
git clone https://github.com/lamberthrumpaidus/profil.git
cd profil
node server.cjs
```

Buka `http://127.0.0.1:8000/`. Node.js diperlukan untuk server lokal; website daring dapat digunakan tanpa instalasi.

---

<div align="center">
  <sub>Create by LamberthRumpaidus · <a href="https://github.com/lamberthrumpaidus/lamberthrumpaidus">Lamberth Rumpaidus</a></sub>
</div>

## Migrasi Rust — tahap 1 (branch rust-migration)

Logika pemfilteran dan perenderan katalog proyek, keahlian, proses, serta pencarian dokumentasi kini memiliki implementasi Rust yang dikompilasi menjadi WebAssembly. HTML/CSS tetap diperlukan oleh browser; modul JavaScript kecil memuat WASM. Renderer lama dipertahankan sebagai fallback selama migrasi. Animasi Three.js/GSAP, bahasa, tema, navigasi, kontak Resend, dan halaman 404 belum dipindah ke Rust. Semua rute reverse proxy dipertahankan. Jangan merge sebelum pemeriksaan build, browser, dan pengiriman email berhasil.

```bash
bash scripts/build-rust.sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Pemeriksaan browser: `document.documentElement.dataset.portfolioEngine` harus bernilai `rust-wasm`; uji pencarian, filter, pergantian bahasa, dokumentasi, responsivitas, 3D dan kontak pada preview Netlify. Tes lokal tidak menjalankan Netlify Functions. Cargo.lock harus dibuat dan dikomit setelah build terverifikasi.

## Migrasi Rust — tahap 2

Rust kini juga memproses validasi kontak, penyusunan dua email Resend, idempotensi SHA-256, verifikasi hasil pengiriman, perhitungan pose kunci 3D, posisi partikel dan ikan, gelombang design-system, progres scroll, pergantian bahasa/tema, dan jarak edit saran halaman 404. Netlify masih menggunakan adaptor HTTP Node dan Three.js/GSAP tetap sebagai adaptor/mesin rendering. Kode lama pada browser tetap sebagai fallback; ini belum migrasi murni seluruh JavaScript. Email harus diuji pada Netlify Deploy Preview dengan environment variables yang sah. Build menghasilkan WebAssembly browser dan modul yang dibundel ke fungsi Netlify; folder hasil build diabaikan Git. Tidak ada rahasia yang disimpan dalam source.

## Migrasi Rust — tahap 3

Perender dokumentasi lengkap, pencarian perintah, saran rute 404, interpolasi animasi, dan server preview localhost kini memiliki implementasi Rust. Untuk preview jalankan `bash scripts/build-rust.sh` kemudian `cargo run --bin serve`. Server lokal tidak menyediakan gateway Netlify atau pengiriman email produksi. Three.js/GSAP, shader GLSL, data JavaScript historis, penghubung DOM dan fallback browser masih dipertahankan untuk kompatibilitas; migrasi tidak diklaim 100% Rust. Branch main tidak disentuh.

### Pengujian tahap lanjutan

`node scripts/test-contact.mjs` menguji adaptor Netlify dengan Resend palsu (tidak ada email yang benar-benar dikirim). GitHub Actions juga menjalankan pengujian Chromium untuk memastikan WASM benar-benar aktif, katalog, filter, bahasa, tema dan dokumentasi berfungsi. Hasil pengujian pada branch terbaru harus lulus sebelum deployment produksi.

### Publikasi migrasi

Pengujian browser lokal memblokir layanan eksternal (font, CDN, gambar jarak jauh) dan menguji fallback tanpa WebGL agar jaringan luar tidak menyebabkan timeout. Setelah seluruh pengujian lulus, workflow pada branch rust-migration mencoba fast-forward ke main hanya jika main masih pada commit awal dan commit yang diuji masih merupakan head branch. Tidak menggunakan force push. Status Netlify dan email produksi harus diverifikasi terpisah.
