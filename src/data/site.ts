/**
 * Single source of truth for the site's identity and page registry.
 *
 * Everything that needs to know "which pages exist and in what order" reads
 * from here: the foldable sidebar, the footer, the prev/next pager, the search
 * index seed, the alert-details strip under each page title and
 * src/pages/sitemap.xml.ts. Site-wide strings — the name, the exam, the
 * skills-measured revision, the repository, the official links, the storage
 * prefix — live here too, so no component has them typed in by hand.
 *
 * Adding a page is one entry in PAGES plus one file in src/pages/.
 */

const EXAM = 'GH-500';
const REPO_NAME = 'gh-500-study-notes';
const OWNER = 'marcogrimaldi29';

export const SITE = {
  /** The wordmark. Shown in full at every width — never abbreviated. */
  name: `${EXAM} Study Notes`,
  exam: EXAM,
  examTitle: 'GitHub Advanced Security',
  certification: 'GitHub Advanced Security',
  course: 'GH-500T00-A',
  courseTitle: 'GitHub Advanced Security',
  /** The skills-measured revision these notes are written against. */
  skillsMeasured: 'July 2026',
  /** When the moving targets (product packaging, previews, action majors…) were last checked. */
  checked: '30 November 2026',
  origin: 'https://marcogrimaldi29.com',
  /** Also the base path the site is served under (see astro.config.mjs). */
  repoName: REPO_NAME,
  repo: `https://github.com/${OWNER}/${REPO_NAME}`,
  issues: `https://github.com/${OWNER}/${REPO_NAME}/issues`,
  /** Prefix for localStorage keys and custom DOM events. */
  storagePrefix: 'gh500',
  /** The largest weighting any skill can carry; the home page's bars are drawn to scale against it. */
  maxWeight: 20,
  /** The exam's own facts, from the certification page — shown in "Exam at a glance". */
  facts: {
    minutes: 100,
    passing: 700,
    validity: '2 yrs',
    retake: '24 h',
  },
  /** Labels in the home page hero. */
  heroLabels: [
    { text: 'Intermediate Level', color: 'blue' },
    { text: 'GitHub Advanced Security', color: 'purple' },
    { text: 'DevSecOps', color: 'green' },
    { text: 'Secrets · Dependencies · Code', color: 'orange' },
  ],
  /** Tokens for the faint "code rain" background: the vocabulary a candidate must recognise. */
  codeRain: [
    'push protection', 'secret_scanning', 'security-events: write', 'codeql-action', 'security-extended',
    'SARIF', 'dependabot.yml', 'GHSA', 'CVE', 'CWE-79', 'EPSS', 'SBOM', 'Copilot Autofix', 'bypass',
    'GH013', 'paths-ignore', 'upload-sarif', 'package-ecosystem', 'fail-on-severity', 'allow-licenses',
    'security-and-quality', 'build-mode: none', 'query-filters', 'CVSS', 'SPDX', 'validity check',
    'custom pattern', 'campaign', 'ruleset', 'security manager', 'dependency graph', 'codeql database analyze',
    'groups:', 'cooldown', 'open-pull-requests-limit', 'secret_scanning.yml', 'runAutomationDetails',
  ],
  author: {
    name: 'Marco Grimaldi',
    role: 'Cloud Solution Architect',
    site: 'https://marcogrimaldi29.com/',
    github: `https://github.com/${OWNER}`,
    linkedin: 'https://www.linkedin.com/in/marco-grimaldi29/',
  },
  /** Official material, listed in the footer and linked from the home page. */
  resources: [
    { label: 'GH-500 study guide', href: 'https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-500' },
    { label: 'Certification page', href: 'https://learn.microsoft.com/en-us/credentials/certifications/github-advanced-security/' },
    { label: 'Course GH-500T00-A', href: 'https://learn.microsoft.com/en-us/training/courses/gh-500t00' },
    { label: 'Learning path, part 1', href: 'https://learn.microsoft.com/en-us/training/paths/github-advanced-security/' },
    { label: 'Learning path, part 2', href: 'https://learn.microsoft.com/en-us/training/paths/github-advanced-security-2/' },
    { label: 'GitHub security docs', href: 'https://docs.github.com/en/code-security' },
    { label: 'CodeQL documentation', href: 'https://codeql.github.com/docs/' },
    { label: 'GitHub Advisory Database', href: 'https://github.com/advisories' },
    { label: 'GitHub Changelog', href: 'https://github.blog/changelog/' },
    { label: 'Exam sandbox', href: 'https://ghcertdemo.starttest.com/' },
  ],
} as const;

export type PageGroup = 'start' | 'skills' | 'extras';

export interface NotePage {
  /** URL segment; '' is the home page. */
  slug: string;
  /** Full label — the study-guide name for skill pages. Used in the footer, the pager and search results. */
  label: string;
  /**
   * Condensed label for the sidebar. Carries neither the skill number nor the
   * weighting: the Counter beside it already shows the weighting, so repeating
   * either in the name reads as a duplicate. The study guide's "(formerly …)"
   * suffix stays in the full label; each page explains its rename once.
   */
  navLabel: string;
  /** Octicon shown beside the label in the rail, alone in the folded rail, on cards and in the details strip. */
  icon: string;
  /** Skill number in the official outline, for the skill pages only. */
  skill?: number;
  /** Role of a non-skill page, shown in its details strip and on its card. */
  badge: string;
  /** CSS custom property holding this page's accent colour. */
  accent: string;
  /** Card / meta description. */
  blurb: string;
  group: PageGroup;
  /** Exam weighting, for the skill pages only. */
  weight?: string;
  /** Mid-point of the weighting range, used to size the progress bars. */
  weightPct?: number;
}

