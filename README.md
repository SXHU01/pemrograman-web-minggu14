# Tugas Praktikum Minggu 14 — Integrasi Komponen, Bootstrap 5 & jQuery Legacy

**Identitas Mahasiswa:**
- **Nama:** Sulthan Firdaus Maskury
- **NIM:** 60225116
- **Mata Kuliah:** Pemrograman Web I (INF2511) — Sub-CPMK10.1.1
- **Program Studi:** Informatika, UIN K.H. Abdurrahman Wahid Pekalongan

---

## 1. Struktur Folder Proyek
```text
Tugas_Minggu14_UMKM/
├── index.html
├── jquery-legacy.html
├── README.md
├── css/
│   └── style.css
├── data/
│   ├── produk.json
│   └── produk-kosong.json
└── js/
    ├── api.js
    ├── ui.js
    ├── app.js
    └── jquery-legacy.js
```

## 2. Cara Menjalankan Proyek
Jalankan server lokal dari dalam folder proyek agar ES6 Modules dan `fetch()` berjalan tanpa blokir CORS:
```bash
cd Tugas_Minggu14_UMKM
python -m http.server 8014
```
- Halaman integrasi utama: `http://localhost:8014`
- Halaman pembanding jQuery legacy: `http://localhost:8014/jquery-legacy.html`

---

## 3. Utilitas & Komponen Bootstrap 5 yang Digunakan
- **Utilitas:** `container`, `row`, `col-md-6`, `col-xl-4`, `g-3`, `d-flex`, `flex-wrap`, `gap-2`, `my-3`, `py-4`, `d-none`.
- **Komponen:** `btn` (`btn-primary`, `btn-outline-secondary`, `btn-outline-danger`), `card` (`card-body`, `card-title`, `card-text`), `badge` (`text-bg-primary`), `alert` (`alert-info`, `alert-secondary`, `alert-success`, `alert-danger`), dan `collapse` (`data-bs-toggle="collapse"`).

---

## 4. Tabel Perbandingan Enam Operasi DOM Modern vs jQuery Legacy
| Operasi | DOM Modern (ES6+) | jQuery Legacy (3.7.1) | Catatan Teknis |
|---|---|---|---|
| **Seleksi elemen** | `document.querySelector("#id")` | `$("#id")` | API standar browser sudah mendukung selector CSS bawaan tanpa pustaka tambahan. |
| **Manipulasi kelas** | `el.classList.add("aktif")` | `$el.addClass("aktif")` | `classList` memodifikasi kelas tertentu secara aman tanpa menimpa kelas Bootstrap lain. |
| **Penanganan event** | `el.addEventListener("click", fn)` | `$el.on("click", fn)` | Dipasang satu kali saat inisialisasi di `app.js` agar tidak terjadi listener ganda. |
| **Pengambilan JSON** | `await fetch(url)` + `res.json()` | `$.getJSON(url).done(fn)` | `fetch` berbasis Promise modern dan wajib memeriksa `res.ok` untuk status HTTP 404/500. |
| **Penulisan teks** | `el.textContent = teks` | `$el.text(teks)` | Mencegah risiko XSS karena input ditulis sebagai teks murni, bukan markup HTML. |
| **Pengosongan elemen** | `el.replaceChildren()` | `$el.empty()` | `replaceChildren()` membersihkan seluruh node anak secara eksplisit dan efisien. |

---

## 5. Lembar Observasi & Jawaban Refleksi

