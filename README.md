# e-Learning Kampus (LMS)

Learning Management System sederhana (Node.js + Express). Materi kuliah dan pengumpulan tugas
disimpan di **Nextcloud**. Bilah atas menampilkan nama replika yang melayani permintaan.

## Login
Akun awal: **admin / admin123** (bisa membuka Panel Admin) dan **user / user123**.
Data pengguna dan log aktivitas disimpan di `DATA_DIR/db.json`. Panel Admin menampilkan aktivitas secara langsung (real-time).

## Kebutuhan
- Node.js 20 atau lebih baru
- Nextcloud dengan folder **Materi_Kuliah** dan **Pengumpulan_Tugas**

## Menjalankan tanpa Docker
```
npm install
npm start
```
LMS berjalan di port **4000**. Endpoint uji beban: `/` dan `/health`.

## Tugas
Repository ini **belum memiliki Dockerfile** dan **konfigurasinya belum benar**.
