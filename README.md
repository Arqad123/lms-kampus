# e-Learning Kampus (LMS)

Learning Management System sederhana (Node.js + Express). Materi kuliah dan pengumpulan tugas
disimpan di **Nextcloud**. Bilah atas menampilkan nama replika yang melayani permintaan.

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
