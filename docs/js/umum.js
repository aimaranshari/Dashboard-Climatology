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
function ambil(nama, boleh){   // boleh = kembalikan null bila file tidak ada
  return simpanan[nama] ??= fetch('data/' + nama).then(r => { if (r.ok) return r.json(); if (boleh && r.status === 404) return null; throw new Error(nama); });
}
function hariIni(){ const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0,10); }
const tambahHari = (t,n) => { const d = new Date(t + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0,10); };
const selisih = (a,b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
const tgl = t => new Date(t + 'T00:00:00Z').toLocaleDateString('id-ID', {day:'numeric', month:'long', year:'numeric', timeZone:'UTC'});
const fmt = (v,d=1) => v == null || Number.isNaN(v) ? '–' : v.toLocaleString('id-ID', {maximumFractionDigits:d});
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
async function mulai(halaman, gambar){
  document.body.className = 't-' + ({'index.html':'ringkasan','udara.html':'udara','cuaca.html':'cuaca','titik-panas.html':'titik'}[halaman] || 'tentang');
  document.body.insertAdjacentHTML('afterbegin', `<header><div class="bar"><div class="judul">Udara, Cuaca &amp; Titik Panas Indonesia</div>
    <nav>${HALAMAN.map(([u,n]) => `<a href="${u}" class="${u===halaman?'aktif':''}">${n}</a>`).join('')}</nav></div></header>`);
  document.body.insertAdjacentHTML('beforeend', `<footer>Proyek magang, bukan informasi atau peringatan resmi BMKG. Untuk keputusan penting, ikuti kanal resmi.</footer>`);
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
      banner.innerHTML = `<p class="redup">Data sampai: udara ${tgl(s.udara)}, cuaca ${tgl(s.cuaca)}, titik panas ${tgl(s.titik_panas)}. Ramalan sampai ${tgl(BATAS)}.</p>` +
        (tua >= 8 ? `<div class="peringatan">Data terakhir sudah berumur ${tua} hari. "Terkini" di halaman ini bukan kondisi hari ini.</div>` : '');
    }
    const filter = document.getElementById('filter');
    if (filter){
      filter.innerHTML = `<label for="wilayah">Wilayah</label><select id="wilayah"></select>
        <label for="dari">Dari</label><input type="date" id="dari" min="${AWAL}" max="${BATAS}">
        <label for="sampai">sampai</label><input type="date" id="sampai" min="${AWAL}" max="${BATAS}">
        <button data-p="terkini">Terkini</button><button data-p="7">7 hari</button><button data-p="30">30 hari</button><button data-p="365">1 tahun</button><button data-p="semua">Semua</button>
        <span class="redup" id="kota"></span>`;
    }
    const pilih = document.getElementById('wilayah');
    if (pilih){
      pilih.innerHTML = meta.wilayah.map(w => `<option>${w.nama}</option>`).join('');
      let lama; try{ lama = localStorage.getItem('wilayah'); }catch(e){}
      if (meta.wilayah.some(w => w.nama === lama)) pilih.value = lama;
    }
    bacaRentang();
    let antre = Promise.resolve();
    const ulang = () => antre = antre.then(async () => {
      const w = pilih ? meta.wilayah.find(x => x.nama === pilih.value) : null;
      if (w){ try{ localStorage.setItem('wilayah', w.nama); }catch(e){} document.getElementById('kota').textContent = 'Diwakili: ' + w.kota; }
      utama.classList.add('memuat');
      await gambar({meta, ramalan, w, r: w ? (ramalan[w.nama] || {}) : null});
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
  const css = k => getComputedStyle(document.body).getPropertyValue(k).trim();
  const teks = css('--redup'), sumbu = {axisLabel:{color:teks}, axisLine:{lineStyle:{color:teks}}, splitLine:{lineStyle:{color:'rgba(128,140,160,.18)'}}, nameTextStyle:{color:teks}};
  echarts.registerTheme('hal', {textStyle:{color:teks}, legend:{textStyle:{color:teks}}, categoryAxis:sumbu, valueAxis:sumbu});
  const c = bagan[id] ??= (() => { const x = echarts.init(el, 'hal'); new ResizeObserver(() => x.resize()).observe(el); return x; })();
  c.setOption(Object.assign({color:[css('--utama'), css('--utama2')], tooltip:{trigger:'axis', valueFormatter:v => fmt(v,2)},
    grid:{left:8,right:16,top:36,bottom:48,containLabel:true}}, opsi), true);
  return c;
}
const zum = () => [{type:'inside'}, {type:'slider', height:18, bottom:8}];
const sumbuY = nama => ({type:'value', name:nama, nameTextStyle:{align:'left'}});
const gradasi = (atas, bawah) => ({type:'linear', x:0, y:0, x2:0, y2:1, colorStops:[{offset:0,color:atas},{offset:1,color:bawah}]});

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
  const seri = [{name:'Data', type:batang?'bar':'line', showSymbol:false, lineStyle:{width:2}, data:aktual, markArea:tanda}];
  if (ramal.some(v => v != null)) seri.push({name:'Ramalan', type:batang?'bar':'line', stack: batang?'s':undefined, symbolSize:6, lineStyle:{width:2,type:'dashed'}, itemStyle:{color:'#eb6834'}, data:ramal});
  const warna = getComputedStyle(document.body).getPropertyValue('--utama').trim();
  if (batang) seri[0].itemStyle = {borderRadius:[6,6,0,0], color:gradasi(warna, warna+'33')};
  else Object.assign(seri[0], {smooth:true, areaStyle:{color:gradasi(warna+'66', warna+'00')}});
  if (batang && seri.length > 1) seri[0].stack = 's';
  grafik(id, {legend:{top:0,right:0}, xAxis:{type:'category', data:x}, yAxis:sumbuY(bulanan && TOTAL(k) ? 'total per bulan' : ''), series:seri, dataZoom:zum()});
}

// Tabel semua variabel pada rentang terpilih
function tabelRentang(D, cocok){
  const baris = D.kolom().filter(cocok).map(k => [k, rangkum(D,k)]).filter(x => x[1]);
  if (!baris.length) return '<p class="redup">Tidak ada data pada rentang ini.</p>';
  const sk = k => k.startsWith('peluang') ? 100 : 1;
  return `<table><tr><th>Variabel</th>${satuHari() ? '<th>Nilai</th><th>Normal</th>' : '<th>Rerata / total</th><th>Terendah</th><th>Tertinggi</th><th>Normal</th><th>Hari tersedia</th>'}</tr>` +
    baris.map(([k,s]) => `<tr><td>${label(k)}${s.ramal ? ' <span class="tanda">ramalan</span>' : ''}</td>` + (satuHari()
      ? `<td>${fmt(s.nilai*sk(k),2)}</td><td>${ketNormal(s) || '–'}</td>`
      : `<td>${s.total ? 'total ' : ''}${fmt(s.nilai*sk(k),2)}</td><td>${fmt(s.terendah*sk(k),2)}</td><td>${fmt(s.tertinggi*sk(k),2)}</td><td>${ketNormal(s) || '–'}</td><td>${s.hari}</td>`) + '</tr>').join('') + '</table>';
}

function petaDasar(id){
  const p = L.map(id, {preferCanvas:true}).setView([-2.3, 118], 5);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {attribution:'&copy; OpenStreetMap'}).addTo(p);
  return p;
}

// Diagram mawar: rerata atau total tiap bulan selama 12 bulan terakhir
async function mawar(id, w, r, k){
  const D = await dataWilayah(w, r, tambahHari(TERKINI,-364), TERKINI), g = new Map();
  for (const d of D.deret(k)){ const b = +d.t.slice(5,7); (g.get(b) ?? g.set(b,[]).get(b)).push(d.v); }
  const nama = 'Jan Feb Mar Apr Mei Jun Jul Agu Sep Okt Nov Des'.split(' ');
  grafik(id, {tooltip:{trigger:'item'}, color:['#33d6e0','#4c8dff','#7a6cff','#b16cea','#ff5e9c','#ff6b57','#ff9a1f','#ffc53d','#b8d94a','#4fca7a','#22b8a6','#2a9fd6'],
    series:[{type:'pie', roseType:'area', radius:['18%','72%'], itemStyle:{borderRadius:6},
      data:nama.map((n,i) => { const v = g.get(i+1) || []; return {name:n, value:+(((TOTAL(k) ? jumlahkan(v) : rerata(v)) || 0).toFixed(1))}; })}]});
}
