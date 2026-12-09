# Website Unduhan Usaha Kita

Halaman unduhan resmi **Usaha Kita** — aplikasi kasir, stok, pembelian, kas, dan laporan laba yang berjalan offline.

Situs statis tanpa build step: HTML, CSS, dan JavaScript murni. Dihosting dengan **GitHub Pages**.

**URL:** https://azzambayanhaq.github.io/website-usahakita/

## Struktur

```
.
├── index.html                  # Halaman utama
├── 404.html                    # Halaman 404
├── robots.txt                  # Aturan crawler + sitemap
├── sitemap.xml                 # Sitemap satu halaman
├── assets/
│   ├── styles.css              # Semua gaya
│   ├── app.js                  # Navigasi, reveal, salin SHA-256
│   ├── favicon.svg
│   └── og-image.png            # Gambar pratinjau sosial 1200x630
├── downloads/
│   └── UsahaKita-Windows-Setup-1.4.0-x64.exe
└── tool/
    └── make-og.ps1             # Skrip pembuat og-image.png (Windows)
```

## Memperbarui versi unduhan

1. Salin installer baru ke `downloads/`, misalnya
   `UsahaKita-Windows-Setup-1.5.0-x64.exe`.
2. Hitung checksum:

   ```powershell
   Get-FileHash .\downloads\UsahaKita-Windows-Setup-1.5.0-x64.exe -Algorithm SHA256
   ```

3. Perbarui di `index.html`:
   - semua tautan `href="downloads/..."` (hero, kartu unduhan, CTA),
   - teks versi dan ukuran,
   - nilai `#sha256`,
   - teks versi di footer.
4. Hapus installer lama bila sudah tidak dipakai agar repo tetap ringan.
5. Commit dan push ke `main`.

## Menambah APK Android

Saat APK siap:

1. Letakkan di `downloads/UsahaKita-Android-1.4.0.apk`.
2. Di `index.html`, pada kartu Android:
   - ganti `<button class="btn btn-disabled" ...>` menjadi `<a class="btn btn-primary btn-block" href="downloads/..." download>`,
   - ubah badge `Segera hadir` menjadi `Tersedia` (`status-pill soon` → `status-pill live`),
   - isi ukuran file dan checksum.
3. Perbarui teks "sedang disiapkan" pada hero, FAQ, dan catatan unduhan.
4. Perbarui `assets/app.js` bila hint Android tidak lagi diperlukan.

## Menjalankan lokal

Buka `index.html` langsung di browser, atau jalankan server statis:

```powershell
python -m http.server 8080
```

Lalu buka http://localhost:8080.

## Deploy (GitHub Pages)

Sekali saja:

1. Buka **Settings → Pages** di repo `website-usahakita`.
2. Bagian **Build and deployment**, pilih **Source: Deploy from a branch**.
3. Pilih branch **main** dan folder **/ (root)**, lalu **Save**.

Setiap push ke `main` akan diterbitkan otomatis dalam 1–2 menit.
File `.nojekyll` memastikan folder `assets/` dan `downloads/` disajikan apa adanya.

## Catatan

- Installer Windows belum ditandatangani (unsigned), sehingga SmartScreen dapat menampilkan peringatan.
- File backup aplikasi berupa JSON tanpa enkripsi; sarankan pengguna menyimpannya di tempat aman.
- Jangan mengunggah `android/key.properties` atau keystore ke repo ini.
