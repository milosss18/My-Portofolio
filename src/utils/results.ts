import type { CaseStudy, Priority, Project, ResultRow, TestStatus } from '../types/content';

export interface ResultTotals {
  positive: number;
  negative: number;
  total: number;
  passed: number;
  failed: number;
}

export function rowTotal(row: ResultRow): number {
  return row.positive + row.negative;
}

export function sumRows(rows: readonly ResultRow[]): ResultTotals {
  const totals: ResultTotals = { positive: 0, negative: 0, total: 0, passed: 0, failed: 0 };
  for (const row of rows) {
    totals.positive += row.positive;
    totals.negative += row.negative;
    totals.total += rowTotal(row);
    totals.passed += row.passed;
    totals.failed += row.failed;
  }
  return totals;
}

/** Angka studi kasus untuk penanda {nama} di teks. */
export function caseStudyNumbers(caseStudy: CaseStudy): Record<string, number> {
  const sit = sumRows(caseStudy.sitResults);
  const cms = sumRows(caseStudy.cmsResults);
  const { desktop, mobile } = caseStudy.bugListCount;
  return {
    total: sit.total + cms.total,
    positive: sit.positive + cms.positive,
    negative: sit.negative + cms.negative,
    passed: sit.passed + cms.passed,
    failed: sit.failed + cms.failed,
    sit: sit.total,
    sitPositive: sit.positive,
    sitNegative: sit.negative,
    sitFeatures: caseStudy.sitResults.length,
    cms: cms.total,
    cmsPositive: cms.positive,
    cmsNegative: cms.negative,
    cmsPages: caseStudy.cmsResults.length,
    bugs: desktop + mobile,
    bugsDesktop: desktop,
    bugsMobile: mobile,
    bugExamples: caseStudy.bugReports.length,
    testCaseExamples: caseStudy.testCases.length,
  };
}

/** Angka hasil run proyek automation untuk penanda {nama} di teks. */
export function projectNumbers(project: Project): Record<string, number> {
  const runs = project.runResults ?? [];
  return {
    tests: runs.reduce((sum, run) => sum + run.total, 0),
    testsPassed: runs.reduce((sum, run) => sum + run.passed, 0),
    specs: runs.length,
  };
}

export type BadgeTone = 'pass' | 'fail' | 'warn' | 'neutral';

/** Warna status selalu mengikuti arti status uji (Phase 3): hijau lulus, merah gagal, kuning tertahan. */
export function statusTone(status: TestStatus): BadgeTone {
  if (status === 'passed') return 'pass';
  return status === 'failed' ? 'fail' : 'warn';
}

export function priorityTone(priority: Priority): BadgeTone {
  if (priority === 'critical') return 'fail';
  return priority === 'low' ? 'neutral' : 'warn';
}
