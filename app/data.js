// NusaStat — data.js
// Satu-satunya tempat angka situs ini tinggal. Setiap angka di bawah ini
// adalah angka resmi Badan Pusat Statistik (BPS) untuk tahun referensi
// 2024 (beserta deret 2015-2024), ditulis sekali di sini supaya semua
// halaman, grafik, dan tabel membaca sumber yang sama. Satuan mengikuti
// publikasi BPS; koma desimal hanya dipakai saat angka ditampilkan.

export const META = {
  country: 'Indonesia',
  year: 2024,
  source: 'Badan Pusat Statistik (BPS)',
  edition: 'Edisi Data 2024',
  updated: 'November 2026',
};

// Jumlah penduduk pertengahan tahun (juta jiwa), Sensus 2020 + proyeksi BPS.
export const POPULATION = {
  total: 281.6,
  unit: 'juta jiwa',
  javaShare: 55.93,
  density: 147,
  growth: 0.82,
  series: [
    { year: 2015, value: 255.5 },
    { year: 2016, value: 258.7 },
    { year: 2017, value: 261.9 },
    { year: 2018, value: 265.0 },
    { year: 2019, value: 268.1 },
    { year: 2020, value: 270.2 },
    { year: 2021, value: 273.8 },
    { year: 2022, value: 276.3 },
    { year: 2023, value: 278.7 },
    { year: 2024, value: 281.6 },
  ],
  // 10 provinsi terbesar, BPS 2024 (juta jiwa).
  topProvinces: [
    { name: 'Jawa Barat', pop: 50.35, share: 17.88, density: 1359 },
    { name: 'Jawa Timur', pop: 41.81, share: 14.85, density: 870 },
    { name: 'Jawa Tengah', pop: 37.89, share: 13.46, density: 1104 },
    { name: 'Sumatera Utara', pop: 15.59, share: 5.54, density: 214 },
    { name: 'Banten', pop: 12.43, share: 4.41, density: 1329 },
    { name: 'DKI Jakarta', pop: 10.68, share: 3.79, density: 16165 },
    { name: 'Sulawesi Selatan', pop: 9.46, share: 3.36, density: 202 },
    { name: 'Lampung', pop: 9.26, share: 3.29, density: 267 },
    { name: 'Sumatera Selatan', pop: 8.84, share: 3.14, density: 96 },
    { name: 'Riau', pop: 6.73, share: 2.39, density: 77 },
  ],
  // Kepadatan enam provinsi di Jawa, BPS 2024 (jiwa/km2).
  javaDensity: [
    { name: 'DKI Jakarta', density: 16165 },
    { name: 'Jawa Barat', density: 1359 },
    { name: 'Banten', density: 1329 },
    { name: 'DI Yogyakarta', density: 1193 },
    { name: 'Jawa Tengah', density: 1104 },
    { name: 'Jawa Timur', density: 870 },
  ],
};

// PDB atas dasar harga berlaku (Rp triliun) dan pertumbuhan (% yoy), BPS.
export const GDP = {
  nominal: 22139.0,
  growth: 5.03,
  perCapitaRp: 78.62,
  perCapitaUsd: 4960.33,
  nominalSeries: [
    { year: 2015, value: 11526.3 },
    { year: 2016, value: 12401.7 },
    { year: 2017, value: 13588.8 },
    { year: 2018, value: 14838.8 },
    { year: 2019, value: 15832.7 },
    { year: 2020, value: 15443.4 },
    { year: 2021, value: 16976.7 },
    { year: 2022, value: 19588.4 },
    { year: 2023, value: 20892.4 },
    { year: 2024, value: 22139.0 },
  ],
  growthSeries: [
    { year: 2015, value: 4.88 },
    { year: 2016, value: 5.03 },
    { year: 2017, value: 5.07 },
    { year: 2018, value: 5.17 },
    { year: 2019, value: 5.02 },
    { year: 2020, value: -2.07 },
    { year: 2021, value: 3.7 },
    { year: 2022, value: 5.31 },
    { year: 2023, value: 5.05 },
    { year: 2024, value: 5.03 },
  ],
};

// Perdagangan luar negeri (miliar US$), BPS.
export const TRADE = {
  exports: 264.7,
  imports: 233.66,
  surplus: 31.04,
  series: [
    { year: 2020, exports: 163.19, imports: 141.57 },
    { year: 2021, exports: 231.61, imports: 196.19 },
    { year: 2022, exports: 291.9, imports: 237.52 },
    { year: 2023, exports: 258.82, imports: 221.89 },
    { year: 2024, exports: 264.7, imports: 233.66 },
  ],
};

// Inflasi Desember yoy (%), BPS.
export const INFLATION = {
  decYoy: 1.57,
  series: [
    { year: 2020, value: 1.68 },
    { year: 2021, value: 1.87 },
    { year: 2022, value: 5.51 },
    { year: 2023, value: 2.61 },
    { year: 2024, value: 1.57 },
  ],
};

// Ketenagakerjaan, Sakernas Agustus 2024, BPS.
export const LABOR = {
  tpt: 4.91,
  laborForce: 152.11,
  employed: 144.64,
  unemployed: 7.47,
  tpak: 70.63,
  tptSeries: [
    { year: 2020, value: 7.07 },
    { year: 2021, value: 6.49 },
    { year: 2022, value: 5.86 },
    { year: 2023, value: 5.32 },
    { year: 2024, value: 4.91 },
  ],
};

// Kemiskinan September (%), BPS. Jumlah penduduk miskin Sep 2024: 24,06 juta.
export const POVERTY = {
  rate: 8.57,
  count: 24.06,
  series: [
    { year: 2020, value: 10.19 },
    { year: 2021, value: 9.71 },
    { year: 2022, value: 9.57 },
    { year: 2023, value: 9.36 },
    { year: 2024, value: 8.57 },
  ],
};

// Indeks Pembangunan Manusia, BPS. Komponen 2024: UHH 74,15 tahun,
// HLS 13,21 tahun, RLS 8,85 tahun, pengeluaran per kapita Rp12.341 ribu.
export const HDI = {
  value: 75.02,
  category: 'Tinggi',
  uhh: 74.15,
  hls: 13.21,
  rls: 8.85,
  expenditure: 12.341,
  series: [
    { year: 2020, value: 72.81 },
    { year: 2021, value: 73.16 },
    { year: 2022, value: 73.77 },
    { year: 2023, value: 74.39 },
    { year: 2024, value: 75.02 },
  ],
};

// Rasio Gini September 2024, BPS.
export const GINI = { value: 0.379, year: 2024, period: 'September' };

// Rilis BPS yang dipakai situs ini (bulan rilis, bukan tanggal, supaya aman).
export const RELEASES = [
  { title: 'Pertumbuhan Ekonomi Indonesia 2024', detail: 'PDB tumbuh 5,03% (c-to-c)', when: 'Februari 2025' },
  { title: 'Indeks Pembangunan Manusia 2024', detail: 'IPM 75,02, kategori tinggi', when: 'November 2024' },
  { title: 'Tingkat Pengangguran Terbuka, Agustus 2024', detail: 'TPT 4,91%', when: 'November 2024' },
  { title: 'Profil Kemiskinan, September 2024', detail: '8,57% penduduk miskin', when: 'Januari 2025' },
  { title: 'Perkembangan Inflasi, Desember 2024', detail: 'Inflasi yoy 1,57%', when: 'Januari 2025' },
  { title: 'Perkembangan Ekspor dan Impor, Desember 2024', detail: 'Surplus US$31,04 miliar setahun', when: 'Januari 2025' },
];
