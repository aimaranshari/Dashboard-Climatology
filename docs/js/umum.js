// Fungsi bersama semua halaman
const HALAMAN = [['index.html','Ringkasan'],['udara.html','Kualitas Udara'],['cuaca.html','Cuaca'],['titik-panas.html','Titik Panas'],['tentang.html','Tentang Data']];

const NAMA = {
  pm2_5_mean:['PM2.5 rerata','µg/m³'], pm2_5_max:['PM2.5 tertinggi per jam','µg/m³'], pm10_mean:['PM10 rerata','µg/m³'], pm10_max:['PM10 tertinggi per jam','µg/m³'],
  carbon_monoxide_mean:['CO rerata','µg/m³'], carbon_monoxide_max:['CO tertinggi','µg/m³'], carbon_monoxide_8jam_max:['CO rerata 8 jam tertinggi','µg/m³'],
  nitrogen_dioxide_mean:['NO₂ rerata','µg/m³'], nitrogen_dioxide_max:['NO₂ tertinggi','µg/m³'], sulphur_dioxide_mean:['SO₂ rerata','µg/m³'], sulphur_dioxide_max:['SO₂ tertinggi','µg/m³'],
  ozone_mean:['Ozon rerata','µg/m³'], ozone_max:['Ozon tertinggi','µg/m³'], ozone_8jam_max:['Ozon rerata 8 jam tertinggi','µg/m³'],
  dust_mean:['Debu rerata','µg/m³'], dust_max:['Debu tertinggi','µg/m³'], uv_index_mean:['Indeks UV rerata',''], uv_index_max:['Indeks UV tertinggi',''],
  us_aqi_mean:['US AQI bawaan data, rerata',''], us_aqi_max:['US AQI bawaan data, tertinggi',''], aqi:['AQI (dihitung)',''],
  jam_data_udara:['Jam data udara tersedia','jam'], exceeds_who_pm25:['PM2.5 melebihi pedoman WHO','1 = ya'],
  temperature_2m_mean:['Suhu rerata','°C'], temperature_2m_max:['Suhu maksimum','°C'], temperature_2m_min:['Suhu minimum','°C'],
  precipitation_sum:['Curah hujan','mm'], precipitation_hours:['Lama hujan','jam'], wind_speed_10m_max:['Kecepatan angin maksimum','km/jam'],
  wind_gusts_10m_max:['Hembusan angin maksimum','km/jam'], shortwave_radiation_sum:['Radiasi matahari','MJ/m²'], et0_fao_evapotranspiration:['Evapotranspirasi','mm'],
  weather_code:['Kode cuaca (WMO)',''], peluang_hujan:['Peluang hujan','%'], jumlah_titik_panas:['Titik panas (rerata satelit)','deteksi'],
  peluang_titik_panas:['Peluang ada titik panas','%'], hari_hujan:['Hari hujan','hari'], hari_aqi_di_atas_100:['Hari dengan AQI di atas 100','hari']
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
function ambil(nama){
  return simpanan[nama] ??= fetch('data/' + nama).then(r => { if (!r.ok) throw new Error(nama); return r.json(); });
}
function hariIni(){ const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0,10); }
const tambahHari = (t,n) => { const d = new Date(t + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0,10); };
const umur = t => Math.round((Date.parse(hariIni()) - Date.parse(t)) / 864e5);
const tgl = t => new Date(t + 'T00:00:00Z').toLocaleDateString('id-ID', {day:'numeric', month:'long', year:'numeric', timeZone:'UTC'});
const fmt = (v,d=1) => v == null || Number.isNaN(v) ? '–' : v.toLocaleString('id-ID', {maximumFractionDigits:d});

