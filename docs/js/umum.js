// Fungsi bersama semua halaman
const HALAMAN = [['index.html','Ringkasan'],['udara.html','Kualitas Udara'],['cuaca.html','Cuaca'],['titik-panas.html','Titik Panas'],['tentang.html','Tentang Data']];

const NAMA = {
  pm2_5_mean:['PM2.5 rerata','\u00b5g/m\u00b3'], pm2_5_max:['PM2.5 tertinggi per jam','\u00b5g/m\u00b3'], pm10_mean:['PM10 rerata','\u00b5g/m\u00b3'], pm10_max:['PM10 tertinggi per jam','\u00b5g/m\u00b3'],
  carbon_monoxide_mean:['CO rerata','\u00b5g/m\u00b3'], carbon_monoxide_max:['CO tertinggi','\u00b5g/m\u00b3'], carbon_monoxide_8jam_max:['CO rerata 8 jam tertinggi','\u00b5g/m\u00b3'],
  nitrogen_dioxide_mean:['NO\u2082 rerata','\u00b5g/m\u00b3'], nitrogen_dioxide_max:['NO\u2082 tertinggi','\u00b5g/m\u00b3'], sulphur_dioxide_mean:['SO\u2082 rerata','\u00b5g/m\u00b3'], sulphur_dioxide_max:['SO\u2082 tertinggi','\u00b5g/m\u00b3'],
  ozone_mean:['Ozon rerata','\u00b5g/m\u00b3'], ozone_max:['Ozon tertinggi','\u00b5g/m\u00b3'], ozone_8jam_max:['Ozon rerata 8 jam tertinggi','\u00b5g/m\u00b3'],
  dust_mean:['Debu rerata','\u00b5g/m\u00b3'], dust_max:['Debu tertinggi','\u00b5g/m\u00b3'], uv_index_mean:['Indeks UV rerata',''], uv_index_max:['Indeks UV tertinggi',''],
  us_aqi_mean:['US AQI bawaan data, rerata',''], us_aqi_max:['US AQI bawaan data, tertinggi',''], aqi:['AQI (dihitung)',''],
  jam_data_udara:['Jam data udara tersedia','jam'], exceeds_who_pm25:['PM2.5 melebihi pedoman WHO','1 = ya'],
  temperature_2m_mean:['Suhu rerata','\u00b0C'], temperature_2m_max:['Suhu maksimum','\u00b0C'], temperature_2m_min:['Suhu minimum','\u00b0C'],
  precipitation_sum:['Curah hujan','mm'], precipitation_hours:['Lama hujan','jam'], wind_speed_10m_max:['Kecepatan angin maksimum','km/jam'],
  wind_gusts_10m_max:['Hembusan angin maksimum','km/jam'], shortwave_radiation_sum:['Radiasi matahari','MJ/m\u00b2'], et0_fao_evapotranspiration:['Evapotranspirasi','mm'],
  weather_code:['Kode cuaca (WMO)',''], peluang_hujan:['Peluang hujan','%'], jumlah_titik_panas:['Titik panas (rerata satelit)','deteksi'],
  peluang_titik_panas:['Peluang ada titik panas','%'], frp_total:['Kekuatan api total','MW'], frp_rata:['Kekuatan api rata-rata','MW'],
  bright_ti4_rata:['Suhu kecerahan I-4','K'], bright_ti5_rata:['Suhu kecerahan I-5','K'], persen_daynight_N:['Deteksi malam','%'], hari_hujan:['Hari hujan','hari'], hari_aqi_di_atas_100:['Hari dengan AQI di atas 100','hari']
};
function label(k){
  if (NAMA[k]) return NAMA[k][1] ? `${NAMA[k][0]} (${NAMA[k][1]})` : NAMA[k][0];
  return k.replace(/_/g,' ').replace('suomi npp','S-NPP').replace('noaa 20','NOAA-20').replace('frp','FRP').replace('persen','%');
}

const KATEGORI = [
  [50,'Baik','#00E400','#000','Udara baik. Aktivitas di luar ruangan aman.'],
  [100,'Sedang','#FFFF00','#000','Umumnya aman. Orang yang sangat peka sebaiknya mengurangi aktivitas berat di luar bila muncul keluhan.'],
  [150,'Tidak sehat bagi kelompok sensitif','#FF7E00','#000','Anak-anak, lansia, serta penderita penyakit paru atau jantung sebaiknya mengurangi aktivitas berat di luar.'],
  [200,'Tidak sehat','#FF0000','#000','Semua orang sebaiknya mengurangi aktivitas berat di luar. Kelompok sensitif sebaiknya menghindarinya.'],
  [300,'Sangat tidak sehat','#8F3F97','#fff','Hindari aktivitas berat di luar. Kelompok sensitif sebaiknya tetap di dalam ruangan.'],
  [1e9,'Berbahaya','#7E0023','#fff','Semua orang sebaiknya tetap di dalam ruangan dan mengurangi aktivitas fisik.']
];
const kategori = a => KATEGORI.find(k => a <= k[0]);
const lencana = a => a == null ? '' : `<span class="lencana" style="background:${kategori(a)[2]};color:${kategori(a)[3]}">${kategori(a)[1]}</span>`;

const KOORDINAT = {
 'Aceh':[5.55,95.32],'Sumatera Utara':[3.59,98.67],'Sumatera Barat':[-0.95,100.35],'Riau':[0.51,101.45],'Kepulauan Riau':[1.05,104.03],'Jambi':[-1.61,103.61],
 'Sumatera Selatan, Bengkulu, dan Bangka Belitung':[-2.99,104.76],'Lampung':[-5.43,105.26],'Banten':[-6.12,106.15],'DKI Jakarta':[-6.2,106.85],
 'Jawa Barat':[-6.91,107.61],'Jawa Tengah':[-6.99,110.42],'DI Yogyakarta':[-7.8,110.36],'Jawa Timur':[-7.62,112.69],'Bali':[-8.65,115.22],
 'Nusa Tenggara Barat':[-8.58,116.12],'Nusa Tenggara Timur':[-10.18,123.6],'Kalimantan Barat':[-0.03,109.34],'Kalimantan Tengah':[-2.21,113.92],
 'Kalimantan Selatan':[-3.32,114.59],'Kalimantan Timur dan Kalimantan Utara':[-0.88,117.0],'Sulawesi Utara dan Gorontalo':[1.47,124.84],
 'Sulawesi Tengah':[-0.9,119.87],'Sulawesi Selatan dan Sulawesi Barat':[-5.15,119.43],'Sulawesi Tenggara':[-3.99,122.51],'Maluku':[-3.7,128.18],
 'Maluku Utara':[0.79,127.38],'Papua Barat dan Papua Barat Daya':[-0.86,134.06],'Papua':[-2.53,140.72]
};

