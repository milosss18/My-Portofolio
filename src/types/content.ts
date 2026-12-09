export type Lang = 'id' | 'en';
export type Localized = Record<Lang, string>; // { id: '...', en: '...' }
export type TestStatus = 'passed' | 'failed' | 'blocked';
export type Priority = 'low' | 'medium' | 'high' | 'critical';

/**
 * Teks konten boleh memuat penanda {nama} untuk angka yang dihitung dari data
 * (lihat utils/results.ts), supaya setiap angka hanya ditulis sekali (NFR-10).
 */

export interface Fact {
  label: Localized;
  value: Localized;
}

export interface ContactChannel {
  id: 'email' | 'whatsapp' | 'linkedin' | 'github' | 'instagram';
  /** Nama kanal, misalnya "Email" atau "GitHub". */
  label: string;
  /** Alamat atau nama akun yang tampil di bawah nama kanal. */
  detail: string | Localized;
  href: string;
}

export interface Profile {
  name: string;
  role: Localized;
  location: Localized;
  /** Judul hero dua gaya: bagian tebal, lalu bagian italic tipis. */
  headline: { strong: Localized; light: Localized };
  pitch: Localized; // maksimal 40 kata (FR-04)
  /**
   * Section "Tentang saya": judul dua gaya, paragraf, dan baris fakta.
   * Di paragraf, teks di antara ** ** ditampilkan tebal.
   */
  about: {
    headline: { strong: Localized; light: Localized };
    paragraphs: Localized[];
    facts: Fact[];
  };
  photo: { src: string; alt: Localized; width: number; height: number };
  facts: Fact[];
  contacts: ContactChannel[];
  cv: Record<Lang, string | null>; // null = tombol Download CV tidak dirender
  updated: string; // 'YYYY-MM'
  sourceRepoUrl: string;
}

export interface ResultRow {
  label: Localized;
  positive: number;
  negative: number;
  passed: number;
  failed: number; // total = positive + negative, dihitung
}

export interface BugReport {
  id: string; // 'BUG-43'
  platform: 'desktop' | 'mobile';
  status: TestStatus;
  priority?: Priority;
  area?: Localized;
  title: Localized;
  impact: Localized;
  steps?: Localized[];
  /** Screenshot yang sudah disamarkan: saat bug terjadi dan setelah diperbaiki. */
  evidence?: Evidence[];
}

export interface TestCase {
  id: string; // 'TC-CB-30'
  status: TestStatus;
  type: Localized;
  goal: Localized;
  /** Kosong bila test case tidak memakai data uji khusus. */
  testData?: string;
  steps: Localized[];
  expected: Localized;
  /** Screenshot hasil eksekusi yang sudah disamarkan. */
  evidence?: Evidence[];
}

export interface Evidence {
  src: string; // path di public/images
  alt: Localized;
  caption: Localized;
}

export interface CaseStudy {
  slug: string;
  title: Localized;
  /** Judul di beranda, tanpa kata "Studi kasus". */
  shortTitle: Localized;
  titleAccent: Localized;
  summary: Localized;
  /** Ringkasan dan butir sorotan untuk beranda. */
  teaser: Localized;
  highlights: Localized[];
  facts: Fact[];
  context: Localized[];
  inScope: Localized[];
  outOfScope: Localized[];
  methodNotes: Localized[];
  sitResults: ResultRow[];
  sitNote: Localized;
  cmsResults: ResultRow[];
  bugListCount: { desktop: number; mobile: number };
  bugIntro: Localized;
  bugReports: BugReport[];
  /** ID bug report yang dipakai sebagai contoh di beranda. */
  featuredBugId: string;
  testCaseIntro: Localized;
  testCases: TestCase[];
  testedAreas: Localized[];
  evidence: Evidence[]; // kosong = galeri tidak dirender
}

export interface RunResult {
  spec: string;
  total: number;
  passed: number;
  retries?: number;
  note?: Localized;
}

export interface Project {
  slug: string;
  kind: 'practice' | 'team';
  inProgress: boolean;
  title: Localized;
  titleAccent: Localized;
  summary: Localized;
  tech: string[];
  repoUrl: string;
  facts: Fact[];
  runResults?: RunResult[];
  coverage?: { name: string; detail: Localized; inProgress?: boolean }[];
  contributions?: Localized[];
  techniques?: Localized[];
  note?: Localized; // catatan kerangka tutorial untuk IT Helpdesk
  cover?: Pick<Evidence, 'src' | 'alt'>; // gambar kartu proyek di beranda; tanpa ini kartu tampil tanpa gambar
  evidence: Evidence[];
}

export interface Experience {
  id: string;
  kind: 'work' | 'education';
  years: string; // kolom tahun di timeline
  role: Localized;
  organization: string;
  period: Localized;
  summary?: Localized;
  highlights: Localized[];
  skills: string[];
}

export interface SkillGroup {
  id: string;
  title: Localized;
  status: 'proven' | 'learning'; // garis penuh atau putus-putus
  skills: (string | Localized)[];
  evidence?: { prefix: Localized; label: Localized; to: string };
}