// Ramalan yang masih relevan: hanya tanggal setelah hari ini; disembunyikan bila data berumur 30 hari atau lebih
function depan(r){
  if (!r || umur(r.data_sampai) >= 30) return [];
  const h = hariIni();
  return r.tanggal.map((t,i) => ({t, v:r.harian[i], n:r.normal_harian?.[i] ?? null})).filter(x => x.t > h && x.v != null);
}
const besok = r => depan(r).find(x => x.t === tambahHari(hariIni(), 1));
function ringkas(r, n, jenis){
  const d = depan(r).filter(x => x.t <= tambahHari(hariIni(), n));
  if (!d.length) return null;
  const jumlah = a => a.reduce((s,x) => s + x, 0);
  const total = jenis !== 'angka';
  const nilai = total ? jumlah(d.map(x => x.v)) : jumlah(d.map(x => x.v)) / d.length;
  const nn = d.map(x => x.n).filter(x => x != null);
  const normal = nn.length === d.length ? (total ? jumlah(nn) : jumlah(nn) / nn.length) : null;
  let status = '';
  if (normal != null) status = nilai > normal*1.2 && nilai-normal > .1 ? 'di atas normal' : nilai < normal*.8 && normal-nilai > .1 ? 'di bawah normal' : 'sekitar normal';
  return {nilai, normal, status, hari:d.length, tertinggi:Math.max(...d.map(x => x.v))};
}
function aqiDepan(a, sampai){
  if (!a || !sampai || umur(sampai) >= 30) return [];
  const h = hariIni();
  return a.tanggal.map((t,i) => ({t, v:a.harian[i], polutan:a.polutan_utama[i]})).filter(x => x.t > h);
}

async function mulai(halaman, gambar){
  document.body.insertAdjacentHTML('afterbegin', `<header><div class="bar"><div class="judul">Udara, Cuaca &amp; Titik Panas Indonesia</div>
    <nav>${HALAMAN.map(([u,n]) => `<a href="${u}" class="${u===halaman?'aktif':''}">${n}</a>`).join('')}</nav></div></header>`);
  document.body.insertAdjacentHTML('beforeend', `<footer>Proyek magang, bukan informasi atau peringatan resmi BMKG. Untuk keputusan penting, ikuti kanal resmi.</footer>`);
  const utama = document.querySelector('main');
  try{
    const [meta, ramalan] = await Promise.all([ambil('meta.json'), ambil('ramalan.json')]);
    const pilih = document.getElementById('wilayah');
    if (pilih){
      pilih.innerHTML = meta.wilayah.map(w => `<option>${w.nama}</option>`).join('');
      let lama; try{ lama = localStorage.getItem('wilayah'); }catch(e){}
      if (meta.wilayah.some(w => w.nama === lama)) pilih.value = lama;
    }
    const banner = document.getElementById('status');
    if (banner){
      const s = meta.data_sampai, tua = Math.max(...Object.values(s).map(umur));
      banner.innerHTML = `<p class="redup">Data sampai: udara ${tgl(s.udara)}, cuaca ${tgl(s.cuaca)}, titik panas ${tgl(s.titik_panas)}.</p>` +
        (tua >= 30 ? '<div class="peringatan">Data belum diperbarui selama 30 hari atau lebih. Ramalan yang kedaluwarsa disembunyikan.</div>'
        : tua >= 8 ? `<div class="peringatan">Data belum diperbarui selama ${tua} hari, sehingga ramalan kurang akurat.</div>` : '');
    }
    const ulang = async () => {
      const w = pilih ? meta.wilayah.find(x => x.nama === pilih.value) : null;
      if (w){ try{ localStorage.setItem('wilayah', w.nama); }catch(e){} }
      await gambar({meta, ramalan, w, r: w ? (ramalan[w.nama] || {}) : null});
    };
    if (pilih) pilih.onchange = () => ulang().catch(galat);
    await ulang();
  }catch(e){ galat(e); }
  function galat(e){
    console.error(e);
    utama.insertAdjacentHTML('afterbegin', '<div class="peringatan">Data belum bisa dimuat. Pastikan folder <b>docs/data/</b> sudah diisi dan halaman dibuka lewat server web, bukan dengan klik ganda file.</div>');
  }
}