export const PAGES: NotePage[] = [
  {
    slug: '',
    label: 'Home',
    navLabel: 'Home',
    icon: 'home',
    badge: 'Overview',
    accent: 'var(--s0)',
    blurb: 'Exam overview, skills weighting and how to use these notes.',
    group: 'start',
  },
  {
    slug: 'security-foundations',
    label: 'Security Foundations',
    navLabel: 'Foundations',
    icon: 'book',
    badge: 'Prerequisite',
    accent: 'var(--s0)',
    blurb:
      'The vocabulary every question assumes — CVE, CWE, GHSA, CVSS, EPSS, SARIF, SBOM, source and sink — where each feature lives in the Security and quality tab and in settings, and the renames you will meet in older material.',
    group: 'start',
  },
  {
    slug: 'skill-1-security-suites',
    label: 'Describe GitHub Security suites, features, and ecosystem',
    navLabel: 'Security suites',
    icon: 'shield',
    skill: 1,
    badge: 'Skill 1',
    accent: 'var(--s1)',
    blurb:
      'Secret Protection, Code Security and supply chain security, what is free on public repositories, the security overview, the secure SDLC, prevention-first strategy, campaigns, alert handling and who owns what.',
    group: 'skills',
    weight: '15–20%',
    weightPct: 17.5,
  },
  {
    slug: 'skill-2-secret-protection',
    label: 'Configure and use Secret Protection (formerly secret scanning)',
    navLabel: 'Secret Protection',
    icon: 'key',
    skill: 2,
    badge: 'Skill 2',
    accent: 'var(--s2)',
    blurb:
      'Enabling secret scanning, push protection for repositories and for users, validity checks, the alert lifecycle and close reasons, delegated bypass and dismissal, alert recipients, exclusions and custom patterns.',
    group: 'skills',
    weight: '15–20%',
    weightPct: 17.5,
  },
  {
    slug: 'skill-3-supply-chain',
    label: 'Configure and use supply chain security (formerly Dependabot/Dependency Review)',
    navLabel: 'Supply chain',
    icon: 'dependabot',
    skill: 3,
    badge: 'Skill 3',
    accent: 'var(--s3)',
    blurb:
      'The dependency graph and SBOMs, the Advisory Database, Dependabot alerts with EPSS, security and version updates, grouping and cooldowns, auto-triage rules, dependency review and its action, and notifications.',
    group: 'skills',
    weight: '15–20%',
    weightPct: 17.5,
  },
  {
    slug: 'skill-4-code-security',
    label: 'Configure and use Code Security (formerly Code Scanning with CodeQL)',
    navLabel: 'Code Security',
    icon: 'codescan',
    skill: 4,
    badge: 'Skill 4',
    accent: 'var(--s4)',
    blurb:
      'CodeQL against third-party tools, SARIF, default and advanced setup, matrix builds and scan frequency, dataflow paths, alert severities, Copilot Autofix, dismissal, configuration files and troubleshooting.',
    group: 'skills',
    weight: '10–15%',
    weightPct: 12.5,
  },
  {
    slug: 'skill-5-security-operations',
    label: 'Security operations: best practices, prioritization, and remediation',
    navLabel: 'Security operations',
    icon: 'checklist',
    skill: 5,
    badge: 'Skill 5',
    accent: 'var(--s5)',
    blurb:
      'CVE, CWE and advisories, end-to-end remediation, prioritising with severity, EPSS and context, campaigns and bulk triage, query suites tuned to risk, rulesets and delegated exceptions, and shifting left.',
    group: 'skills',
    weight: '15–20%',
    weightPct: 17.5,
  },
  {
    slug: 'skill-6-administration',
    label: 'GitHub Security suites administration',
    navLabel: 'Administration',
    icon: 'organization',
    skill: 6,
    badge: 'Skill 6',
    accent: 'var(--s6)',
    blurb:
      'Rolling out at enterprise, organization and repository level, GitHub Enterprise Cloud against Server, security configurations and inheritance, roles and permissions, approved CodeQL workflows and the APIs for scale.',
    group: 'skills',
    weight: '10–15%',
    weightPct: 12.5,
  },
  {
    slug: 'config-reference',
    label: 'Configuration reference',
    navLabel: 'Config reference',
    icon: 'file-code',
    badge: 'Deep dive',
    accent: 'var(--s7)',
    blurb:
      'Every file and setting the exam expects you to read cold: dependabot.yml, the CodeQL workflow and configuration file, secret_scanning.yml, the dependency review action, custom pattern fields, CodeQL CLI, REST endpoints and webhooks.',
    group: 'extras',
  },
  {
    slug: 'exam-tips',
    label: 'Exam tips & caveats',
    navLabel: 'Exam tips',
    icon: 'light-bulb',
    badge: 'Final review',
    accent: 'var(--s8)',
    blurb:
      'Key numbers and limits, renames, where the study guide, Learn and the docs disagree, commonly mistaken topics as open and fixed alerts, a scenario-to-answer table and a checklist for the night before.',
    group: 'extras',
  },
];

export const GROUP_LABELS: Record<PageGroup, string> = {
  start: 'Start here',
  skills: 'Skills measured',
  extras: 'Final review',
};

/** Pages that carry an exam weighting, in outline order. */
export const SKILL_PAGES = PAGES.filter((p) => p.group === 'skills');

export function pageBySlug(slug: string): NotePage | undefined {
  return PAGES.find((p) => p.slug === slug);
}

/** Previous / next page for the pager, skipping the home page. */
export function neighbours(slug: string) {
  const ordered = PAGES.filter((p) => p.slug !== '');
  const i = ordered.findIndex((p) => p.slug === slug);
  return { prev: i > 0 ? ordered[i - 1] : undefined, next: i >= 0 ? ordered[i + 1] : undefined };
}
