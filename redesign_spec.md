# Asmah Florist — Spesifikasi Redesain UI (Swiss Editorial Grid)

> **Catatan untuk Coding Agent:**
> File ini adalah *source of truth* untuk merombak tampilan UI/UX website **Asmah Florist** menjadi gaya **Swiss Editorial Grid**.
> **Kerjakan secara bertahap (Tahap 1 -> Tahap 2 -> Tahap 3).** Berhenti setelah menyelesaikan tahap yang diminta user agar user bisa mengecek tampilan di browser sebelum lanjut ke tahap berikutnya.

---

## 0. Aturan Wajib (Data & Aset Tidak Boleh Berubah)

1. **Jangan ganti, hapus, atau buat ulang foto apa pun.** Gunakan 100% file foto/gambar asli yang sudah ada di repository ini (`public/` atau `src/assets/`).
   - Khusus halaman **Tentang Kami**, periksa nama file gambar yang benar di folder proyek untuk memperbaiki `about_store.png` yang sebelumnya gagal dimuat (`naturalWidth: 0`). Jangan gunakan URL eksternal atau gambar placeholder.
2. **Jangan ubah data produk sedikit pun.** Pertahankan seluruh nama produk, kategori (`Papan Bunga`, `Bunga Anggrek`, `Standing Flower`, `Bunga Vas`, `Bouquet`), harga (termasuk label `"Mulai dari"`), badge status (`Terlaris`, `Populer`, `Premium`, `Best Seller`, `Jumbo`, `Eksklusif`, `Super Mewah`, `Hemat & Manis`), deskripsi, dan total 25 produk asli.
3. **Pertahankan seluruh konten & informasi kontak asli:**
   - Brand: **Asmah Florist — Flower Specialist**
   - Telepon / WhatsApp: `+62 852-8585-2685` (pertahankan fungsi & link WhatsApp yang sudah ada)
   - Email: `asmahflorist@gmail.com`
   - Instagram: `@asmahflorist`
   - Lokasi & Operasional: `Jakarta, Indonesia` | `Buka 24 Jam — Siap Melayani` | `Pengiriman: JABODETABEK & Bandung`
   - Testimoni asli (Siti Rahayu — Pernikahan, Budi Santoso — Grand Opening, Dewi Lestari — Wisuda), 4 Keunggulan, Cerita Kami (*"Langkah Kecil yang Dirintis dengan Hati"*), 4 Statistik (`500+`, `2+`, `50+`, `100%`), dan 4 Nilai Kami (`Kesegaran`, `Kualitas`, `Ketulusan`, `Ketepatan`).
4. **Pertahankan routing proyek** (`/`, `/catalog`, `/about`, atau sesuai router yang sudah berjalan) agar tidak ada halaman/tautan yang rusak.

---

## Design System (Berlaku untuk Semua Tahap)

### Palet Warna (Wajib Sama Persis)
```css
:root {
  --bg-main: #F5F0E6;
  --bg-section-alt: #EDEAE2;
  --bg-surface: #FAF7F2;
  --bg-card: #FFFFFF;
  --bg-card-hover: #F9F5EF;
  --primary: #546B45;
  --primary-dark: #3B4D30;
  --primary-light: #7C8F6F;
  --accent: #D4A090;
  --accent-dark: #B8806E;
  --accent-light: #E8C4B8;
  --grid-line: rgba(44, 51, 40, 0.16);
  --text-primary: #2C3328;
  --text-secondary: #546B45;
  --text-muted: #596154;
}
```
- **Footer:** latar `#2C3328`, border atas `2px solid #546B45`, teks `#F5F0E6` dan `rgba(245, 240, 230, 0.78)`.
- **Tombol Utama:** `linear-gradient(135deg, #546B45 0%, #3B4D30 100%)` teks `#F5F0E6`.
- **Tombol WhatsApp:** `linear-gradient(135deg, #25D366 0%, #128C7E 100%)` teks `#FFFFFF`.

### Tipografi Baru (Ganti Playfair Display & Inter)
Tambahkan Google Fonts berikut di `index.html`:
```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
```
- **Display / Judul Editorial:** `"Instrument Serif", Georgia, serif` — **wajib `font-weight: 400`** (regular & italic, jangan diberi `font-bold` agar tidak terjadi *faux-bold*), dengan `letter-spacing: -0.02em`.
- **Body / UI:** `"Plus Jakarta Sans", system-ui, sans-serif` (weight `400`–`700`).
- **Indeks / Kode / Harga / Metadata:** `"IBM Plex Mono", ui-monospace, monospace` dengan `font-variant-numeric: tabular-nums`.