const bagan = {};
function grafik(id, opsi){
  const el = document.getElementById(id);
  const c = bagan[id] ??= (() => { const x = echarts.init(el); new ResizeObserver(() => x.resize()).observe(el); return x; })();
  c.setOption(Object.assign({color:['#2a78d6','#8a8f98'], tooltip:{trigger:'axis', valueFormatter:v => fmt(v,2)},
    grid:{left:8,right:16,top:36,bottom:48,containLabel:true}}, opsi), true);
  return c;
}
const zum = (mulaiPersen=0) => [{type:'inside', start:mulaiPersen}, {type:'slider', start:mulaiPersen, height:18, bottom:8}];
const sumbuY = nama => ({type:'value', name:nama, nameTextStyle:{align:'left'}, splitLine:{lineStyle:{color:'#eceef1'}}});

// Grafik deret waktu: data historis + ramalan
function grafikDeret(id, {tanggal, nilai, ramal=[], satuan='', skala=1, batang=false}){
  const semua = [...tanggal, ...ramal.map(x => x.t).filter(t => !tanggal.includes(t))].sort();
  const a = new Map(tanggal.map((t,i) => [t, nilai[i] == null ? null : nilai[i]*skala]));
  const b = new Map(ramal.map(x => [x.t, x.v*skala]));
  const seri = [{name:'Data', type:batang?'bar':'line', showSymbol:false, lineStyle:{width:2}, data:semua.map(t => a.get(t) ?? null)}];
  if (ramal.length) seri.push({name:'Ramalan', type:'line', showSymbol:false, lineStyle:{width:2,type:'dashed'}, itemStyle:{color:'#eb6834'}, data:semua.map(t => b.get(t) ?? null)});
  grafik(id, {legend: ramal.length ? {top:0,right:0} : undefined, xAxis:{type:'category', data:semua},
    yAxis:sumbuY(satuan), series:seri, dataZoom:zum(semua.length > 200 ? 75 : 0)});
}

// Penjelajah semua kolom: harian (±2 tahun) atau bulanan (seluruh periode)
async function jelajah(w, cocok, bawaan){
  const [harian, bulanan] = await Promise.all([ambil(`harian/${w.slug}.json`), ambil('bulanan.json')]);
  const kol = document.getElementById('kolom'), res = document.getElementById('resolusi');
  const gambar = () => {
    const sumber = res.value === 'harian' ? {x:harian.tanggal, k:harian.kolom} : {x:bulanan[w.nama].bulan, k:bulanan[w.nama].kolom};
    const ada = Object.keys(sumber.k).filter(cocok);
    const lama = kol.value || bawaan;
    kol.innerHTML = ada.map(k => `<option value="${k}">${label(k)}</option>`).join('');
    kol.value = ada.includes(lama) ? lama : (ada.includes(bawaan) ? bawaan : ada[0]);
    if (!kol.value) return;
    grafikDeret('jelajah', {tanggal:sumber.x, nilai:sumber.k[kol.value], batang: res.value === 'bulanan'});
  };
  kol.onchange = res.onchange = gambar;
  gambar();
}
const BAGIAN_JELAJAH = `<section class="kartu"><h2>Jelajahi data</h2>
  <div class="pilihan"><select id="kolom" aria-label="Variabel"></select>
  <select id="resolusi" aria-label="Resolusi"><option value="harian">Harian (2 tahun terakhir)</option><option value="bulanan">Bulanan (seluruh periode)</option></select></div>
  <div id="jelajah" class="grafik"></div>
  <p class="redup">Bulan pertama dan terakhir bisa belum lengkap, sehingga totalnya lebih kecil.</p></section>`;

function petaDasar(id){
  const p = L.map(id, {preferCanvas:true}).setView([-2.3, 118], 4);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {attribution:'&copy; OpenStreetMap'}).addTo(p);
  return p;
}
