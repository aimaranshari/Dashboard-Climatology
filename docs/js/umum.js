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
function hembusan(g, w, h, t){
  g.save(); g.strokeStyle = '#e8fbff'; g.lineCap = 'round'; g.lineWidth = 2.5;
  [[.16,.20,0],[.42,.14,.37],[.68,.17,.71],[.86,.12,.18]].forEach(([y,laju,awal]) => {
    const p = (awal + t*laju) % 1, x = p*(w + 180) - 130, yy = y*h + Math.sin(t + awal*9)*6;
    g.globalAlpha = Math.sin(p*Math.PI)*.45; g.beginPath(); g.moveTo(x, yy);
    g.bezierCurveTo(x + 35, yy - 9, x + 65, yy + 9, x + 105, yy); g.arc(x + 105, yy - 7, 7, Math.PI/2, -Math.PI, true); g.stroke();
  });
  g.restore();
}

const HIASAN = {
  'tema-ringkasan':`<circle class="an-putar" cx="300" cy="60" r="70" fill="none" stroke="#c3baff" stroke-opacity=".3" stroke-width="10" stroke-dasharray="70 40"/><circle cx="300" cy="60" r="42" fill="none" stroke="#c3baff" stroke-opacity=".22" stroke-width="3"/><path class="an-apung" d="M300 30l22 30-22 34-22-34z" fill="#c3baff" fill-opacity=".75"/>`,
  'tema-udara':`<g class="an-geser" fill="#fff" fill-opacity=".8"><ellipse cx="290" cy="42" rx="52" ry="20"/><ellipse cx="262" cy="50" rx="34" ry="15"/><ellipse cx="326" cy="52" rx="38" ry="14"/></g><g class="an-angin" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-opacity=".9"><path d="M60 82h160c22 0 24-26 6-26"/><path d="M100 100h200c26 0 28 18 8 20"/></g>`,
  'tema-cuaca':`<circle cx="322" cy="34" r="22" fill="#ffd36b" fill-opacity=".85"/><g fill="#8fb7ee"><ellipse cx="280" cy="52" rx="58" ry="22"/><ellipse cx="248" cy="60" rx="34" ry="17"/><ellipse cx="318" cy="62" rx="36" ry="15"/></g><g stroke="#5ab0ff" stroke-width="4" stroke-linecap="round">${[[252,80,0],[282,82,.5],[312,80,.25],[267,84,.75],[297,84,.1]].map(([x,y,j]) => `<path class="an-hujan" style="--dx:-12px;--dy:30px;animation-delay:-${j}s" d="M${x} ${y}l-4 10"/>`).join('')}</g>`,
  'tema-api':`<defs><radialGradient id="n"><stop offset="0" stop-color="#ffd27a"/><stop offset=".45" stop-color="#ff7a1a" stop-opacity=".8"/><stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/></radialGradient></defs><g fill="url(#n)" class="an-pijar"><circle cx="300" cy="70" r="60"/><circle cx="232" cy="92" r="30"/><circle cx="356" cy="36" r="24"/><circle cx="180" cy="48" r="12"/></g>`
};
function hero(judul, teks){
  return `<div class="hero"><svg viewBox="0 0 400 120" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">${HIASAN[document.body.className] || ''}</svg><h1>${judul}</h1><p>${teks}</p></div>`;
}

async function mulai(halaman, gambar){
  document.body.insertAdjacentHTML('afterbegin', `<header><div class="bar"><div class="judul"><i></i>Udara, Cuaca &amp; Titik Panas Indonesia</div>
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
      pilih.innerHTML = meta.wilayah.map(w => `<option>${w.nama}</option>`).join('');
      let lama; try{ lama = localStorage.getItem('wilayah'); }catch(e){}
      if (meta.wilayah.some(w => w.nama === lama)) pilih.value = lama;
    }
    bacaRentang();
    let antre = Promise.resolve();
    const ulang = () => antre = antre.then(async () => {
      const w = pilih ? meta.wilayah.find(x => x.nama === pilih.value) : null;
      if (w){ try{ localStorage.setItem('wilayah', w.nama); }catch(e){} }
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
