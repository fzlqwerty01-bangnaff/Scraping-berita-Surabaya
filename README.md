# API Scraping Berita Nasional & Lokal Surabaya

API berbasis **Node.js** dan **Express** yang dirancang untuk melakukan *scraping* berita secara *real-time* dari berbagai portal berita ternama di Indonesia, serta **33 portal berita lokal** khusus wilayah Surabaya dan Jawa Timur.

Proyek ini sangat berguna untuk agregasi data, riset analisis teks, pemantauan media, maupun kebutuhan integrasi sistem informasi perkotaan.

---

## 🚀 Fitur Utama

- **Real-Time Scraping:** Mengambil berita terkini saat API diakses menggunakan Axios dan Cheerio.
- **Nasional & Regional:** Mendukung portal berita besar seperti Kompas, CNN Indonesia, Tribunnews, Tempo, dan Liputan 6.
- **Berita Lokal Surabaya & Jatim:** Terintegrasi dengan **33 portal berita lokal** Surabaya/Jawa Timur (Jawa Pos, Suara Surabaya, Beritajatim, dll.).
- **Tagging System:** Mendukung pencarian berita berdasarkan kata kunci/tag wilayah (misal: `/kompas/tag/surabaya`).
- **Akses Lintas Perangkat:** Server dikonfigurasi untuk dapat diakses dari perangkat lain (HP/tablet) dalam satu jaringan Wi-Fi menggunakan hostname lokal PC (`http://nafifauzi:3000/`).
- **Auto-Start di Windows:** Dilengkapi skrip otomatisasi untuk langsung berjalan saat komputer dinyalakan.

---

## 🛠️ Instalasi & Cara Menjalankan

### Persyaratan Sistem
- [Node.js](https://nodejs.org/) (versi terbaru sangat direkomendasikan)
- Windows / macOS / Linux

### Langkah Instalasi
1. Clone atau unduh repositori proyek ini ke komputer Anda.
2. Buka Terminal atau Command Prompt di folder proyek, lalu jalankan perintah:
   ```bash
   npm install
   ```

### Menjalankan Server secara Manual
Untuk menjalankan server API:
```bash
npm start
```
Server secara default akan mendengarkan request di port `3000` (atau sesuai konfigurasi env). Anda dapat membukanya melalui browser di: [http://localhost:3000/](http://localhost:3000/)

### Menjalankan Otomatis di Windows (Auto-Start)
Anda dapat menggunakan berkas `jalankan-otomatis.bat` yang ada di root folder proyek ini. Untuk membuatnya berjalan secara otomatis setiap kali komputer Anda dinyalakan:
1. Salin berkas `jalankan-otomatis.bat` atau buat shortcut-nya.
2. Pindahkan berkas/shortcut tersebut ke folder **Startup** Windows Anda:
   - Tekan `Win + R` di keyboard Anda.
   - Ketik `shell:startup` lalu tekan Enter.
   - Tempel (*paste*) berkas/shortcut di folder yang terbuka tersebut.

---

## 📡 Dokumentasi Endpoint API

### 1. Endpoint Utama
- **Halaman Utama (Daftar API):** [GET] `/`

### 2. Portal Berita Nasional (Kategori & Detail)
- **Kompas:** 
  - Utama: [GET] `/kompas`
  - Tag Spesifik: [GET] `/kompas/tag/:tag` (Contoh: `/kompas/tag/surabaya`)
- **CNN Indonesia:**
  - Utama: [GET] `/cnnindonesia`
  - Tag Spesifik: [GET] `/cnnindonesia/tag/:tag` (Contoh: `/cnnindonesia/tag/surabaya`)
- **Tribunnews:**
  - Utama: [GET] `/tribunnews`
  - Tag Spesifik: [GET] `/tribunnews/tag/:tag` (Contoh: `/tribunnews/tag/surabaya`)
- **Tempo:** [GET] `/tempo`
- **Liputan 6:** [GET] `/liputan6`

### 3. 33 Portal Lokal Surabaya (`/surabaya`)
- **Daftar Seluruh Portal Surabaya:** [GET] `/surabaya`
- **Mengambil Berita dari Portal Spesifik:** [GET] `/surabaya/:sourceId`

#### Daftar ID Portal Lokal (`:sourceId`):
- `suarasurabaya` : Suara Surabaya
- `jawapos` : Jawa Pos
- `surya` : Surya (Tribun Network)
- `harianbangsa` : Harian Bangsa
- `radarsurabaya` : Radar Surabaya
- `memorandum` : Memorandum
- `pojokkiri` : Pojok Kiri
- `surabayapagi` : Surabaya Pagi
- `bhirawa` : Bhirawa
- `dutamasyarakat` : Duta Masyarakat
- `hariandisway` : Harian Disway
- `bangsaonline` : Bangsaonline
- `beritajatim` : Beritajatim
- `tribunjatim` : Tribun Jatim
- `tribunsurabaya` : Tribun Surabaya
- `detikjatim` : DetikJatim
- `idntimesjatim` : IDN Times Jatim
- `ngopibareng` : Ngopibareng
- `surabayanewsweek` : Surabaya Newsweek
- `mili` : Mili.id
- `nawacita` : Nawacita
- `surabayakini` : Surabayakini
- `ayosurabaya` : AyoSurabaya
- `surabayainsider` : Surabaya Insider
- `jatimnow` : JatimNow
- `lenteratoday` : Lenteratoday
- `globalnews` : Global News
- `lensaindonesia` : Lensa Indonesia
- `jatimpos` : Jatimpos
- `ketik` : Ketik
- `jtv` : JTV
- `antarajatim` : Antara Jatim
- `inewssurabaya` : iNews Surabaya

---

## 👨‍💻 Profil Pengembang (Developer)

Proyek ini dikembangkan dan disempurnakan oleh:

* **Nama:** Nafi' Fauzi Al Fadhil
* **Pendidikan:** Mahasiswa S1 Matematika, Universitas Negeri Surabaya (Unesa)
* **Kontak:**
  - 📧 **Email:** nafifauzi357@gmail.com
  - 💬 **WhatsApp:** [085648014061](https://wa.me/6285648014061)

Feel free untuk menghubungi saya jika ada pertanyaan, kebutuhan kustomisasi API, kolaborasi riset data, atau pelaporan kendala teknis (bug).

---

## 📄 Lisensi (License)

Proyek ini dilisensikan di bawah **MIT License**. 

```text
Copyright (c) 2026 Nafi' Fauzi Al Fadhil
```
Detail informasi mengenai perizinan penggunaan, penyebaran, dan modifikasi kode dapat dilihat pada berkas [LICENSE](LICENSE).