### A. Tabel Lembar Observasi Pengujian
| No | Langkah / State | Input atau Aksi | Output Aktual | Sesuai? | Catatan |
|---|---|---|---|---|---|
| 1 | 1.5 Integrasi | Muat halaman | 6 kartu produk tampil rapi dalam grid responsif Bootstrap, `#daftar-statik` tersembunyi | Ya | Console bersih tanpa error |
| 2 | 1.5 Integrasi | Klik **Lihat detail** | Teks `#detail-produk` menampilkan nama, harga, dan kategori produk dengan `data-state="pilih"` | Ya | Listener dipasang per kartu |
| 3 | 1.6 Audit | Cek `id` dan `onclick` | Tidak ditemukan duplikasi `id`, inline style, maupun atribut `onclick` di HTML | Ya | Sesuai pemisahan 3 lapisan |
| 4 | 2.1 Dasar | JS dimatikan di DevTools | Daftar dua produk statik pada `#daftar-statik` tetap terbaca dan tata letak CSS tetap rapi | Ya | Progressive enhancement berjalan |
| 5 | 2.2 `success` | Klik **Muat ulang** | Alert hijau `"6 produk berhasil dimuat."` dengan `data-state="success"` | Ya | `aria-live="polite"` |
| 6 | 2.2 `empty` | Klik **Uji data kosong** | Alert abu-abu `"Belum ada produk untuk ditampilkan."` (`data-state="empty"`) & daftar statik muncul kembali | Ya | Fallback konten bekerja |
| 7 | 2.2 `error` | Klik **Uji error 404** | Alert merah `"Gagal memuat data: HTTP 404 Not Found..."` dengan `data-state="error"` | Ya | `aria-live="assertive"` |
| 8 | 2.3 Legacy | Klik **Muat dengan jQuery** | Console mencatat `jQuery versi: 3.7.1` dan 6 kartu tampil via `$.getJSON()` | Ya | Berjalan baik di `jquery-legacy.html` |

### B. Jawaban Pertanyaan Refleksi
1. **Mengapa daftar statik tetap ditulis di HTML meski JavaScript akan menyembunyikannya:**
   Untuk menerapkan prinsip *progressive enhancement*. Jika JavaScript gagal dimuat, diblokir ekstensi browser, koneksi terputus, atau halaman diakses oleh mesin pencari / pembaca layar sebelum skrip dieksekusi, pengguna tetap mendapatkan informasi dasar produk yang bermakna.
2. **Kasus ketika Bootstrap perlu ditimpa dengan CSS sendiri dan alasannya:**
   Pada indikator fokus keyboard (`:focus-visible`) dan aksen garis atas kartu produk (`.produk { border-top: 3px solid var(--w14-teal); }`). Tujuannya agar halaman memiliki identitas visual yang khas serta kontras fokus navigasi keyboard yang lebih jelas dibanding warna biru standar Bootstrap.
3. **Perbandingan `textContent` dan `innerHTML` serta kapan aman digunakan:**
   - `textContent` memperlakukan string murni sebagai teks biasa sehingga karakter `<` atau `>` tidak dirender sebagai tag HTML. Aman digunakan untuk menampilkan seluruh data dinamis dari JSON atau input pengguna karena bebas dari celah XSS.
   - `innerHTML` mem-parsing string menjadi elemen DOM. Hanya aman digunakan untuk markup statik terpercaya yang ditulis sendiri oleh pengembang, bukan dari sumber eksternal atau input pengguna.
4. **Mengapa `fetch` tidak melempar error untuk status 404 dan cara menanganinya:**
   Secara spesifikasi, `fetch()` hanya me-reject *Promise* apabila terjadi kegagalan jaringan tingkat rendah (seperti offline atau DNS error). Status HTTP 404/500 tetap dianggap sukses menerima respons HTTP dari server. Kode menanganinya di `js/api.js` dengan memeriksa `if (!respons.ok) { throw new Error(\`HTTP \${respons.status} \${respons.statusText}\`.trim()); }`.
5. **Keputusan teknis pemilihan DOM modern vs jQuery:**
   Proyek baru sebaiknya menggunakan DOM modern (`querySelector`, `classList`, `fetch`) karena seluruh API tersebut sudah didukung secara natif oleh browser modern, mengurangi beban unduhan pustaka eksternal, serta lebih mudah diuji secara modular menggunakan ES6. jQuery tetap relevan pada pemeliharaan sistem warisan (*legacy codebase*) yang sudah bergantung pada plugin jQuery lama agar tidak memerlukan penulisan ulang dari nol.
"# pemrograman-web-minggu14" 
