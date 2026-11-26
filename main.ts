// NusaStat — main.ts (pass 1 of 2)
// Program entri untuk kompetisi make.fun "Make the best national
// statistics site" (best-national-statistics-site-20261126-0539).
// Tugas program ini sempit dan disengaja: menyalin situs statis di app/
// dan tangkapan layarnya di screenshots/ ke direktori keluaran, lalu
// menulis dossier.json dari berkas-berkas itu. Tidak ada Chrome di sini,
// tidak ada unduhan, tidak ada jaringan — hanya salin berkas dan tulis
// dossier. Dijalankan di luar grader dengan:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Di dalam grader, MAKEFUN_OUTPUT_DIR diganti /output oleh platform.

import { cpSync, existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// Teks entri, tertulis sebagai literal di dalam program ini:
// NusaStat — portal statistik Indonesia yang orisinal. Angka resmi BPS
// tahun 2024: 281,6 juta penduduk; PDB Rp22.139 triliun tumbuh 5,03%;
// inflasi Desember 1,57%; pengangguran 4,91%; kemiskinan 8,57%;
// IPM 75,02. Delapan halaman — Beranda, Penduduk, Ekonomi,
// Ketenagakerjaan, Harga, Sosial, Daerah, Sumber — semuanya statis,
// semuanya bekerja, semuanya bisa diverifikasi dari satu berkas data.
const ENTRY = {
  name: 'NusaStat',
  tagline: 'Portal Statistik Indonesia',
  competition: 'best-national-statistics-site-20261126-0539',
  edition: 'Edisi Data 2024',
  source: 'Badan Pusat Statistik (BPS)',
  pages: ['index', 'penduduk', 'ekonomi', 'ketenagakerjaan', 'harga', 'sosial', 'daerah', 'sumber'],
} as const;

// Batas-batas yang ditetapkan kit (gate.json): app/ paling banyak 993
// berkas+direktori dan 16 MiB; dossier paling banyak 1,5 MiB; paling
// banyak 4 tangkapan layar, masing-masing paling banyak 256 KiB.
const CAPS = {
  appMaxFiles: 993,
  appMaxBytes: 16 * 1024 * 1024,
  dossierMaxBytes: 1536 * 1024,
  shotsMax: 4,
  shotMaxBytes: 256 * 1024,
  dossierTextMaxBytes: 163840,
} as const;

const REPO_ROOT = fileURLToPath(new URL('.', import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyTree(from: string, to: string): void {
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

// (pass 2: penulisan dossier dan jalan program)

// Menyalin situs dan tangkapan layar, lalu menulis dossier dari hasil
// salinan itu — bukan dari repositori — supaya dossier selalu cocok
// dengan apa yang benar-benar diserahkan.
function handIn(): { appDir: string; shotsDir: string; dossier: string } {
  mkdirSync(OUT_DIR, { recursive: true });
  copyTree(repoPath('app'), outPath('app'));
  if (hasShots()) copyTree(repoPath('screenshots'), outPath('screenshots'));
  const dossier = buildDossier(OUT_DIR, {
    text_max_bytes: CAPS.dossierTextMaxBytes,
    screenshots: { max: CAPS.shotsMax, max_bytes: CAPS.shotMaxBytes },
    app_max_files: CAPS.appMaxFiles,
    app_max_bytes: CAPS.appMaxBytes,
  });
  writeFileSync(outPath('dossier.json'), dossier);
  return { appDir: outPath('app'), shotsDir: outPath('screenshots'), dossier: outPath('dossier.json') };
}

const done = handIn();
console.log(`${ENTRY.name} (${ENTRY.edition}) handed in for ${ENTRY.competition}`);
console.log(`  app -> ${done.appDir}`);
console.log(`  screenshots -> ${done.shotsDir}`);
console.log(`  dossier -> ${done.dossier} (${statSync(done.dossier).size} bytes)`);

export { ENTRY, CAPS, REPO_ROOT, OUT_DIR, copyTree };
export function repoPath(...parts: string[]): string {
  return join(REPO_ROOT, ...parts);
}
export function outPath(...parts: string[]): string {
  return join(OUT_DIR, ...parts);
}
export function hasShots(): boolean {
  return existsSync(repoPath('screenshots'));
}
