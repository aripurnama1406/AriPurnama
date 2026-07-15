# Portofolio — Muhammad Ari Purnama

Website portofolio satu halaman (single-page), dibangun dengan HTML, CSS, dan JavaScript murni (tanpa framework/build tool).

🔗 **Live site:** _(isi link GitHub Pages di sini setelah publish, contoh: `https://username.github.io/nama-repo/`)_

## Struktur File

```
.
├── index.html          # Struktur & konten halaman
├── style.css           # Desain visual (tema, tipografi, layout, responsif)
├── script.js            # Interaksi (rotasi peran, progress bar, tab aktif, scroll reveal, copy-to-clipboard)
├── assets/
│   ├── photo-portrait.jpg   # Foto profil di hero section
│   ├── photo-square.jpg     # Foto kecil di navbar
│   └── CV_Muhammad_Ari_Purnama.pdf   # Diunduh lewat tombol "Unduh CV"
└── README.md
```

⚠️ **Penting:** folder `assets/` wajib ikut di-upload ke GitHub dengan strukturnya tetap sama (jangan taruh isinya di root). Kalau tidak, foto dan tombol unduh CV di situs akan rusak (broken).

## Isi Halaman

- **Home** — perkenalan singkat, foto profil, tombol kontak & unduh CV
- **About** — latar belakang pendidikan dan keahlian
- **Experience** — pengalaman kerja di Sedjenak Mie Kopi & PT IPMS (format timeline)
- **Projects** — proyek nyata dari pengalaman kerja di PT IPMS
- **Education** — riwayat pendidikan, Microsoft Office Specialist, dan Oracle Academy (DBMS)
- **Skills** — kemampuan teknis, non-teknis, dan bahasa
- **Contact** — email & nomor telepon (klik untuk salin)

## Menjalankan Secara Lokal

Cukup buka `index.html` langsung di browser, atau jalankan server statis sederhana:

```bash
python3 -m http.server 8000
```

lalu buka `http://localhost:8000` di browser.

## Deploy ke GitHub Pages

1. Buat repository baru di GitHub (bisa publik/private, asal Pages diaktifkan).
2. Upload `index.html`, `style.css`, `script.js`, **dan folder `assets/` beserta isinya** ke root repo (bukan di dalam subfolder lain). Saat upload lewat browser, drag folder `assets` langsung — GitHub otomatis mempertahankan strukturnya.
3. Buka **Settings → Pages**.
4. Pada **Source**, pilih branch `main` dan folder `/ (root)`, lalu **Save**.
5. Tunggu 1–2 menit, GitHub akan menampilkan URL situs, biasanya:
   `https://<username-github>.github.io/<nama-repo>/`
6. (Opsional) Jika punya domain sendiri, tambahkan lewat menu **Custom domain** di halaman Pages yang sama.

## Lisensi

Hak Cipta © Muhammad Ari Purnama. Seluruh konten dan kode dalam repo ini milik pribadi dan digunakan untuk keperluan portofolio.
