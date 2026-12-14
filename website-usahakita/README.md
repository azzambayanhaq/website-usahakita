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
│   ├── UsahaKita-Windows-Setup-1.4.1-x64.exe
│   └── UsahaKita-Android-1.4.1.apk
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

## Memperbarui APK Android

1. Build APK release dari repo aplikasi: `flutter build apk --release`.
2. Salin ke `downloads/UsahaKita-Android-<versi>.apk`.
3. Hitung checksum:

   ```powershell
   Get-FileHash .\downloads\UsahaKita-Android-1.4.1.apk -Algorithm SHA256
   ```

4. Perbarui di `index.html`: tautan APK, teks versi/ukuran, dan nilai `#sha256-android`.
5. Hapus APK lama bila sudah tidak dipakai.
6. Commit dan push ke `main`.

> **Penting:** APK 1.4.1 ditandatangani dengan keystore rilis baru yang dibuat 9 Desember 2026 karena keystore 1.4.0 tidak ditemukan. APK ini **tidak bisa dipasang sebagai update** di atas 1.4.0. Pengguna lama harus backup → uninstall → install → restore. Keystore dan kata sandinya disimpan di `E:\UsahaKita-Keys` (di luar repo) dan `android/keystore/usahakita-release.jks` (di-ignore Git). Jangan pernah menghapus keduanya.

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
