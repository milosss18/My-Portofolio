import type { SkillGroup } from '../types/content';

/**
 * 5 grup tanpa skill level (FR-14). Skill yang belum punya bukti kerja hanya ada di grup
 * "learning": Cypress, Playwright, Postman, API Testing, TypeScript, CI/CD (keputusan Farhan).
 */
export const LEARNING_ONLY_SKILLS = [
  'Playwright',
  'Postman',
  'API Testing',
  'TypeScript',
  'CI/CD',
] as const;

export const skillGroups: SkillGroup[] = [
  {
    id: 'testing',
    title: { id: 'Pengujian', en: 'Testing' },
    status: 'proven',
    skills: [
      'Manual Testing',
      'Functional Testing',
      'Regression Testing',
      'End-to-End Testing',
      'SIT',
      'UAT',
      'Mobile Testing',
      'Bug Reporting',
    ],
  },
  {
    id: 'tools',
    title: { id: 'Tools', en: 'Tools' },
    status: 'proven',
    skills: [
      'GitHub',
      'Visual Studio Code',
      'NetBeans',
      'Jira',
      'Microsoft Excel',
      'Microsoft Word',
    ],
  },
  {
    id: 'languages',
    title: { id: 'Bahasa dan database', en: 'Languages and databases' },
    status: 'proven',
    skills: ['Java', 'JavaScript', 'MySQL'],
  },
  {
    id: 'learning',
    title: { id: 'Dasar, sedang dipelajari', en: 'Basics, currently learning' },
    status: 'learning',
    skills: ['Cypress', ...LEARNING_ONLY_SKILLS],
  },
  {
    id: 'soft',
    title: { id: 'Soft skill', en: 'Soft skills' },
    status: 'proven',
    skills: [
      { id: 'Berpikir kritis', en: 'Critical thinking' },
      { id: 'Berpikir analitis', en: 'Analytical thinking' },
      { id: 'Etos kerja', en: 'Work ethic' },
      { id: 'Kerja sama tim', en: 'Teamwork' },
    ],
  },
];
