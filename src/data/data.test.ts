import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { Localized } from '../types/content';
import { interpolate } from '../utils/localize';
import { rowTotal, sumRows } from '../utils/results';
import { caseStudies, featuredCaseStudy } from './caseStudies';
import { experiences } from './experience';
import { contentNumbers } from './numbers';
import { profile } from './profile';
import { automationProject, projects } from './projects';
import { LEARNING_ONLY_SKILLS, skillGroups } from './skills';

const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const ALL_CONTENT = { caseStudies, experiences, profile, projects, skillGroups };

/** Mengumpulkan semua teks dua bahasa ({ id, en }) di dalam data. */
function collectLocalized(value: unknown, found: Localized[] = []): Localized[] {
  if (Array.isArray(value)) {
    for (const item of value) collectLocalized(item, found);
  } else if (value && typeof value === 'object') {
    const record = value as Record<string, unknown>;
    const keys = Object.keys(record);
    if (keys.length === 2 && typeof record.id === 'string' && typeof record.en === 'string') {
      found.push(record as unknown as Localized);
    } else {
      for (const key of keys) collectLocalized(record[key], found);
    }
  }
  return found;
}

describe('integritas data', () => {
  it('slug unik dan aman untuk URL', () => {
    const slugs = [...caseStudies, ...projects].map((item) => item.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(SLUG_PATTERN);
  });

  it('route yang dijanjikan di dokumen arsitektur tersedia', () => {
    expect(caseStudies.map((c) => c.slug)).toEqual(['qa-freelance']);
    expect(projects.map((p) => p.slug)).toEqual(['cypress-orangehrm', 'it-helpdesk']);
  });

  it('link repo memakai HTTPS ke GitHub milosss18', () => {
    for (const url of [profile.sourceRepoUrl, ...projects.map((p) => p.repoUrl)]) {
      expect(url).toMatch(/^https:\/\/github\.com\/milosss18\/[\w.-]+$/);
    }
  });

  it('path CV, bila diisi, menunjuk ke PDF di /resume/', () => {
    for (const path of Object.values(profile.cv)) {
      if (path !== null) expect(path).toMatch(/^\/resume\/CV-Farhan-Ikmal-(ID|EN)\.pdf$/);
    }
  });
});

describe('angka hasil uji (FR-05, FR-07)', () => {
  const sit = sumRows(featuredCaseStudy.sitResults);
  const cms = sumRows(featuredCaseStudy.cmsResults);

  it('SIT: 4 fitur, 142 positif + 23 negatif = 165, semuanya Passed', () => {
    expect(featuredCaseStudy.sitResults).toHaveLength(4);
    expect(sit).toEqual({ positive: 142, negative: 23, total: 165, passed: 165, failed: 0 });
  });

  it('CMS: 9 halaman, 150 positif + 6 negatif = 156, semuanya Passed', () => {
    expect(featuredCaseStudy.cmsResults).toHaveLength(9);
    expect(cms).toEqual({ positive: 150, negative: 6, total: 156, passed: 156, failed: 0 });
  });

  it('total 321 skenario: 292 positif dan 29 negatif', () => {
    expect(contentNumbers.total).toBe(321);
    expect(contentNumbers.positive).toBe(292);
    expect(contentNumbers.negative).toBe(29);
    expect(contentNumbers.passed).toBe(321);
    expect(contentNumbers.failed).toBe(0);
  });

  it('setiap baris: passed + failed = positif + negatif', () => {
    for (const row of [...featuredCaseStudy.sitResults, ...featuredCaseStudy.cmsResults]) {
      expect(row.passed + row.failed, row.label.id).toBe(rowTotal(row));
    }
  });

  it('bug list berjumlah 20: 13 desktop dan 7 mobile', () => {
    expect(featuredCaseStudy.bugListCount).toEqual({ desktop: 13, mobile: 7 });
    expect(contentNumbers.bugs).toBe(20);
  });

  it('run Cypress: 23 test dalam 3 spec, semuanya lulus', () => {
    expect(contentNumbers.tests).toBe(23);
    expect(contentNumbers.testsPassed).toBe(23);
    expect(contentNumbers.specs).toBe(3);
    expect(automationProject.slug).toBe('cypress-orangehrm');
  });
});

describe('bug report dan test case (FR-08, FR-09)', () => {
  it('8 contoh bug report dengan ID BUG-xx yang unik; 5 desktop dan 3 mobile', () => {
    const { bugReports } = featuredCaseStudy;
    expect(bugReports).toHaveLength(8);
    expect(new Set(bugReports.map((bug) => bug.id)).size).toBe(8);
    for (const bug of bugReports) expect(bug.id).toMatch(/^BUG-\d{2}$/);
    expect(bugReports.filter((bug) => bug.platform === 'desktop')).toHaveLength(5);
    expect(bugReports.filter((bug) => bug.platform === 'mobile')).toHaveLength(3);
  });

  it('bukti screenshot bug: file ada di public/images/studi-kasus dan namanya diawali ID bug', () => {
    const withEvidence = featuredCaseStudy.bugReports.filter((bug) => bug.evidence?.length);
    expect(withEvidence.length).toBeGreaterThan(0);
    for (const bug of withEvidence) {
      for (const item of bug.evidence ?? []) {
        expect(item.src.startsWith(`/images/studi-kasus/${bug.id.toLowerCase()}-`)).toBe(true);
        expect(existsSync(`public${item.src}`)).toBe(true);
      }
    }
  });

  it('bug contoh di beranda ada di data dan punya prioritas serta langkah reproduksi', () => {
    const featured = featuredCaseStudy.bugReports.find(
      (bug) => bug.id === featuredCaseStudy.featuredBugId,
    );
    expect(featured?.priority).toBeDefined();
    expect(featured?.steps?.length).toBeGreaterThan(0);
  });

  it('5 contoh test case dengan ID TC-xx-nn, langkah, dan bukti yang filenya ada', () => {
    const { testCases } = featuredCaseStudy;
    expect(testCases.map((testCase) => testCase.id)).toEqual([
      'TC-COMPAR-014',
      'TC-COMPAR-016',
      'TC-COMPAR-011',
      'TC-CB-30',
      'TC-CB-31',
    ]);
    for (const testCase of testCases) {
      expect(testCase.id).toMatch(/^TC-[A-Z]+-\d{2,3}$/);
      expect(testCase.steps.length).toBeGreaterThan(0);
      expect(testCase.evidence?.length).toBeGreaterThan(0);
      for (const item of testCase.evidence ?? []) {
        expect(item.src.startsWith(`/images/studi-kasus/${testCase.id.toLowerCase()}`)).toBe(true);
        expect(existsSync(`public${item.src}`)).toBe(true);
      }
    }
  });
});

describe('aturan konten (Phase 2)', () => {
  it('skill tanpa bukti hanya ada di grup "sedang dipelajari" (FR-14, AC-12)', () => {
    expect(skillGroups).toHaveLength(5);
    for (const group of skillGroups) {
      const names = group.skills.map((skill) => (typeof skill === 'string' ? skill : skill.en));
      for (const skill of LEARNING_ONLY_SKILLS) {
        expect(names.includes(skill), `${skill} di grup ${group.id}`).toBe(
          group.status === 'learning',
        );
      }
    }
  });

  it('pitch hero maksimal 40 kata di kedua bahasa (FR-04)', () => {
    for (const pitch of Object.values(profile.pitch)) {
      expect(pitch.split(/\s+/).length).toBeLessThanOrEqual(40);
    }
  });

  it('5 kanal kontak; kanal selain email memakai HTTPS (FR-16)', () => {
    expect(profile.contacts.map((channel) => channel.id)).toEqual([
      'email',
      'whatsapp',
      'linkedin',
      'github',
      'instagram',
    ]);
    for (const channel of profile.contacts) {
      expect(channel.href).toMatch(channel.id === 'email' ? /^mailto:/ : /^https:\/\//);
    }
  });

  it('teks dua bahasa terisi, tanpa placeholder kurung siku, dan semua penanda {nama} terisi', () => {
    const texts = collectLocalized(ALL_CONTENT);
    expect(texts.length).toBeGreaterThan(100);
    for (const text of texts) {
      for (const value of [text.id, text.en]) {
        expect(value.trim(), JSON.stringify(text)).not.toBe('');
        expect(value, value).not.toMatch(/^\[.*\]$/);
        expect(interpolate(value, contentNumbers), value).not.toMatch(/\{\w+\}/);
      }
    }
  });
});
