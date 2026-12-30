# Dashboard Udara, Cuaca, dan Titik Panas Indonesia

Proyek magang. Bukan informasi resmi BMKG.

## Isi
- `notebooks/` : pengolahan (01), eksplorasi (02), peramalan (03), data web (04). Dijalankan di Google Colab.
- `docs/` : halaman web (HTML, CSS, JavaScript). `docs/data/` berisi JSON hasil notebook 04.

## Menjalankan pertama kali
1. Taruh di folder Drive `MyDrive/PROYEK BMKG/`: `idn_weather_daily.csv`, `idn_air_quality_hourly.parquet`, `hotspots.parquet`.
2. Jalankan 01, lalu 03 (mode `latih`), lalu 04.
3. Unduh isi `PROYEK BMKG/web/data/` dan salin ke `docs/data/` (termasuk subfolder `harian/`, `titik/`, dan `ringkasan/`). Hapus isi lama `docs/data/` dulu.

## Memperbarui saat ada data baru
1. Ganti file data mentah di Drive.
2. Jalankan 01.
3. Di 03, ubah baris `MODE` menjadi `'ramal'`, lalu Run all.
4. Jalankan 04, salin ulang ke `docs/data/`, lalu commit dan push.

Latih ulang (mode `latih`) kira-kira sebulan sekali.

## Yang tampil
- Pilih satu hari atau rentang tanggal; semua halaman mengikuti.
- Default: tanggal terakhir yang ketiga datanya tersedia, dengan peringatan untuk H+1.
- Ramalan hanya sampai 7 hari setelah tanggal tersebut.

## Mencoba di komputer sendiri
```
cd docs
python -m http.server 8000
```
Buka http://localhost:8000. Klik ganda file HTML tidak bisa memuat data.

## Publikasi dengan GitHub Pages
Settings > Pages > Deploy from a branch > `main`, folder `/docs`.
