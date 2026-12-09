# Portfolio Farhan Ikmal

Website portfolio dua bahasa (ID/EN) untuk Farhan Ikmal, Junior Quality Assurance Tester di Jakarta.
Single-page application statis: Vite + React + TypeScript + React Router, deploy ke Vercel.

Dokumen rujukan: Phase 1 (audit), Phase 2 (SRS), Phase 3 (desain), Phase 4 (arsitektur).

## Menjalankan

Butuh Node 20.19 atau lebih baru (disarankan Node 22 LTS, lihat `.nvmrc`).

```bash
npm install      # membuat package-lock.json dan memasang semua package
npm run dev      # dev server di http://localhost:5173
```

## Script

| Script              | Isi                                                        | Gerbang sebelum deploy |
| ------------------- | ---------------------------------------------------------- | ---------------------- |
| `npm run dev`       | Dev server Vite                                            | —                      |
| `npm run lint`      | ESLint, termasuk aturan aksesibilitas jsx-a11y             | 0 error                |
| `npm run typecheck` | `tsc --noEmit` mode strict untuk `src/` dan `cypress/`     | 0 error                |
| `npm run test`      | Vitest: unit test dan test komponen                        | Semua lulus            |
| `npm run e2e`       | Build, lalu Cypress headless pada `vite preview` port 4173 | Semua lulus            |
| `npm run build`     | Type check lalu `vite build` ke `dist/`                    | Berhasil               |
| `npm run verify`    | lint + test + e2e (e2e sudah termasuk typecheck dan build) | —                      |
| `npm run e2e:open`  | Cypress interaktif (jalankan `npm run preview:e2e` dulu)   | —                      |
| `npm run format`    | Prettier                                                   | —                      |

## Struktur

```
public/            favicon, robots.txt, images/ (foto profil); nanti resume/ (PDF CV) dan images/evidence/
src/
  components/
    common/        komponen kecil, hanya menerima props: Button, StatusBadge, ScenarioGrid,
                   ResultsTable, FactList, BugReportEntry, TestCaseEntry, EvidenceGallery, ...
    layout/        Layout, SiteHeader, LanguageToggle, ThemeToggle, SkipLink,
                   SiteFooter, BackToTop
    sections/home/ section beranda: Hero, AboutSection, Capabilities, CaseStudyHighlight, ProjectsSection,
                   ExperienceSection, SkillsSection, ContactSection
  context/         LanguageContext, ThemeContext
  data/            semua konten dan angka, dua bahasa: profile, caseStudies, projects,
                   experience, skills, numbers
  hooks/           useLanguage, useLocalized, useTheme, useDocumentMeta, useActiveNav
  i18n/            teks antarmuka; en.ts wajib punya key yang sama dengan id.ts
  pages/           HomePage, CaseStudyPage, ProjectPage, NotFoundPage
  routes/          AppRoutes.tsx
  styles/          tokens.css (design token dua tema), global.css
  types/           content.ts
  utils/           localize.ts, results.ts, storage.ts
cypress/e2e/       navigation, preferences, accessibility, content
```

Aturan import: hanya `pages/` dan `components/layout/` yang meng-import dari `data/`.
Konten baru ditulis di `data/`, teks antarmuka di `i18n/`. Elemen interaktif utama memakai
`data-testid` yang stabil (misalnya `cv-download`, `lang-toggle`, `theme-toggle`, `header-bar`).

Angka hanya ditulis sekali, di baris tabel `data/caseStudies.ts` dan hasil run `data/projects.ts`.
Total (321, 292, 29, 165, 156, 20, 23) dihitung di `data/numbers.ts`, lalu mengisi penanda
`{nama}` di teks, misalnya `{total} skenario dieksekusi`. Unit test gagal bila ada penanda
yang tidak terisi atau bila jumlahnya berubah tanpa sengaja.

## Route

| Route               | Halaman       |
| ------------------- | ------------- |
| `/`                 | HomePage      |
| `*`                 | NotFoundPage  |

`vercel.json` mengarahkan semua path yang bukan file ke `index.html`, jadi route bisa dibuka langsung.

## CV

`public/resume/CV-Farhan-Ikmal-ID.pdf` dan `CV-Farhan-Ikmal-EN.pdf` dibuat oleh
`python3 tools/cv/build_cv.py` (butuh Google Chrome). Isinya disalin dari `src/data`; bila data
portofolio berubah, perbarui teks di skrip itu lalu jalankan ulang.

## Materi yang menyusul

- Screenshot evidence yang sudah disamarkan di `public/images/evidence/`, lalu isi `evidence`
  (dan `cover` untuk kartu proyek di beranda) di `src/data/caseStudies.ts` dan
  `src/data/projects.ts`. Selama kosong, galeri dan gambar kartu tidak tampil.
- `public/og-image.png` (1200×630), og:image, og:url, dan canonical di `index.html`, setelah
  alamat Vercel tersedia.
- Teks bahasa Inggris yang baru ditulis di rebuild ini (judul hero, pitch, judul section,
  ringkasan studi kasus) perlu dibaca ulang Farhan sebelum rilis. Sisanya memakai terjemahan
  situs lama.

## Catatan Cypress di terminal VSCode

Bila `npm run e2e` gagal dengan `bad option: --no-sandbox`, shell-nya mewarisi
`ELECTRON_RUN_AS_NODE=1` dari VSCode. Jalankan `env -u ELECTRON_RUN_AS_NODE npm run e2e`.