const simpanan = {};
function ambil(nama, boleh){   // boleh = kembalikan null bila file tidak ada
  return simpanan[nama] ??= fetch('data/' + nama).then(r => { if (r.ok) return r.json(); if (boleh && r.status === 404) return null; throw new Error(nama); });
}
function hariIni(){ const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0,10); }
const tambahHari = (t,n) => { const d = new Date(t + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0,10); };
const selisih = (a,b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
const tgl = t => new Date(t + 'T00:00:00Z').toLocaleDateString('id-ID', {day:'numeric', month:'long', year:'numeric', timeZone:'UTC'});
const fmt = (v,d=1) => v == null || Number.isNaN(v) ? '\u2013' : v.toLocaleString('id-ID', {maximumFractionDigits:d});
const urutHari = t => Math.round((Date.parse(t) - Date.parse(t.slice(0,4) + '-01-01')) / 864e5);   // 0..365
const HORIZON = 7;
const jumlahkan = a => a.reduce((s,x) => s + x, 0);
const rerata = a => a.length ? jumlahkan(a) / a.length : null;
const TOTAL = k => /^(jumlah_|frp_total|hari_|exceeds)/.test(k) || k === 'precipitation_sum' || k === 'precipitation_hours';
let TAHUN_DATA = 9999;   // tahun data terakhir; file tahun sesudahnya tidak ada
const tahunAntara = (a,b) => Array.from({length: Math.max(0, Math.min(+b.slice(0,4), TAHUN_DATA) - +a.slice(0,4) + 1)}, (_,i) => +a.slice(0,4) + i);

// ---------- rentang tanggal (berlaku di semua halaman) ----------
let TERKINI, BATAS, AWAL, rentang;
function bacaRentang(){
  let r; try{ r = JSON.parse(sessionStorage.getItem('rentang')); }catch(e){}
  const sah = r && r.dari <= r.sampai && r.dari >= AWAL && r.sampai <= BATAS;
  rentang = sah ? {dari:r.dari, sampai:r.sampai, bawaan:false} : {dari:TERKINI, sampai:TERKINI, bawaan:true};
}
function setRentang(dari, sampai){
  if (dari == null){ try{ sessionStorage.removeItem('rentang'); }catch(e){} rentang = {dari:TERKINI, sampai:TERKINI, bawaan:true}; }
  else {
    const jepit = t => t < AWAL ? AWAL : t > BATAS ? BATAS : t;
    let a = jepit(dari), b = jepit(sampai); if (a > b) [a,b] = [b,a];
    rentang = {dari:a, sampai:b, bawaan:false};
    try{ sessionStorage.setItem('rentang', JSON.stringify(rentang)); }catch(e){}
  }
  document.getElementById('dari').value = rentang.dari;
  document.getElementById('sampai').value = rentang.sampai;
}
const satuHari = () => rentang.dari === rentang.sampai;
const namaRentang = () => satuHari() ? tgl(rentang.dari) : `${tgl(rentang.dari)} sampai ${tgl(rentang.sampai)}`;

// ---------- data per wilayah: aktual bila ada, selain itu ramalan 7 hari ----------
async function dataWilayah(w, r, dari, sampai){
  const [normal, ...tahun] = await Promise.all([ambil(`harian/${w.slug}/normal.json`),
    ...tahunAntara(dari, sampai).map(t => ambil(`harian/${w.slug}/${t}.json`, true))]);
  const baris = new Map();
  for (const d of tahun) if (d) d.tanggal.forEach((t,i) => baris.set(t, [d,i]));
  const ramal = {};
  const isi = (k, sumber, ubah=v=>v) => { if (!sumber) return; const m = ramal[k] = new Map();
    sumber.tanggal.forEach((t,i) => { if (t > sumber.sampai && t <= BATAS && sumber.harian[i] != null) m.set(t, ubah(sumber.harian[i])); }); };
  for (const [k,v] of Object.entries(r)) if (k !== 'aqi') isi(k, {...v, sampai:v.data_sampai});
  isi('hari_hujan', r.peluang_hujan && {...r.peluang_hujan, sampai:r.peluang_hujan.data_sampai});
  isi('aqi', r.aqi && r.pm2_5_mean && {...r.aqi, sampai:r.pm2_5_mean.data_sampai});
  const polutan = new Map((r.aqi?.tanggal || []).map((t,i) => [t, r.aqi.polutan_utama[i]]));

  const hari = [];
  for (let t = dari; t <= sampai; t = tambahHari(t,1)) hari.push(t);
  const nilai = (k,t) => {
    const b = baris.get(t), v = b?.[0].kolom[k]?.[b[1]];
    if (v != null) return {t, v, ramal:false};
    const p = ramal[k]?.get(t);
    return p == null ? null : {t, v:p, ramal:true};
  };
  return {
    hari, nilai,
    normal: (k,t) => normal[k]?.[urutHari(t)] ?? null,
    polutan: t => { const b = baris.get(t); return b?.[0].polutan_utama[b[1]] ?? polutan.get(t) ?? null; },
    deret: k => hari.map(t => nilai(k,t)).filter(Boolean),
    kolom: () => [...new Set([...tahun.flatMap(d => d ? Object.keys(d.kolom) : []), ...Object.keys(ramal)])]
  };
}

// Ringkasan satu variabel pada deretan tanggal
function rangkum(D, k, dari=rentang.dari, sampai=rentang.sampai){
  const d = D.deret(k).filter(x => x.t >= dari && x.t <= sampai);
  if (!d.length) return null;
  const v = d.map(x => x.v), total = TOTAL(k);
  const nn = d.map(x => D.normal(k, x.t));
  const nilai = total ? jumlahkan(v) : rerata(v);
  const normal = nn.every(x => x != null) ? (total ? jumlahkan(nn) : rerata(nn)) : null;
  let status = '';
  if (normal != null) status = nilai > normal*1.2 && nilai-normal > .1 ? 'di atas normal' : nilai < normal*.8 && normal-nilai > .1 ? 'di bawah normal' : 'sekitar normal';
  return {nilai, normal, status, total, hari:d.length, ramal:d.filter(x => x.ramal).length,
    terendah: v.reduce((a,b) => Math.min(a,b)), tertinggi: v.reduce((a,b) => Math.max(a,b)), v};
}
const ketNormal = s => !s || s.normal == null ? '' : `${s.status} (normal ${fmt(s.normal)})`;

// ---------- peringatan ----------
function peringatan(D, t){
  const hasil = [], n = k => D.nilai(k,t);
  const a = n('aqi');
  if (a && a.v > 100) hasil.push(`<b>Udara:</b> AQI ${fmt(a.v,0)} (${kategori(a.v)[1]}). ${kategori(a.v)[4]}`);
  const mm = n('precipitation_sum'), p = n('peluang_hujan');
  if (mm && mm.v >= 20 && (!mm.ramal || (p && p.v >= .8)))
    hasil.push(`<b>Hujan:</b> ${mm.ramal ? `peluang ${fmt(p.v*100,0)}%, perkiraan` : 'tercatat'} ${fmt(mm.v)} mm. Waspadai genangan.`);
  const j = n('jumlah_titik_panas'), q = n('peluang_titik_panas'), nj = D.normal('jumlah_titik_panas', t);
  if (j && nj != null && j.v > nj && j.v >= 1 && (!j.ramal || (q && q.v >= .5)))
    hasil.push(`<b>Titik panas:</b> ${j.ramal ? `peluang ${fmt(q.v*100,0)}%, perkiraan` : 'tercatat'} ${fmt(j.v,0)} deteksi, di atas normal (${fmt(nj)}). Jangan membakar lahan.`);
  return hasil;
}

// ---------- kerangka halaman ----------
const warna = n => getComputedStyle(document.body).getPropertyValue('--' + n).trim();
const gelap = () => true;
// percikan bara yang naik (dipakai di ilustrasi api)
const bara = (n, x, lebar, dasar, naik=60) => Array.from({length:n}, (_,i) =>
  `<circle class="an-bara" cx="${x + (i*47 % lebar) - lebar/2}" cy="${dasar - (i*29 % 24)}" r="${(.9 + (i*7 % 4)*.35).toFixed(2)}" fill="${['#ffd04a','#ff8a2a','#fff0b0'][i%3]}" style="--dx:${(i*31 % 30) - 15}px;--naik:-${naik}px;animation-duration:${(1.2 + (i*13 % 10)/10).toFixed(1)}s;animation-delay:-${(i*.37 % 2).toFixed(2)}s"/>`).join('');
// hembusan angin di kanvas: garis yang meluncur dan menggulung di ujungnya
function hembusan(g, w, h, t, warnaGaris='#e8fbff', pekat=.45){
  g.save(); g.strokeStyle = warnaGaris; g.lineCap = 'round'; g.lineWidth = 2.5;
  [[.16,.20,0],[.42,.14,.37],[.68,.17,.71],[.86,.12,.18]].forEach(([y,laju,awal]) => {
    const p = (awal + t*laju) % 1, x = p*(w + 180) - 130, yy = y*h + Math.sin(t + awal*9)*6;
    g.globalAlpha = Math.sin(p*Math.PI)*pekat; g.beginPath(); g.moveTo(x, yy);
    g.bezierCurveTo(x + 35, yy - 9, x + 65, yy + 9, x + 105, yy); g.arc(x + 105, yy - 7, 7, Math.PI/2, -Math.PI, true); g.stroke();
  });
  g.restore();
}

// ---------- ilustrasi titik panas (Ringkasan dan Titik Panas) ----------
const api = (x,y,s,jeda=0) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="nyala" style="animation-delay:-${jeda}s"><path d="M10 0C17 7 20 12 20 18a10 10 0 0 1-20 0c0-5 3-8 5-10 0 4 2 5 3 5 2-4 1-9 2-13z" fill="#ff6a1f"/><path d="M10 12c4 4 5 7 5 9a5 5 0 0 1-10 0c0-3 3-5 5-9z" fill="#ffd04a"/></g></g>`;
// satu kobaran: tiga lapis lidah api yang berkedip bergantian; dasar di (100,160)
const lidah = (d, warnaLidah, jeda) => `<path class="nyala" style="animation-delay:-${jeda}s" d="${d}" fill="${warnaLidah}"/>`;
const kobaran = () => lidah('M100 14C116 44 138 52 134 80C148 74 150 60 148 50C172 76 180 100 170 126C160 152 134 162 100 162C66 162 38 150 30 124C22 98 34 72 52 56C50 72 56 84 68 88C62 60 92 48 100 14Z','#e8481a',0)
  + lidah('M102 52C112 76 134 86 130 108C140 104 144 96 144 90C158 112 156 140 136 152C124 160 110 161 100 161C74 161 52 148 52 122C52 104 62 92 72 84C72 98 80 106 88 108C82 86 98 74 102 52Z','#ff8a22',.45)
  + lidah('M100 94C108 112 126 120 124 138C122 154 112 160 100 160C86 160 74 152 74 138C74 124 84 118 88 108C90 120 96 124 100 124C96 112 98 104 100 94Z','#ffd04a',.8);
// ilustrasi kartu utama: mengisi sisa tinggi kartu
const pinus = (x,y,k,warnaPohon,jeda) => `<g transform="translate(${x} ${y}) scale(${k})"><g class="an-goyang" style="animation-delay:-${jeda}s"><path d="M0-52l15 22h-8l13 19h-40l13-19h-8z" fill="${warnaPohon}"/></g><rect x="-3" y="-11" width="6" height="11" fill="#7a5436"/></g>`;
function panggung(nilai, tanpaKet){
  const n = Math.round(nilai);
  let isi, teks;
  if (n < 1){
    teks = 'Tidak ada deteksi';
    isi = `<circle cx="164" cy="30" r="15" fill="#ffd24a"/><g class="an-putar" stroke="#ffd24a" stroke-width="3" stroke-linecap="round"><path d="M164 6v5M164 49v5M140 30h5M183 30h5M147 13l4 4M177 43l4 4M147 47l4-4M177 17l4-4"/></g>
      <g class="an-geser" fill="#ffffff2e"><circle cx="40" cy="44" r="12"/><circle cx="56" cy="38" r="16"/><circle cx="73" cy="45" r="11"/><rect x="40" y="43" width="34" height="13" rx="6"/></g>
      <path d="M-400 146q50-16 100 0t100 0 100 0 100 0 100 0 100-8 100 4 100 0 100 0 100 0v40h-1000z" fill="#245c40"/>
      ${pinus(30,152,1.35,'#35a164',0)}${pinus(68,156,.95,'#2e8b57',.8)}${pinus(132,155,1.1,'#2e8b57',1.6)}${pinus(172,151,1.5,'#35a164',.4)}${pinus(101,158,1.7,'#46b877',1.2)}`;
  } else if (n <= 20){
    teks = `${n} api, satu untuk tiap deteksi`;
    const baris = n <= 4 ? 1 : n <= 10 ? 2 : n <= 15 ? 3 : 4, kolom = Math.ceil(n/baris), k = Math.min(3.2, 150/(baris*34), 190/(kolom*26));
    isi = `<ellipse class="an-pijar" cx="100" cy="125" rx="110" ry="62" fill="url(#pijar)"/><path d="M-400 158q100-10 200 0t200 0 200 0 200 0 200 0 200 0v30h-1200z" fill="#1c0b0a"/>` +
      Array.from({length:n}, (_,i) => { const b = Math.floor(i/kolom), diBaris = Math.min(kolom, n - b*kolom);
        return api(100 + ((i%kolom) - diBaris/2)*26*k + 3*k, 162 - (baris - b)*32*k, k, (i*.23 % 1.1).toFixed(2)); }).join('') + bara(Math.min(10 + n, 26), 100, 170, 140, 110);
  } else {
    const amat = n > 100;
    teks = `Kobaran api, ${n} deteksi`;
    isi = `<ellipse class="an-pijar" cx="100" cy="118" rx="${amat ? 128 : 104}" ry="66" fill="url(#pijar)"/><path d="M-400 158q100-10 200 0t200 0 200 0 200 0 200 0 200 0v30h-1200z" fill="#1c0b0a"/>
      <g transform="translate(100 162) scale(${amat ? 1.08 : .9}) translate(-100 -162)">${kobaran()}</g>${bara(amat ? 40 : 22, 100, amat ? 180 : 134, 112, 100)}`;
  }
  return `<div class="panggung"><svg viewBox="0 0 200 170" preserveAspectRatio="xMidYMax meet" role="img" aria-label="${teks}"><title>${teks}</title><defs><radialGradient id="pijar"><stop offset="0" stop-color="#ff7a1a" stop-opacity=".6"/><stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/></radialGradient></defs>${isi}</svg></div>${n < 1 && !tanpaKet ? '<div class="ket">Tidak ada deteksi</div>' : ''}`;
}

const warnaAqi = v => { const c = kategori(Math.round(v))[2]; return ({'#8F3F97':'#c77dd1', '#7E0023':'#e0567a'})[c] || c; };

// kategori hujan harian (mm per hari)
const kelasHujan = mm => mm == null ? null : mm < .5 ? [0,'Tidak hujan','Cocok untuk kegiatan di luar ruangan.'] : mm <= 20 ? [1,'Hujan ringan','Sediakan payung bila bepergian.']
  : mm <= 50 ? [2,'Hujan sedang','Bawa jas hujan dan hati-hati di jalan licin.'] : mm <= 100 ? [3,'Hujan lebat','Waspadai genangan, terutama di daerah rendah.']
  : mm <= 150 ? [4,'Hujan sangat lebat','Waspadai banjir dan longsor. Tunda perjalanan yang tidak mendesak.'] : [5,'Hujan ekstrem','Waspadai banjir besar dan longsor. Ikuti arahan petugas.'];
// satu hitungan hari hujan untuk kartu dan grafik (di bawah 0,5 mm = tidak hujan)
const hariBasah = deret => deret.filter(x => x.v >= .5).length;
const awanSvg = (x,y,k,w) => `<g transform="translate(${x} ${y}) scale(${k})" fill="${w}"><g class="an-geser"><circle cx="14" cy="14" r="10"/><circle cx="27" cy="10" r="13"/><circle cx="40" cy="15" r="9"/><rect x="14" y="13" width="27" height="11" rx="5"/></g></g>`;
const matahariSvg = (x,y,r,w='#ffd24a') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${w}"/><g class="an-putar" stroke="${w}" stroke-width="${r*.22}" stroke-linecap="round">${
  Array.from({length:8}, (_,i) => { const a = i*Math.PI/4, c = Math.cos(a), s = Math.sin(a); return `<path d="M${x+c*r*1.4} ${y+s*r*1.4}L${x+c*r*1.85} ${y+s*r*1.85}"/>`; }).join('')}</g>`;

// ---------- ilustrasi hujan: awan, rintik, dan (opsional) penakar hujan ----------
function adeganHujan(mm, penakar){
  const k = kelasHujan(mm), h = k?.[0] ?? 0;
  const langit = ['#3f7fc4','#4a6b94','#3d5476','#2e3f5e','#263350','#1f2942'][h];
  const n = h ? Math.max(5, Math.min(36, Math.round(4 + Math.sqrt(mm)*3))) : 0;
  const lebar = penakar ? 78 : 104;
  // tetes jatuh searah kemiringannya (3 ke bawah, 1 ke kiri) dengan kecepatan yang tidak seragam
  const rintik = Array.from({length:n}, (_,i) => { const x = 24 + (i*37 % (lebar - 4)), y = 32 + (i*13 % 14);
    return `<path class="an-hujan" style="--dx:-14px;--dy:42px;animation-duration:${(1.05 - h*.1 + (i%5)*.07).toFixed(2)}s;animation-delay:-${(i*.173 % 1.1).toFixed(2)}s" d="M${x} ${y}l-${h > 2 ? 3 : 2} ${h > 2 ? 9 : 6}" stroke="#a9dcff" stroke-width="${1.3 + (i%3)*.3}" stroke-linecap="round"/>`; }).join('')
    + (h ? [16,38,60,82].slice(0, penakar ? 3 : 4).map((x,i) => `<ellipse class="an-cipratan" style="animation-delay:-${i*.29}s" cx="${x}" cy="${83 + i%2*3}" rx="5" ry="1.6" fill="none" stroke="#a9dcff" stroke-width="1"/>`).join('') : '');
  let alat = '';
  if (penakar){
    const skala = mm > 100 ? Math.ceil(mm/50)*50 : 100, t = mm > 0 ? Math.max(mm/skala*56, 2) : 0;
    alat = `<rect x="94" y="20" width="18" height="60" rx="4" fill="#ffffff1f" stroke="#dcecff" stroke-width="1.5"/>
      <rect class="an-pijar" x="96" y="${78-t}" width="14" height="${t}" rx="2" fill="#4fb0ff"/>
      <path d="M94 36.5h5M94 50h8M94 64h5" stroke="#dcecff" stroke-width="1"/>`;
  }
  const teks = k ? `${k[1]}, ${fmt(mm)} mm` : 'tidak ada data';
  return `<svg class="adegan" viewBox="0 0 120 90" role="img" aria-label="${teks}"><title>${teks}</title><rect width="120" height="90" rx="12" fill="${langit}"/>
    ${h === 0 ? matahariSvg(penakar ? 46 : 60, 36, 13) : awanSvg(penakar ? 8 : 20, 6, penakar ? 1.4 : 1.5, h > 2 ? '#8894ad' : '#cfe0f7') + awanSvg(penakar ? 44 : 56, 10, 1, h > 2 ? '#6f7c99' : '#aecbef')}
    <path d="M0 82h120v8H0z" fill="#12233f"/>${rintik}${alat}</svg>`;
}

// ---------- ilustrasi udara: kota, kabut, dan orang (bermasker bila AQI di atas 100) ----------
function adeganUdara(v){
  const i = v == null ? 0 : KATEGORI.indexOf(kategori(Math.round(v))), w = v == null ? '#999' : warnaAqi(v);
  const langit = ['#4d9fe0','#5b93bd','#7d8894','#80737a','#6e5d77','#57434f'][i];
  const gedung = [[6,44,16],[25,34,14],[42,50,18],[86,40,15],[104,52,12]].map(([x,y,l]) => `<rect x="${x}" y="${y}" width="${l}" height="${82-y}" fill="#1d3b47"/><path d="M${x+4} ${y+6}h3M${x+l-7} ${y+6}h3M${x+4} ${y+14}h3M${x+l-7} ${y+14}h3" stroke="#ffe08a" stroke-width="3"/>`).join('');
  const kabut = i === 0 ? '' : `<g class="an-geser" fill="${w}" opacity="${Math.min(.22 + i*.09, .65)}"><rect x="4" y="36" width="80" height="7" rx="3.5"/><rect x="34" y="50" width="82" height="7" rx="3.5"/><rect x="2" y="64" width="70" height="7" rx="3.5"/></g>`;
  const debu = Array.from({length:i*9}, (_,n) => `<circle class="an-apung" style="animation-delay:-${(n*.31%2.4).toFixed(2)}s;animation-duration:${1.4 + n%3*.5}s" cx="${(n*37)%114+3}" cy="${(n*23)%60+10}" r="1.4" fill="${w}"/>`).join('');
  const orang = `<circle cx="68" cy="58" r="9" fill="#f1c7a3"/><path d="M55 90c0-30 26-30 26 0z" fill="#2aa697"/><circle cx="65" cy="56" r="1.2" fill="#333"/><circle cx="71" cy="56" r="1.2" fill="#333"/>${
    i >= 2 ? '<path d="M61 61q7-3 14 0v4q-7 6-14 0z" fill="#fff"/><path d="M61 62l-3-4M75 62l3-4" stroke="#fff"/>' : `<path d="M64 62q4 ${i ? 1 : 4} 8 0" stroke="#333" fill="none" stroke-width="1.3"/>`}`;
  const teks = v == null ? 'tidak ada data' : 'Udara ' + kategori(Math.round(v))[1].toLowerCase();
  return `<svg class="adegan" viewBox="0 0 120 90" role="img" aria-label="${teks}"><title>${teks}</title><rect width="120" height="90" rx="12" fill="${langit}"/>
    ${i === 0 ? '<circle cx="98" cy="20" r="10" fill="#ffd24a"/>' : ''}${gedung}<path d="M0 82h120v8H0z" fill="#12303a"/>${kabut}${debu}${orang}<g class="an-angin" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".75"><path d="M4 24c14-6 24 5 40 0 8-3 6-11 0-9"/><path d="M62 14c12-5 22 4 36 0 9-3 7-10 1-8"/><path d="M10 46c10-4 20 4 32 0"/></g></svg>`;
}
const HIASAN = {
  'tema-ringkasan':`<circle class="an-putar" cx="300" cy="60" r="70" fill="none" stroke="#c3baff" stroke-opacity=".3" stroke-width="10" stroke-dasharray="70 40"/><circle cx="300" cy="60" r="42" fill="none" stroke="#c3baff" stroke-opacity=".22" stroke-width="3"/><path class="an-apung" d="M300 30l22 30-22 34-22-34z" fill="#c3baff" fill-opacity=".75"/>`,
  'tema-udara':`<g class="an-geser" fill="#fff" fill-opacity=".8"><ellipse cx="290" cy="42" rx="52" ry="20"/><ellipse cx="262" cy="50" rx="34" ry="15"/><ellipse cx="326" cy="52" rx="38" ry="14"/></g><g class="an-angin" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-opacity=".9"><path d="M60 82h160c22 0 24-26 6-26"/><path d="M100 100h200c26 0 28 18 8 20"/></g>`,
  'tema-cuaca':`<circle cx="322" cy="34" r="22" fill="#ffd36b" fill-opacity=".85"/><g fill="#8fb7ee"><ellipse cx="280" cy="52" rx="58" ry="22"/><ellipse cx="248" cy="60" rx="34" ry="17"/><ellipse cx="318" cy="62" rx="36" ry="15"/></g><g stroke="#5ab0ff" stroke-width="4" stroke-linecap="round">${[[252,80,0],[282,82,.5],[312,80,.25],[267,84,.75],[297,84,.1]].map(([x,y,j]) => `<path class="an-hujan" style="--dx:-12px;--dy:30px;animation-delay:-${j}s" d="M${x} ${y}l-4 10"/>`).join('')}</g>`,
  'tema-api':`<defs><radialGradient id="n"><stop offset="0" stop-color="#ffd27a"/><stop offset=".45" stop-color="#ff7a1a" stop-opacity=".8"/><stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/></radialGradient></defs><g fill="url(#n)" class="an-pijar"><circle cx="300" cy="70" r="60"/><circle cx="232" cy="92" r="30"/><circle cx="356" cy="36" r="24"/><circle cx="180" cy="48" r="12"/></g>`
};
function hero(judul){
  return `<div class="hero"><svg viewBox="0 0 400 120" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">${HIASAN[document.body.className] || ''}</svg><h1>${judul}</h1></div>`;
}

// ---------- seluruh Indonesia ----------
const NASIONAL = 'Indonesia';
// ramalan nasional = gabungan ramalan tiap wilayah: titik panas dan FRP total dijumlah, atribut api
// ditimbang ramalan jumlah titik panas, yang lain dirata-rata
const PER_DETEKSI = /^(frp_rata|bright_ti|persen_daynight)/;
function ramalanNasional(ramalan, meta){
  const semua = meta.wilayah.map(w => ramalan[w.nama]).filter(Boolean), hasil = {};
  const terbanyak = a => { const n = new Map(); a.forEach(x => n.set(x, (n.get(x) || 0) + 1)); return [...n].sort((p,q) => q[1]-p[1])[0]?.[0] ?? null; };
  for (const k of new Set(semua.flatMap(Object.keys))){
    if (k === 'peluang_titik_panas') continue;      // untuk seluruh Indonesia peluangnya tidak bermakna
    const ada = semua.map(r => r[k]).filter(Boolean), nilai = new Map(), polutan = new Map();
    for (const x of ada) x.tanggal.forEach((t,i) => {
      if (x.harian[i] == null) return;
      (nilai.get(t) ?? nilai.set(t, []).get(t)).push(x.harian[i]);
      if (x.polutan_utama) (polutan.get(t) ?? polutan.set(t, []).get(t)).push(x.polutan_utama[i]);
    });
    const tanggal = [...nilai.keys()].filter(t => nilai.get(t).length === ada.length).sort();
    let gabung = t => /^(jumlah_titik_panas|frp_total)$/.test(k) ? jumlahkan(nilai.get(t)) : rerata(nilai.get(t));
    if (PER_DETEKSI.test(k)) gabung = t => { let j = 0, n = 0;
      for (const r of semua){ const i = r[k]?.tanggal.indexOf(t), a = r.jumlah_titik_panas, b = a?.harian[a.tanggal.indexOf(t)] ?? 0;
        if (i >= 0 && r[k].harian[i] != null){ j += r[k].harian[i]*b; n += b; } }
      return n ? j/n : rerata(nilai.get(t)); };
    hasil[k] = {tanggal, harian: tanggal.map(gabung),
      data_sampai: ada.map(x => x.data_sampai).filter(Boolean).sort()[0]};
    if (k === 'aqi') hasil[k].polutan_utama = tanggal.map(t => terbanyak(polutan.get(t) ?? []));
  }
  return hasil;
}
// nilai harian tiap wilayah pada satu rentang: {nama: Map(tanggal -> nilai)}
async function harianWilayah(meta, ramalan, k, dari, sampai){
  const tahun = (await Promise.all(tahunAntara(dari,sampai).map(t => ambil(`ringkasan/${t}.json`, true)))).filter(Boolean);
  const hasil = {};
  for (const x of meta.wilayah){
    const nilai = new Map();
    for (const d of tahun){ const v = d.wilayah[x.nama]?.[k]; v && d.tanggal.forEach((t,i) => { if (v[i] != null && t >= dari && t <= sampai) nilai.set(t, v[i]); }); }
    const r = ramalan[x.nama], rr = r?.[k], batasData = k === 'aqi' ? r?.pm2_5_mean?.data_sampai : rr?.data_sampai;
    rr?.tanggal.forEach((t,i) => { if (!nilai.has(t) && t > batasData && t >= dari && t <= sampai && t <= BATAS && rr.harian[i] != null) nilai.set(t, rr.harian[i]); });
    if (nilai.size) hasil[x.nama] = nilai;
  }
  return hasil;
}
// nilai tiap wilayah pada satu rentang: {nama: {nilai, hari, rata, basah}}
async function nilaiWilayah(meta, ramalan, k, dari, sampai){
  const hasil = {};
  for (const [nama, peta] of Object.entries(await harianWilayah(meta, ramalan, k, dari, sampai))){
    const a = [...peta.values()], rata = rerata(a);
    hasil[nama] = {nilai: k === 'aqi' ? rata : jumlahkan(a), rata, hari:a.length, basah:hariBasah(a.map(v => ({v})))};
  }
  return hasil;
}
// klik wilayah di peta nasional: tampilkan angkanya dulu, dengan tombol untuk membuka wilayah itu
function popupWilayah(lapisan, nama, isi){
  const d = document.createElement('div');
  d.innerHTML = `<b>${nama}</b><br>${isi}<br><button type="button" class="buka">Lihat wilayah ini</button>`;
  if (![...document.getElementById('wilayah').options].some(o => o.value === nama)) d.querySelector('button').remove();   // wilayah tanpa data
  else d.querySelector('button').onclick = () => { const s = document.getElementById('wilayah'); s.value = nama; s.onchange(); window.scrollTo({top:0, behavior:'smooth'}); };
  lapisan.bindPopup(d, {autoPanPaddingTopLeft:[52,12], autoPanPaddingBottomRight:[12,12]});
}

// polutan utama tiap wilayah (yang paling sering muncul pada tanggal pilihan)
async function polutanWilayah(meta, ramalan, nama){
  const hasil = {};
  await Promise.all(nama.map(async n => {
    const w = meta.wilayah.find(x => x.nama === n);
    const D = await dataWilayah(w, ramalan[n] || {}, rentang.dari, rentang.sampai);
    const hitung = new Map();
    D.deret('aqi').forEach(x => { const p = D.polutan(x.t); if (p) hitung.set(p, (hitung.get(p) || 0) + 1); });
    hasil[n] = [...hitung].sort((a,b) => b[1]-a[1])[0]?.[0] ?? '–';
  }));
  return hasil;
}
// ---------- tabel tanggal tertinggi dan terendah (pilihan satu wilayah) ----------
function papanTanggal(D, k, desimal, warnaNilai){
  const deret = D.deret(k).filter(x => x.t >= rentang.dari && x.t <= rentang.sampai);
  const aqi = k === 'aqi', satuan = aqi ? 'AQI' : k === 'precipitation_sum' ? 'Hujan (mm)' : 'Deteksi';
  const bulat = x => Number(x.v.toFixed(desimal));
  const tglPendek = t => new Date(t + 'T00:00:00Z').toLocaleDateString('id-ID', {day:'numeric', month:'short', year:'numeric', timeZone:'UTC'});
  const tabel = tinggi => {
    const tiga = [...deret].sort((a,b) => (tinggi ? bulat(b)-bulat(a) : bulat(a)-bulat(b)) || b.t.localeCompare(a.t)).slice(0,3);
    return `<section><h3>${tinggi ? '3 tanggal tertinggi' : '3 tanggal terendah'}</h3>
      <div class="brs kpl"><span>Tanggal</span>${aqi ? '<span>Polutan</span>' : ''}<span>${satuan}</span></div>${tiga.map(x =>
      `<div class="brs"><div>${tglPendek(x.t)}${x.ramal ? ' <span class="tanda">ramalan</span>' : ''}</div>${aqi ? `<div>${D.polutan(x.t) ?? '–'}</div>` : ''}<div><b style="color:${warnaNilai(x.v)}">${fmt(x.v,desimal)}</b></div></div>`).join('')}</section>`;
  };
  return `<div class="papan harian${aqi ? ' tiga' : ''}">${tabel(true)}${tabel(false)}</div>`;
}

// ---------- daftar tertinggi dan terendah di halaman topik (pilihan Indonesia) ----------
// Satu tanggal: tiga wilayah. Rentang: tiga tanggal, disertai wilayah tertinggi/terendah pada tanggal itu.
async function daftarNasional(kartu, {meta, ramalan, k, D, desimal, sat, warnaNilai}){
  const bulat = v => Number(v.toFixed(desimal));
  const urutkan = (a, angka, tinggi, seri) => [...a].sort((p,q) => (tinggi ? angka(q)-angka(p) : angka(p)-angka(q)) || seri(p,q)).slice(0,3);
  // wilayah bernilai sama: titik panas terendah (sering banyak yang nol) dipilih acak, lainnya menurut abjad
  const wilayah = (isi, tinggi) => urutkan(isi.map(([nama,v]) => ({nama, v, acak:Math.random()})), x => bulat(x.v), tinggi,
    k === 'jumlah_titik_panas' && !tinggi ? (p,q) => p.acak - q.acak : (p,q) => p.nama.localeCompare(q.nama));
  const harian = await harianWilayah(meta, ramalan, k, rentang.dari, rentang.sampai);
  const aqi = k === 'aqi', satuan = aqi ? 'AQI' : k === 'precipitation_sum' ? 'Curah hujan' : 'Deteksi';
  const angka = v => `<b style="color:${warnaNilai(v)}">${fmt(v,desimal)}${sat ? `<i>${sat.trim()}</i>` : ''}</b>`;
  const tglPendek = t => new Date(t + 'T00:00:00Z').toLocaleDateString('id-ID', {day:'numeric', month:'short', year:'numeric', timeZone:'UTC'});
  let kelas, tabel;
  if (satuHari()){
    const isi = Object.entries(harian).map(([n,m]) => [n, m.get(rentang.dari)]);
    const pilihan = [true,false].map(t => wilayah(isi, t));
    const polutan = aqi ? await polutanWilayah(meta, ramalan, [...new Set(pilihan.flat().map(x => x.nama))]) : null;
    kelas = aqi ? 'wilayah tiga' : 'wilayah';
    tabel = pilihan.map((daftar,i) => ({judul: i ? '3 wilayah terendah' : '3 wilayah tertinggi',
      kepala: ['Wilayah', ...(aqi ? ['Polutan utama'] : []), satuan],
      baris: daftar.map((x,n) => [`<span class="urut">${n+1}</span><span>${x.nama}</span>`, ...(aqi ? [`<span>${polutan[x.nama]}</span>`] : []), angka(x.v)])}));
  } else {
    const deret = D.deret(k).filter(x => x.t >= rentang.dari && x.t <= rentang.sampai);
    kelas = 'tanggal';
    tabel = await Promise.all([true,false].map(async tinggi => ({judul: tinggi ? '3 tanggal tertinggi' : '3 tanggal terendah',
      kepala: ['Tanggal', tinggi ? 'Wilayah tertinggi' : 'Wilayah terendah', satuan + ' wilayah', 'Indonesia'],
      baris: await Promise.all(urutkan(deret, x => bulat(x.v), tinggi, (p,q) => q.t.localeCompare(p.t)).map(async x => {
        const ujung = wilayah(Object.entries(harian).filter(([,m]) => m.has(x.t)).map(([n,m]) => [n, m.get(x.t)]), tinggi)[0];
        let polutan = '';
        if (aqi && ujung){   // polutan utama wilayah tersebut pada tanggal itu
          const W = await dataWilayah(meta.wilayah.find(y => y.nama === ujung.nama), ramalan[ujung.nama] || {}, x.t, x.t);
          polutan = `<small>${W.polutan(x.t) ?? '–'}</small>`;
        }
        return [`<span>${tglPendek(x.t)}${x.ramal ? ' <span class="tanda">ramalan</span>' : ''}</span>`,
          ujung ? `<span>${ujung.nama}${polutan}</span>` : '<span>–</span>', ujung ? angka(ujung.v) : '<b>–</b>', angka(x.v)];
      }))})));
  }
  kartu.querySelectorAll('.peringkat,.papan').forEach(e => e.remove());
  kartu.insertAdjacentHTML('beforeend', `<div class="papan ${kelas}">${tabel.map(t => `<section><h3>${t.judul}</h3>
    <div class="brs kpl">${t.kepala.map(x => `<span>${x}</span>`).join('')}</div>${
    t.baris.map(b => `<div class="brs">${b.map(x => `<div>${x}</div>`).join('')}</div>`).join('')}</section>`).join('')}</div>`);
}

async function mulai(halaman, gambar){
  document.body.insertAdjacentHTML('afterbegin', `<header><div class="bar"><div class="judul"><i></i><span>LANGIT<small>Layar Analisis Nusantara untuk Gejala Iklim dan Titik panas</small></span></div>
    <nav>${HALAMAN.map(([u,n]) => `<a href="${u}" class="${u===halaman?'aktif':''}">${n}</a>`).join('')}</nav></div></header>`);
  const utama = document.querySelector('main');
  try{
    const [meta, ramalan] = await Promise.all([ambil('meta.json'), ambil('ramalan.json')]);
    const s = meta.data_sampai;
    TAHUN_DATA = +Object.values(s).sort().at(-1).slice(0,4);
    TERKINI = Object.values(s).sort()[0];        // tanggal terakhir yang ketiga datanya tersedia
    BATAS = tambahHari(TERKINI, HORIZON); AWAL = meta.awal;
    const banner = document.getElementById('status');
    if (banner){
      const tua = selisih(TERKINI, hariIni());
      banner.innerHTML = (tua >= 8 ? `<div class="peringatan">Data terakhir sudah berumur ${tua} hari. "Terkini" di halaman ini bukan kondisi hari ini.</div>` : '');
    }
    const filter = document.getElementById('filter');
    if (filter){
      filter.innerHTML = `<label for="wilayah">Wilayah</label><select id="wilayah"></select>
        <label for="dari">Dari</label><input type="date" id="dari" min="${AWAL}" max="${BATAS}">
        <label for="sampai">sampai</label><input type="date" id="sampai" min="${AWAL}" max="${BATAS}">
        <button data-p="terkini">Terkini</button><button data-p="7">7 hari</button><button data-p="30">30 hari</button><button data-p="365">1 tahun</button><button data-p="semua">Semua</button>`;
    }
    const pilih = document.getElementById('wilayah');
    if (pilih){
      // 'Indonesia' hanya ada bila notebook 04 sudah membuat data gabungannya
      const nama = [...(meta.nasional ? [NASIONAL] : []), ...meta.wilayah.map(w => w.nama)];
      pilih.innerHTML = nama.map(n => `<option>${n}</option>`).join('');
      let lama; try{ lama = localStorage.getItem('wilayah2'); }catch(e){}
      if (nama.includes(lama)) pilih.value = lama;
    }
    bacaRentang();
    let antre = Promise.resolve();
    const ulang = () => antre = antre.then(async () => {
      const w = !pilih ? null : pilih.value === NASIONAL ? {nama:NASIONAL, slug:'indonesia', nasional:true} : meta.wilayah.find(x => x.nama === pilih.value);
      if (w){ try{ localStorage.setItem('wilayah2', w.nama); }catch(e){} }
      document.body.classList.toggle('nasional', !!w?.nasional);
      utama.classList.add('memuat');
      await gambar({meta, ramalan, w, r: !w ? null : w.nasional ? ramalanNasional(ramalan, meta) : (ramalan[w.nama] || {})});
      utama.classList.remove('memuat');
    }).catch(galat);
    if (filter){
      setRentang(rentang.bawaan ? null : rentang.dari, rentang.sampai);
      const dari = document.getElementById('dari'), sampai = document.getElementById('sampai');
      dari.onchange = () => { if (!dari.value) return; setRentang(dari.value, sampai.value < dari.value ? dari.value : sampai.value); ulang(); };
      sampai.onchange = () => { if (!sampai.value) return; setRentang(sampai.value < dari.value ? sampai.value : dari.value, sampai.value); ulang(); };
      filter.querySelectorAll('button').forEach(b => b.onclick = () => {
        const p = b.dataset.p;
        if (p === 'terkini') setRentang(null);
        else if (p === 'semua') setRentang(AWAL, TERKINI);
        else setRentang(tambahHari(TERKINI, 1 - +p), TERKINI);
        ulang();
      });
    }
    if (pilih) pilih.onchange = ulang;
    await ulang();
  }catch(e){ galat(e); }
  function galat(e){
    console.error(e);
    utama.classList.remove('memuat');
    utama.insertAdjacentHTML('afterbegin', '<div class="peringatan">Data belum bisa dimuat. Pastikan folder <b>docs/data/</b> berisi hasil notebook 04 terbaru dan halaman dibuka lewat server web.</div>');
  }
}

const bagan = {};
function grafik(id, opsi){
  const el = document.getElementById(id);
  if (!bagan[id] || bagan[id].getDom() !== el){          // elemen bisa dibuat ulang
    bagan[id]?.dispose();
    const x = bagan[id] = echarts.init(el);
    new ResizeObserver(() => { if (!x.isDisposed()) x.resize(); }).observe(el);
  }
  bagan[id].setOption(Object.assign({color:[warna('seri1'), warna('seri2')], backgroundColor:'transparent', textStyle:{color:warna('redup'), fontFamily:'system-ui'},
    tooltip:{trigger:'axis', valueFormatter:v => fmt(v,2), backgroundColor: gelap() ? '#000000e0' : '#fff', borderColor:warna('garis'), textStyle:{color: gelap() ? '#fff' : '#222'}},
    grid:{left:8,right:16,top:36,bottom:48,containLabel:true}}, opsi), true);
  return bagan[id];
}
const zum = () => [{type:'inside'}, {type:'slider', height:16, bottom:8, borderColor:'transparent', fillerColor:warna('utama') + '33', textStyle:{color:warna('redup')}}];
const sumbuX = data => ({type:'category', data, axisLine:{lineStyle:{color:warna('garis')}}, axisLabel:{color:warna('redup')}, axisTick:{show:false}});
const sumbuY = nama => ({type:'value', name:nama, nameTextStyle:{align:'left', color:warna('redup')}, axisLabel:{color:warna('redup')}, splitLine:{lineStyle:{color:warna('kisi')}}});
const luntur = (c, a='66') => new echarts.graphic.LinearGradient(0,0,0,1,[{offset:0,color:c + a},{offset:1,color:c + '00'}]);

// cincin penunjuk: nilai terhadap maksimum
function cincin(id, nilai, maks, teks, sub, warnaCincin){
  grafik(id, {tooltip:{show:false}, series:[{type:'gauge', startAngle:90, endAngle:-270, min:0, max:maks, radius:'100%',
    pointer:{show:false}, progress:{show:true, roundCap:nilai > 0, width:12, itemStyle:{color:warnaCincin, shadowBlur: gelap() ? 14 : 0, shadowColor:warnaCincin}},
    axisLine:{lineStyle:{width:12, color:[[1, warna('kisi')]]}}, splitLine:{show:false}, axisTick:{show:false}, axisLabel:{show:false},
    title:{offsetCenter:[0,'26%'], color:warna('redup'), fontSize:11},
    detail:{offsetCenter:[0,'-8%'], fontSize:28, fontWeight:700, color:warna('teks'), formatter:() => teks},
    data:[{value: Math.min(nilai ?? 0, maks), name:sub}]}]});
}
// donat komposisi: [{name, value, color}]
function donat(id, data, tengah){
  const ada = data.filter(d => d.value > 0);
  grafik(id, {tooltip:{trigger:'item', formatter:p => `${p.name}: ${fmt(p.value)} (${p.percent}%)`},
    legend:{bottom:0, type:'scroll', textStyle:{color:warna('redup')}},
    title:{text: ada.length ? tengah : 'Tidak ada data', left:'center', top:'38%', textStyle:{color:warna('teks'), fontSize: ada.length ? 22 : 13}},
    series:[{type:'pie', radius:['58%','78%'], center:['50%','44%'], label:{show:false}, itemStyle:{borderColor:warna('isian'), borderWidth:2, borderRadius:6},
      data:ada.map(d => ({name:d.name, value:d.value, itemStyle:{color:d.color}}))}]});
}
// garis kecil 30 hari sampai akhir pilihan
function mini(id, D, k, skala=1){
  const d = D.hari.map(t => D.nilai(k,t));
  grafik(id, {grid:{left:2,right:2,top:6,bottom:2}, xAxis:{type:'category', show:false, data:D.hari}, yAxis:{type:'value', show:false, scale:true},
    tooltip:{trigger:'axis', formatter:p => `${tgl(p[0].name)}: ${fmt(p[0].value)}`},
    series:[{type:'line', smooth:true, showSymbol:false, connectNulls:true, lineStyle:{width:2}, areaStyle:{color:luntur(warna('seri1'))}, data:d.map(x => x ? x.v*skala : null)}]});
}

// sub-indeks AQI per polutan (batas sama dengan notebook 03)
const AQI_POLUTAN = [['PM2.5','pm2_5_mean',1,1,[9,35.4,55.4,125.4,225.4,325.4],[0,9.1,35.5,55.5,125.5,225.5]],
  ['PM10','pm10_mean',1,0,[54,154,254,354,424,604],[0,55,155,255,355,425]],
  ['O\u2083','ozone_8jam_max',24.45/48/1000,3,[.054,.070,.085,.105,.200],[0,.055,.071,.086,.106]],
  ['CO','carbon_monoxide_8jam_max',24.45/28.01/1000,1,[4.4,9.4,12.4,15.4,30.4,50.4],[0,4.5,9.5,12.5,15.5,30.5]],
  ['NO\u2082','nitrogen_dioxide_max',24.45/46.01,0,[53,100,360,649,1249,2049],[0,54,101,361,650,1250]],
  ['SO\u2082','sulphur_dioxide_max',24.45/64.07,0,[35,75,185,304],[0,36,76,186]]];
function subIndeks(v, [nama,,kali,des,hi,lo]){
  const c = Math.floor(Math.max(v*kali,0) * 10**des + 1e-9) / 10**des, ind = [[0,50],[51,100],[101,150],[151,200],[201,300],[301,500]];
  const i = hi.findIndex(x => c <= x);
  if (i < 0) return nama === 'SO\u2082' ? 200 : nama === 'O\u2083' ? 300 : 500;
  return Math.round((ind[i][1]-ind[i][0]) / (hi[i]-lo[i]) * (c-lo[i]) + ind[i][0]);
}

// Grafik satu variabel mengikuti rentang. Rentang pendek diberi konteks 30 hari; rentang > 2 tahun diringkas per bulan.
async function grafikRentang(id, w, r, k){
  const pendek = selisih(rentang.dari, rentang.sampai) < 13;
  let dari = pendek ? tambahHari(rentang.sampai, -29) : rentang.dari, sampai = rentang.sampai;
  if (rentang.bawaan) sampai = BATAS;
  if (dari < AWAL) dari = AWAL;
  const D = await dataWilayah(w, r, dari, sampai);
  const skala = k.startsWith('peluang') ? 100 : 1;
  const bulanan = selisih(dari, sampai) > 730;
  let x, aktual, ramal;
  if (bulanan){
    const g = new Map();
    for (const d of D.deret(k)) (g.get(d.t.slice(0,7)) ?? g.set(d.t.slice(0,7), []).get(d.t.slice(0,7))).push(d.v);
    x = [...g.keys()]; aktual = [...g.values()].map(v => (TOTAL(k) ? jumlahkan(v) : rerata(v)) * skala); ramal = [];
  } else {
    const d = D.hari.map(t => D.nilai(k,t));
    x = D.hari; aktual = d.map(y => y && !y.ramal ? y.v*skala : null); ramal = d.map(y => y && y.ramal ? y.v*skala : null);
  }
  const tanda = pendek ? {silent:true, itemStyle:{color:'rgba(42,120,214,.12)'}, data:[[{xAxis:rentang.dari},{xAxis:rentang.sampai}]]} : undefined;
  const batang = bulanan ? TOTAL(k) : /^(jumlah_|precipitation_sum)/.test(k);
  const seri = [{name:'Data', type:batang?'bar':'line', showSymbol:false, smooth:.25, lineStyle:{width:2}, data:aktual, markArea:tanda,
    areaStyle: batang ? undefined : {color:luntur(warna('seri1'))}, itemStyle: batang ? {borderRadius:[4,4,0,0]} : undefined}];
  if (ramal.some(v => v != null)) seri.push({name:'Ramalan', type:batang?'bar':'line', stack: batang?'s':undefined, symbolSize:6, lineStyle:{width:2,type:'dashed'}, itemStyle:{color:warna('seri2')}, data:ramal});
  if (batang && seri.length > 1) seri[0].stack = 's';
  grafik(id, {legend:{top:0,right:0, textStyle:{color:warna('redup')}}, xAxis:sumbuX(x), yAxis:sumbuY(bulanan && TOTAL(k) ? 'total per bulan' : ''), series:seri, dataZoom:zum()});
}

// Tabel semua variabel pada rentang terpilih
function tabelRentang(D, cocok){
  const baris = D.kolom().filter(cocok).map(k => [k, rangkum(D,k)]).filter(x => x[1]);
  if (!baris.length) return '<p class="redup">Tidak ada data pada rentang ini.</p>';
  const sk = k => k.startsWith('peluang') ? 100 : 1;
  return `<table><tr><th>Variabel</th>${satuHari() ? '<th>Nilai</th><th>Normal</th>' : '<th>Rerata / total</th><th>Terendah</th><th>Tertinggi</th><th>Normal</th><th>Hari tersedia</th>'}</tr>` +
    baris.map(([k,s]) => `<tr><td>${label(k)}${s.ramal ? ' <span class="tanda">ramalan</span>' : ''}</td>` + (satuHari()
      ? `<td>${fmt(s.nilai*sk(k),2)}</td><td>${ketNormal(s) || '\u2013'}</td>`
      : `<td>${s.total ? 'total ' : ''}${fmt(s.nilai*sk(k),2)}</td><td>${fmt(s.terendah*sk(k),2)}</td><td>${fmt(s.tertinggi*sk(k),2)}</td><td>${ketNormal(s) || '\u2013'}</td><td>${s.hari}</td>`) + '</tr>').join('') + '</table>';
}

function petaDasar(id){
  const p = L.map(id, {preferCanvas:true}).setView([-2.3, 118], 5);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {attribution:'&copy; OpenStreetMap'}).addTo(p);
  return p;
}
