import { caseStudyNumbers, projectNumbers } from '../utils/results';
import { featuredCaseStudy } from './caseStudies';
import { automationProject } from './projects';

/**
 * Semua angka yang muncul di teks (321, 292, 29, 165, 156, 20, 23, ...) dihitung dari data
 * di sini, lalu dipakai untuk mengisi penanda {nama} di teks konten dan teks antarmuka.
 */
export const contentNumbers: Record<string, number> = {
  ...caseStudyNumbers(featuredCaseStudy),
  ...projectNumbers(automationProject),
};
