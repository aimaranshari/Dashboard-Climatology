# LANGIT

**L**ayar **A**nalisis **N**usantara untuk **G**ejala **I**klim dan **T**itik panas

Dashboard yang menampilkan kualitas udara, cuaca, dan titik panas Indonesia dalam satu tempat, dilengkapi ramalan 7 hari dari model machine learning. Ditujukan untuk masyarakat umum.

**Buka dashboard:** https://aimaranshari.github.io/Dashboard-Climatology/

## Isi dashboard

| Halaman | Yang bisa dilihat |
|---|---|
| Ringkasan | AQI, curah hujan, dan jumlah titik panas dalam satu layar |
| Kualitas Udara | AQI, polutan utama, partikel, gas, indeks UV, dan peta kategori AQI |
| Cuaca | Curah hujan, hari hujan, suhu, angin, penyinaran matahari, dan peta hujan |
| Titik Panas | Jumlah deteksi, keyakinan, siang dan malam, FRP, suhu kecerahan, dan peta titik |
| Tentang Data | Cara membaca, sumber, cara meramal, keterbatasan, dan galat model |

- Pilih seluruh Indonesia atau satu dari 29 wilayah.
- Pilih satu hari atau rentang tanggal. Bawaannya **Terkini**, yaitu tanggal data terakhir, beserta ramalan 7 hari sesudahnya.
- Grafik, peta, dan ilustrasi bergerak mengikuti wilayah dan tanggal yang dipilih.

## Data

| Data | Sumber |
|---|---|
| Cuaca harian | [Indonesia Daily Weather, 31 Cities](https://www.kaggle.com/datasets/danielaijdkx/indonesia-daily-weather-31-cities) |
| Kualitas udara per jam (sejak Agustus 2022) | [Indonesia Air Quality Hourly](https://www.kaggle.com/datasets/danielaijdkx/indonesia-air-quality-hourly-pm25) |
| Titik panas VIIRS (S-NPP dan NOAA-20) | [NASA FIRMS lewat Kaggle](https://www.kaggle.com/datasets/danielaijdkx/indonesia-fire-hotspots-nasa-firms) |
| Batas wilayah pada peta | [peta-indonesia-geojson](https://github.com/ans-4175/peta-indonesia-geojson) (MIT) |

## Cara kerja

1. Data mentah dibersihkan dan diringkas menjadi data harian per wilayah.
2. Untuk tiap variabel dilatih satu model **LightGBM** untuk 1 sampai 7 hari ke depan, memakai riwayat variabel itu sendiri, wilayah, musim, dan jarak ramalan. Galatnya diukur pada data uji (365 hari terakhir), lalu model dilatih ulang dengan seluruh data.
3. AQI tidak diramal langsung, melainkan dihitung dari ramalan polutan dengan batas US EPA.
4. Hasilnya disimpan sebagai JSON dan dibaca oleh halaman web.

Dibuat dengan Python (pandas, LightGBM) di Google Colab, serta HTML, CSS, JavaScript, ECharts, dan Leaflet. Disajikan lewat GitHub Pages.

## Isi repositori

```
notebooks/
  01_pengolahan_data.ipynb   membersihkan dan menggabungkan data
  02_eksplorasi_data.ipynb   eksplorasi data
  03_peramalan.ipynb         latih, evaluasi, dan ramal
  04_data_web.ipynb          membuat JSON untuk web
docs/                        halaman web
  data/                      JSON hasil notebook 04
requirements.txt             pustaka Python
```

Data diperbarui manual: ganti data mentah, jalankan notebook 01, 03 (mode `ramal`), lalu 04, dan salin hasilnya ke `docs/data/`. Model dilatih ulang kira-kira sebulan sekali.

## Keterbatasan

- Satu atau dua kota mewakili satu wilayah, dan beberapa provinsi digabung.
- AQI mengikuti US EPA, bukan ISPU.
- Titik panas adalah deteksi satelit, bukan jumlah kejadian kebakaran. Ramalannya paling tidak pasti.
- "Terkini" berarti tanggal data terakhir, bukan selalu hari ini.
- Dashboard ini bukan sistem peringatan dini.
