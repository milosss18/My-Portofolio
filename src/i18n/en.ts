import type { TranslationKey } from './id';

/** Key yang kurang atau berlebih dibanding id.ts membuat type check gagal (NFR-11). */
export const en: Record<TranslationKey, string> = {
  'skip.toContent': 'Skip to content',

  'nav.label': 'Main navigation',
  'menu.open': 'Open menu',
  'menu.close': 'Close menu',
  'menu.label': 'Menu',
  'nav.about': 'About me',
  'nav.results': 'Results',
  'nav.projects': 'Projects',
  'nav.experience': 'Experience',
  'nav.skills': 'Skills',
  'nav.contact': 'Contact',

  'lang.toEn': 'ID, switch language to English',
  'lang.toId': 'EN, switch language to Indonesian',
  'theme.toLight': 'Switch to light theme',
  'theme.toDark': 'Switch to dark theme',
  backToTop: 'Back to top',

  'cv.download': 'Download CV',
  'cv.downloadHint': '(PDF, English)',
  'cta.contact': 'Contact me',

  'status.passed': 'Passed',
  'status.failed': 'Failed',
  'status.blocked': 'Blocked',
  'priority.low': 'Priority: Low',
  'priority.medium': 'Priority: Medium',
  'priority.high': 'Priority: High',
  'priority.critical': 'Priority: Critical',

  'capabilities.title': 'Three things I do',
  'capabilities.accent': 'with the evidence.',
  'capabilities.context':
    'Manual testing and bug reporting come from QA Freelance work for a client, an industrial machinery distributor (client name kept confidential). Automation comes from a practice project.',
  'capabilities.proof': 'See the evidence',
  'capabilities.manual.unit': 'scenarios executed',
  'capabilities.bug.unit': 'bug list items logged',
  'capabilities.automation.unit': 'Cypress tests, practice project',
  'capabilities.manual.title': 'Manual and SIT testing',
  'capabilities.manual.body':
    'Positive, negative, and edge case scenarios derived from requirements, for a user web and a CMS that are connected to each other.',
  'capabilities.bug.title': 'Bug reporting',
  'capabilities.bug.body':
    'Title, reproduction steps, priority, and screenshot evidence, logged in the desktop and mobile bug lists.',
  'capabilities.automation.title': 'Automation, learning stage',
  'capabilities.automation.body':
    'End-to-end scripts for the OrangeHRM demo site across {specs} specs, latest run in headless mode.',
  'terminal.userWeb': 'user web',
  'terminal.cmsPages': '{cmsPages} pages',
  'terminal.retest': 'Retest',
  'terminal.retry': '({count} retry)',

  'results.label': 'Test execution results',
  'results.headline': '{positive} positive scenarios, {negative} negative scenarios',
  'results.finalStatus':
    'Final status: {passed} Passed and {failed} Failed, after fixes for the findings were retested.',
  'results.sit': 'User web (SIT)',
  'results.cms': 'CMS, {cmsPages} pages',
  'results.split': '{positive} positive, {negative} negative',
  'results.legend':
    'One square per scenario. Filled square = positive, outlined square = negative.',

  'project.kind.practice': 'Practice project',
  'project.kind.team': 'Internship team project',
  'project.inProgress': 'in progress',
  'project.detail': 'Project details',
  'project.repoShort': 'Repo on GitHub',
  'project.repo': 'View repo on GitHub',
  'project.run.title': 'Latest run',
  'project.run.summary': 'Headless mode. {passed} of {tests} tests passed.',
  'project.coverage': 'Script coverage',
  'project.coverage.inProgress': 'in progress',
  'project.techniques': 'Techniques used',
  'project.contributions': 'My contribution',
  'project.note': 'Note',

  'experience.at': 'at',

  'caseStudy.context': 'Context and role',
  'caseStudy.scope': 'Scope',
  'caseStudy.inScope': 'In my scope',
  'caseStudy.outOfScope': 'Outside my scope',
  'caseStudy.method': 'How to read the numbers on this page',
  'caseStudy.sit.title': 'User web SIT',
  'caseStudy.sit.summary': '{count} scenarios across {groups} features, {failed} failed.',
  'caseStudy.cms.title': 'CMS functional testing',
  'caseStudy.cms.summary': '{count} scenarios across {groups} pages, {failed} failed.',
  'caseStudy.bugs.title': 'Bug report examples',
  'caseStudy.bugs.desktop': 'Desktop',
  'caseStudy.bugs.mobile': 'Mobile, 390 px width',
  'caseStudy.areas': 'Areas tested',
  'caseStudy.testCases.title': 'Test case examples',

  'table.feature': 'Feature',
  'table.cmsPage': 'CMS page',
  'table.positive': 'Positive',
  'table.negative': 'Negative',
  'table.total': 'Total',
  'table.passed': 'Passed',
  'table.failed': 'Failed',
  'table.spec': 'Spec',
  'table.tests': 'Tests',
  'table.passedTests': 'Passed',
  'table.note': 'Notes',

  'bug.steps': 'Steps to reproduce',
  'bug.evidence': 'Screenshot evidence (anonymized)',
  'testCase.goal': 'Purpose',
  'testCase.data': 'Test data',
  'testCase.steps': 'Steps',
  'testCase.expected': 'Expected result',

  'evidence.title': 'Screenshot evidence',
  'evidence.body': 'Anonymized screenshots. Click to enlarge.',
  'skills.count': '{count} skills',
  'evidence.projectTitle': 'Application screens',
  'evidence.projectBody': 'Screenshots of the application with sample data. Click to enlarge.',
  'evidence.enlarge': 'Enlarge image',
  'evidence.close': 'Close',

  'link.newTab': '(opens in a new tab)',

  'footer.updated': 'Updated {month}',
  'footer.title': 'Need a QA tester?',
  'footer.accent': "Let's talk.",
  'footer.body':
    'Open to full-time and freelance roles. Tell me briefly what needs testing by email or WhatsApp.',
  'footer.email': 'Send an email',
  'footer.whatsapp': 'Chat on WhatsApp',
  'footer.time': "It's {time} in Jakarta (UTC+7)",
  'footer.contactLabel': 'Contact',

  'notFound.title': 'Page not found',
  'notFound.body':
    'The address you opened does not exist on this website. The link may be mistyped, or the page may have moved.',
  'notFound.expectedLabel': 'Expected result',
  'notFound.expected': 'Page {path} opens',
  'notFound.actualLabel': 'Actual result',
  'notFound.actual': 'Page not found (404)',
  'notFound.backHome': 'Back to home',

  'meta.home.title': 'Farhan Ikmal — Junior Quality Assurance Tester',
  'meta.home.description':
    'Portfolio of Farhan Ikmal, Junior Quality Assurance Tester in Jakarta: a web and CMS testing case study, bug reports, test cases, and a Cypress automation project.',
  'meta.notFound.title': 'Page not found — Farhan Ikmal',
};
