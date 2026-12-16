# Laporan Praktik Keamanan — Pertemuan 12

Nama: Desi Kurniasih
NIM: 12523017
Repository GitHub:

## 1. Dependency audit
Perintah yang dijalankan: bun add -d bun-types, bun install, bun audit, bun audit fix --dry-run
Hasil asli (temuan / tidak ada temuan / gagal mengakses registry): 
Setelah menambahkan package bun-types sebagai development dependency menggunakan perintah bun add -d bun-types, proses instalasi berhasil dijalankan. Hasil bun install menunjukkan Checked 3 installs across 4 packages (no changes). Lalu menjalankan perintah bun pm ls menampilkan dependency bun-types@1.4.5. Hasil dari pemeriksaan menggunakan bun audit menunjukkan:No vulnerabilities found (checked 3 packages)
Berarti tidak ditemukan kerentanan keamanan pada 3 package yang diperiksa oleh Bun Audit.
Analisis: Berdasarkan hasil audit, dependency yang diperiksa tidak menunjukkan kerentanan yang terdeteksi oleh scanner. Pemeriksaan ini menjadi bagian dari upaya mengidentifikasi risiko keamanan yang berasal dari dependency proyek.
Tindakan: Package bun-types ditambahkan sebagai development dependency agar kebutuhan konfigurasi tipe Bun dapat dipenuhi. Setelah instalasi berhasil, audit dijalankan kembali dan tidak ditemukan kerentanan. Tidak diperlukan pembaruan dependency berdasarkan hasil audit tersebut.
Bukti pemeriksaan ulang: Hasil bun audit menunjukkan No vulnerabilities found (checked 3 packages). Dengan demikian, proses audit dependency berhasil dilakukan dan tidak menghasilkan temuan kerentanan.

## 2. Konfigurasi rahasia
Temuan:
Berdasarkan pemeriksaan terhadap file .env.example, .gitignore, compose.yaml, dan config/demo-credentials.txt, ditemukan beberapa hal terkait pengelolaan konfigurasi dan informasi rahasia pada proyek.

File .env.example berisi konfigurasi database seperti MYSQL_DATABASE, MYSQL_USER, MYSQL_PASSWORD, dan MYSQL_ROOT_PASSWORD dengan nilai contoh atau dummy. File ini digunakan sebagai panduan konfigurasi lokal.

File .gitignore telah memiliki aturan untuk mengabaikan file .env dan file dengan pola .env.*, serta memberikan pengecualian untuk .env.example.

File compose.yaml tidak menuliskan password database secara langsung, tetapi menggunakan variabel lingkungan seperti ${MYSQL_PASSWORD} dan ${MYSQL_ROOT_PASSWORD}.

File config/demo-credentials.txt berisi contoh API token dan password dummy. File tersebut juga menjelaskan bahwa credential hanya digunakan untuk latihan audit dan tidak digunakan oleh aplikasi maupun database.
Bukti:
Hasil pemeriksaan isi file menunjukkan bahwa .env.example menggunakan nilai contoh, sedangkan config/demo-credentials.txt menggunakan nilai seperti DEMO_ONLY_NOT_A_REAL_TOKEN_123 dan DEMO_ONLY_DO_NOT_USE.

Pada file compose.yaml, konfigurasi password menggunakan variabel lingkungan, bukan nilai password yang ditulis secara langsung.

Hasil pemeriksaan melalui PowerShell:

Test-Path .env menghasilkan False, yang menunjukkan bahwa file .env belum tersedia di folder proyek.

git check-ignore -v .env menghasilkan .gitignore:1:.env .env, yang menunjukkan bahwa file .env sesuai dengan aturan pengabaian Git.

git status tidak menampilkan file .env sebagai perubahan maupun file baru.
Perbaikan:
Verifikasi Git:

## 3. Validasi dan tampilan web
Hasil `bun test` sebelum:
Masalah yang ditemukan:
Perubahan yang dibuat:
Hasil `bun test` setelah:
Penjelasan keamanan query database:

## 4. GitHub Actions
URL workflow run:
Status dan langkah yang diperiksa:
Bukti perbaikan jika pernah gagal:

## 5. Penggunaan bantuan AI (jika ada)
Alat:
Pertanyaan/perintah yang diberikan:
Bagian yang digunakan:
Cara saya memverifikasi:

## Kesimpulan
Apa batasan audit dependency dan pengujian otomatis?
