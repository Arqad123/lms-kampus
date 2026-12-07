require('dotenv').config();
const express = require('express');
const os = require('os');
const matkul = require('./data/matakuliah.json');
const topik = require('../data/topik.json');

const app = express();
require('../lib/auth')(app, { brand: 'e-Learning Kampus', warna: '#1d4ed8', slogan: 'Materi kuliah dan pengumpulan tugas Fakultas Sains &amp; Teknologi.', aksi: {}, hero: "<section class=\"hero\"><div class=\"hin\"><div><h2>Semester Ganjil 2026/2027</h2><p>Materi kuliah dan pengumpulan tugas Fakultas Sains &amp; Teknologi.</p><div class=\"chips\"><span>UAS mulai 15 Des</span><span>12 mata kuliah</span><span>Dosen online</span></div></div><svg viewBox=\"0 0 150 150\"><polygon points=\"75,25 145,60 75,95 5,60\"/><path d=\"M35 75v30c20 18 60 18 80 0V75l-40 20z\"/><rect x=\"132\" y=\"60\" width=\"6\" height=\"45\"/></svg></div></section>", heroBefore: "<div class=\"crumb\">", css: ":root{--a:#1d4ed8}\nbody{background-color:inherit;background-image:radial-gradient(color-mix(in srgb,var(--a) 14%,transparent) 1px,transparent 1.4px);background-size:20px 20px}\n.hero{position:relative;overflow:hidden;color:#fff;background:linear-gradient(120deg,var(--a) 0%,color-mix(in srgb,var(--a) 55%,#000) 100%);padding:30px 24px}\n.hero::before{content:\"\";position:absolute;inset:0;background:repeating-linear-gradient(135deg,rgba(255,255,255,.06) 0 2px,transparent 2px 16px);pointer-events:none}\n.hero::after{content:\"\";position:absolute;right:-80px;top:-120px;width:420px;height:420px;border-radius:50%;background:rgba(255,255,255,.08)}\n.hero .hin{position:relative;z-index:1;max-width:1100px;margin:auto;display:flex;justify-content:space-between;align-items:center;gap:24px}\n.hero h2{margin:0 0 6px;font-size:28px;letter-spacing:-.3px}.hero p{margin:0;opacity:.92;max-width:600px}\n.hero .chips span{display:inline-block;margin:14px 8px 0 0;padding:4px 12px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.3);border-radius:999px;font-size:12px}\n.hero svg{width:140px;height:140px;flex:none;fill:#fff;opacity:.92;filter:drop-shadow(0 6px 14px rgba(0,0,0,.25))}\n.hero.barca{background:repeating-linear-gradient(90deg,#a50044 0 70px,#004d98 70px 140px)}\n.hero.barca::before{background:linear-gradient(90deg,rgba(10,20,50,.82) 0%,rgba(10,20,50,.55) 55%,rgba(10,20,50,.15) 100%)}\n.hero.barca h2{color:#edbb00}\nfieldset,table,.box,.item,.receipt,.course,.blk,aside .bx,.note,.msg,.week{border-radius:8px;box-shadow:0 1px 2px rgba(0,0,0,.05),0 8px 22px rgba(0,0,0,.06)}\ntable{overflow:hidden}.week{border-radius:0}\n.item{border-top:3px solid var(--a)}.course .k{border-radius:8px}\n@media(max-width:800px){.hero svg{display:none}}\n\nh1{font-size:22px;font-weight:700;letter-spacing:-.2px}\nfieldset,.box,aside .bx,.side .blk,.blk{background:#fff;border:0!important;border-radius:12px;box-shadow:0 1px 2px rgba(0,0,0,.05),0 10px 26px rgba(0,0,0,.07)}\nfieldset{padding:20px 20px 22px}\nlegend{background:var(--a);color:#fff;padding:4px 14px;border-radius:99px;font-size:12px;letter-spacing:.3px}\ninput,select{border:1px solid #d6dae1!important;border-radius:8px!important;padding:9px 10px!important;background:#fbfcfd;transition:box-shadow .15s,border-color .15s}\ninput:focus,select:focus{outline:none;border-color:var(--a)!important;box-shadow:0 0 0 3px color-mix(in srgb,var(--a) 18%,transparent);background:#fff}\nbutton{border-radius:8px!important;box-shadow:0 4px 12px color-mix(in srgb,var(--a) 28%,transparent);transition:transform .1s,filter .1s}\nbutton:hover{transform:translateY(-1px);filter:brightness(1.07)}\n.qty button{box-shadow:none;border-radius:6px!important}\ntable{background:#fff;border:0!important;border-radius:12px;overflow:hidden;box-shadow:0 1px 2px rgba(0,0,0,.05),0 10px 26px rgba(0,0,0,.07)}\nth{background:color-mix(in srgb,var(--a) 9%,#fff)!important;color:color-mix(in srgb,var(--a) 70%,#000)!important;text-transform:uppercase;letter-spacing:.5px;font-size:11px!important}\ntr:nth-child(even) td{background:#fafbfc}tr:hover td{background:color-mix(in srgb,var(--a) 6%,#fff)}\naside .bx h3,.box h3{background:linear-gradient(90deg,var(--a),color-mix(in srgb,var(--a) 62%,#000))!important;color:#fff!important;border:0!important;border-radius:12px 12px 0 0}\n.side h4,.blk h4{color:var(--a)!important;letter-spacing:.6px}\n.item{border-radius:12px!important;transition:transform .15s,box-shadow .15s}.item:hover{transform:translateY(-3px);box-shadow:0 14px 28px rgba(0,0,0,.1)}\n.item .hg{font-size:16px}\n.receipt{position:relative;border-radius:6px 6px 0 0!important;background:#fffef8!important}\n.receipt::after{content:\"\";position:absolute;left:0;right:0;bottom:-10px;height:10px;background:radial-gradient(circle at 6px 0,transparent 6px,#fffef8 6.5px) repeat-x;background-size:12px 10px}\n.course{border:0!important;border-radius:12px;box-shadow:0 1px 2px rgba(0,0,0,.05),0 10px 26px rgba(0,0,0,.07);transition:transform .15s}.course:hover{transform:translateY(-3px)}\n.course .k{background:linear-gradient(135deg,var(--a),color-mix(in srgb,var(--a) 55%,#000))!important;border-radius:12px!important;box-shadow:0 6px 14px color-mix(in srgb,var(--a) 35%,transparent)}\n.week{background:#fff;border:0!important;border-bottom:1px solid #eef0f3!important}.week:first-of-type{border-radius:12px 12px 0 0}\n.note,.msg{border-radius:10px}\nnav.side{border-radius:0 0 12px 0}nav.side a.on{background:color-mix(in srgb,var(--a) 10%,#fff)!important;border-left:3px solid var(--a);font-weight:600}\n.tag,.pill{border-radius:99px!important;background:color-mix(in srgb,var(--a) 10%,#fff)!important;border:0!important;color:color-mix(in srgb,var(--a) 75%,#000)!important;padding:2px 10px!important}\n.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:0 0 18px}\n.stats div{background:#fff;border-radius:12px;padding:14px 16px;box-shadow:0 1px 2px rgba(0,0,0,.05),0 10px 26px rgba(0,0,0,.07);border-left:4px solid var(--a)}\n.stats b{display:block;font-size:24px;color:var(--a)}.stats span{font-size:12px;color:#6b7280}\n" });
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