### Prinsip Swiss Editorial Grid
- **Container utama:** `max-w-[1440px] mx-auto` dengan garis tepi vertikal `1px` (`border-x` warna `--grid-line`).
- **Geometri tajam:** Hilangkan *drop-shadow* berat dan sudut terlalu membulat (`rounded-2xl` / `rounded-full` pada kartu dan tombol). Gunakan sudut tajam `0px` (atau maksimal `2px`) dan garis pembatas tipis `1px`.
- **Border-Collapsed Grid:** Gunakan `gap-px` di atas latar `--grid-line` agar sel-sel grid berbagi garis tipis `1px` tanpa pernah membentuk garis ganda (*double border*).
- **Ikon Vektor:** Ganti emoji di UI (`🌸`, `🚚`, `✨`, `💎`, `💍`, `🏪`, `🎓`, `⏰`) dengan ikon garis tipis yang seragam (misalnya `lucide-react`).

---

## Tahap 1 — Fondasi Design System, Header & Footer

- [ ] Periksa struktur folder, file CSS/Tailwind, dan router proyek sebelum mengedit.
- [ ] Terapkan token warna asli dan 3 font baru (`Instrument Serif`, `Plus Jakarta Sans`, `IBM Plex Mono`) secara global.
- [ ] Buat **Top Utility Index Bar** (`#2C3328`, tinggi `36px`, font `IBM Plex Mono` `11px` uppercase):
  - Kiri: indikator hijau aktif + `OP. 24 JAM / PENGIRIMAN: JABODETABEK & BANDUNG`.
  - Kanan: link `@ASMAHFLORIST` dan `+62 852-8585-2685`.
- [ ] Buat **Sticky Hairline Navbar** (`#F5F0E6` semi-transparan + `backdrop-blur`, border bawah `1px`), dibagi per sel dengan border vertikal `1px`:
  - Sel kiri: wordmark `Asmah Florist` (`Instrument Serif`) + sublabel `FLOWER SPECIALIST`.
  - Sel tengah (desktop): `01 BERANDA`, `02 KATALOG`, `03 TENTANG KAMI`. Menu aktif menggunakan gaya *inverted* (latar `#2C3328`, teks `#F5F0E6`).
  - Sel kanan: tombol WhatsApp penuh tinggi navbar + tombol menu mobile yang rapi di layar kecil.
- [ ] Perbarui **Footer** (`#2C3328`, `border-t-2 border-[#546B45]`):
  - Hapus garis kemerahan liar di atas footer jika masih ada.
  - Grid 4 kolom terpisah garis tipis `rgba(245, 240, 230, 0.15)` (Brand, Navigasi, Kategori, Kontak & Jam Buka).
  - Beri padding aman pada baris copyright bawah (`pb-20` di mobile, `pr-32` di desktop) agar tombol WhatsApp melayang di pojok kanan bawah tidak menutupi teks footer.
- [ ] Bungkus konten utama dengan container `max-w-[1440px] mx-auto border-x` bergaris `1px`.

---

## Tahap 2 — Rombak Halaman Beranda (`/`)

- [ ] **Architectural Split Hero (12 kolom, border bawah `1px`):**
  - **Kiri (7 kolom):** Latar `#F5F0E6` (kontras tinggi, tidak menumpuk di atas foto). Baris metadata atas (`INDEX 01 — JAKARTA, INDONESIA` | `TOKO BUNGA TERBAIK`), judul besar `Instrument Serif` (*"Flower Specialist." dengan titik `#B8806E` dan aksen italic `#546B45`*), deskripsi asli, 2 tombol kotak tajam (`LIHAT KATALOG` & `PESAN CEPAT WA`), serta strip 3 kolom angka di bagian bawah hero (`500+ Pelanggan Puas` | `24 Jam Siap Melayani` | `100% Bunga Segar`).
  - **Kanan (5 kolom):** Foto hero asli tampil *full-bleed* mengisi penuh sel kanan, ditutup caption bar tipis (`FIG. 01 — STUDIO JAKARTA` | `JABODETABEK & BANDUNG`).
