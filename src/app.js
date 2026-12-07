require('dotenv').config();
const express = require('express');
const os = require('os');
const matkul = require('./data/matakuliah.json');
const topik = require('../data/topik.json');

const app = express();
app.use(express.static(__dirname + '/../public'));

const PORT = process.env.LMS_PORT || 4000;
const HOST = process.env.LMS_HOST || '0.0.0.0';
const NC = (process.env.NEXTCLOUD_URL || '').replace(/\/$/, '');
const MATERI = process.env.SHARE_MATERI || `${NC}/index.php/apps/files/?dir=/${process.env.FOLDER_MATERI}`;
const TUGAS = process.env.SHARE_TUGAS || `${NC}/index.php/apps/files/?dir=/${process.env.FOLDER_TUGAS}`;

function halaman(crumb, isi) {
  return `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>e-Learning Kampus</title><link rel="stylesheet" href="/style.css"></head><body>
  <div class="top"><div class="logo">e-Learning<span>Fakultas Sains &amp; Teknologi</span></div>
  <div class="who">mahasiswa_01 &middot; replika <b>${os.hostname()}</b></div></div>
  <div class="crumb">${crumb}</div>
  <div class="wrap"><div>${isi}</div><div class="side">
    <div class="blk"><h4>Penyimpanan Kuliah</h4><a href="${MATERI}" target="_blank">Materi Kuliah</a><a href="${TUGAS}" target="_blank">Pengumpulan Tugas</a></div>
    <div class="blk"><h4>Jadwal</h4>UTS: pertemuan 8<br>UAS: pertemuan 14</div></div></div></body></html>`;
}

app.get('/', (req, res) => {
  const daftar = matkul.map(m => `<a class="course" href="/mk/${m.kode}"><span class="k">${m.kode}</span>
    <span><b>${m.nama}</b><small>Kelas ${m.kelas} &middot; Dosen ${m.dosen} &middot; ${m.pertemuan} pertemuan</small></span></a>`).join('');
  res.send(halaman('Beranda', `<h1>Mata kuliah saya</h1>${daftar}`));
});

app.get('/mk/:kode', (req, res) => {
  const m = matkul.find(x => x.kode === req.params.kode);
  if (!m) return res.status(404).send(halaman('<a href="/">Beranda</a>', '<div class="err">Mata kuliah tidak ditemukan.</div>'));
  const minggu = topik.slice(0, m.pertemuan).map((t, i) => `<div class="week"><span class="n">Pertemuan ${i + 1}</span>
    <span class="t">${t}</span><a href="${MATERI}" target="_blank">Modul</a></div>`).join('');
  res.send(halaman(`<a href="/">Beranda</a> / ${m.nama}`, `<h1>${m.nama}</h1>${minggu}
    <a class="btn" href="${TUGAS}" target="_blank">Kumpulkan tugas</a>`));
});

app.get('/health', (req, res) => res.json({ status: 'ok', replika: os.hostname() }));
app.listen(PORT, HOST, () => console.log(`LMS berjalan di http://${HOST}:${PORT}`));