- [ ] **Section `01 / Indeks Kategori`:** Grid 5 kolom border-collapsed (`gap-px`) untuk 5 kategori (nomor `01`–`05`, jumlah item, foto asli kategori, nama kategori). Saat *hover*, sel berubah ke latar `#2C3328` dengan teks `#F5F0E6`. Klik mengarahkan ke `/catalog` dengan kategori terpilih.
- [ ] **Section `02 / Koleksi Unggulan`:** Grid 3 kolom border-collapsed untuk produk unggulan:
  - Header kartu: kode indeks (`AF-01`, dst. dalam `IBM Plex Mono`) + badge status solid kontras tinggi (bukan transparan di atas foto).
  - Wadah foto: tampilkan foto produk asli secara bersih agar tulisan pada foto papan bunga tidak terpotong (gunakan `object-cover object-center` atau `object-contain bg-[#FAF7F2]` sesuai rasio foto asli).
  - Isi & footer kartu: kategori, judul, deskripsi singkat, harga (`IBM Plex Mono` `tabular-nums`), dan tombol `DETAIL` / `PESAN`.
- [ ] **Section `03 / Keunggulan Asmah Florist`:** Grid 4 kolom border-collapsed dengan kode `A.01`–`A.04`, ikon `lucide-react`, judul, dan deskripsi asli.
- [ ] **Section `04 / Testimoni`:** Grid 3 kolom border-collapsed dengan header `REF. PERNIKAHAN`, `REF. GRAND OPENING`, `REF. WISUDA` + `5.0 / 5.0`, kutipan italic, dan nama pelanggan asli.
- [ ] **Split CTA Band (`#2C3328`):** Kiri (8 kolom) judul & teks *"Siap Memesan Bunga Impian Anda?"*, kanan (4 kolom) tombol `CHAT WHATSAPP SEKARANG` dan `LIHAT KATALOG DULU`.

---

## Tahap 3 — Rombak Halaman Katalog (`/catalog`) & Tentang Kami (`/about`)

### Halaman Katalog (`/catalog`)
- [ ] Header band dengan label `KATALOG LENGKAP / 25 ITEM` dan judul `Indeks Rangkaian Bunga`.
- [ ] **Toolbar Border-Collapsed:** Input pencarian + dropdown urutkan harga (`Unggulan`, `Harga: Terendah`, `Harga: Tertinggi`) + **Toggle tampilan `Grid` / `Indeks` (List View)** agar pengunjung bisa membandingkan harga ke-25 produk secara ringkas dalam baris tabel.
- [ ] **Tab Kategori Hairline:** `Semua`, `Papan Bunga`, `Bunga Anggrek`, `Standing Flower`, `Bunga Vas`, `Bouquet` beserta jumlah produk masing-masing.
- [ ] Pastikan seluruh 25 kartu produk langsung tampil tanpa bug kartu kosong putih / *delay carousel*, dan foto papan bunga tidak terpotong teksnya.
- [ ] Pertahankan modal detail / tombol pesan ke WhatsApp (termasuk teks pre-filled nama produk) serta split band *"Ingin Bunga Custom?"* dengan tombol `KONSULTASI GRATIS` di bagian bawah.

### Halaman Tentang Kami (`/about`)
- [ ] Layout Swiss Monograph ber-grid `1px`:
  - **Cerita Kami:** Split 5 kolom foto toko (perbaiki path gambar `about_store.png` dari aset lokal yang ada) + 7 kolom narasi *"Langkah Kecil yang Dirintis dengan Hati"*. Pastikan badge `CERITA KAMI` memakai `inline-block` agar pas membungkus teks (tidak melebar penuh).
  - **Statistik:** Grid 4 kolom (`500+`, `2+`, `50+`, `100%`) di bawah narasi.
  - **Nilai Kami:** Grid 4 kolom bernomor `01`–`04` (`Kesegaran`, `Kualitas`, `Ketulusan`, `Ketepatan`).
  - **Kontak Resmi:** Split 2 kolom (kiri ajakan + tombol WA, kanan tabel baris Telepon/WA, Email, Lokasi, Instagram).

### Verifikasi Akhir
- [ ] Pastikan responsif di layar mobile, tablet, dan desktop tanpa *horizontal overflow*.
- [ ] Pastikan tidak ada gambar rusak (`naturalWidth === 0`) dan seluruh link WhatsApp/navigasi bekerja normal.
- [ ] Jalankan `npm run build` dan pastikan build selesai tanpa error.
