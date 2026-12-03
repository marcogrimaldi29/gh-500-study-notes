# 🛡️ GH-500 Study Notes

**📖 Read them at [marcogrimaldi29.com/gh-500-study-notes](https://marcogrimaldi29.com/gh-500-study-notes/)** — and if they
help, ⭐ **star this repository** so other candidates can find them too.

Exam-focused study notes for **Exam GH-500: GitHub Advanced Security**, the exam behind the *GitHub Advanced Security*
certification. They teach you to keep secrets, dependencies and code safe across the software lifecycle — which
protection acts where, who owns each alert and what fixing it really means — with real configuration samples, blocked
pushes, annotated scan results and exam caveats on every page.

📅 Written against the **GH-500 skills measured as of July 2026**.

---

## 📚 What's Inside

| Page | Covers | Exam Weight |
| --- | --- | --- |
| [Security Foundations](https://marcogrimaldi29.com/gh-500-study-notes/security-foundations/) | CVE, CWE, GHSA, CVSS, EPSS, SARIF and SBOMs, sources and sinks, where every feature lives, alert anatomy, who is who, and the renames between older material and the current exam | Prerequisite |
| [Skill 1 · Security Suites](https://marcogrimaldi29.com/gh-500-study-notes/skill-1-security-suites/) | Secret Protection, Code Security and supply chain security, what is free on public repositories, the security overview, the secure SDLC, prevention-first strategy, campaigns and alert responsibilities | 15–20% |
| [Skill 2 · Secret Protection](https://marcogrimaldi29.com/gh-500-study-notes/skill-2-secret-protection/) | Secret scanning, push protection and its bypass reasons, validity checks, the alert lifecycle, remediating a leak, delegated bypass and dismissal, exclusions and custom patterns | 15–20% |
| [Skill 3 · Supply Chain](https://marcogrimaldi29.com/gh-500-study-notes/skill-3-supply-chain/) | The dependency graph and SBOMs, the Advisory Database, Dependabot alerts with EPSS, security and version updates, grouping, auto-triage rules and dependency review | 15–20% |
| [Skill 4 · Code Security](https://marcogrimaldi29.com/gh-500-study-notes/skill-4-code-security/) | CodeQL against third-party tools, SARIF, default and advanced setup, matrix builds, dataflow paths, severities, Copilot Autofix, configuration and troubleshooting | 10–15% |
| [Skill 5 · Security Operations](https://marcogrimaldi29.com/gh-500-study-notes/skill-5-security-operations/) | Advisories and private vulnerability reporting, remediation workflows, severity rules, campaigns and bulk triage, tuning detection to risk, delegated exceptions and shifting left | 15–20% |
| [Skill 6 · Administration](https://marcogrimaldi29.com/gh-500-study-notes/skill-6-administration/) | Rolling out at enterprise, organisation and repository level, Enterprise Cloud against Server, security configurations, roles and permissions, approved CodeQL workflows and the APIs | 10–15% |
| [Configuration Reference](https://marcogrimaldi29.com/gh-500-study-notes/config-reference/) | `dependabot.yml`, the CodeQL workflow and config file, `secret_scanning.yml`, the dependency review action, custom patterns, CodeQL CLI, alert filters, REST endpoints and webhooks | Deep dive |
| [Exam Tips & Caveats](https://marcogrimaldi29.com/gh-500-study-notes/exam-tips/) | Key numbers, where the study guide, Learn and the docs disagree, commonly mistaken topics, a scenario-to-answer table and a pre-exam checklist | Final review |

## ✨ Reading Experience

- **Site-wide search** (<kbd>Ctrl</kbd>/<kbd>⌘</kbd>+<kbd>K</kbd> or <kbd>/</kbd>) that finds security syntax exactly as you type it — `security-events: write`, `dependabot.yml`, `CWE-79` — and jumps straight to the section that explains it
- **Pages that read like GitHub's security tools**: severity labels and alert states as GitHub draws them, a blocked `git push` as push protection prints it, code scanning results as pull-request annotations with Copilot Autofix, and configuration files with their paths
- **Two-rail navigation** — the page list on the left, and an **On this page** outline on the right that follows you as you scroll
- **Light and dark mode**, switched by the sunrise brand mark that rises into a full sun
- Designed for phones, tablets and laptops alike, with keyboard and screen-reader support — see the
  [accessibility statement](.github/ACCESSIBILITY.md)

## 🤖 A Note on AI

These notes were researched and written **with the help of AI — [Claude](https://claude.com/claude-code)**, Anthropic's
assistant, working from the official GH-500 study guide, the GH-500T00-A course and its Microsoft Learn modules, the
GitHub security documentation and the GitHub Changelog. Every page was reviewed before publication, but AI-assisted
writing can still get details wrong, and GitHub's security products change quickly. Treat these notes as a study
companion and verify anything decision-critical against the
[official documentation](https://docs.github.com/en/code-security).

## 🐞 Spotted a Mistake?

GitHub's security products change often — features move between products, previews reach general availability and
settings get renamed — so if something here is wrong or out of date, please
[report an issue](https://github.com/marcogrimaldi29/gh-500-study-notes/issues). The
[contributing guide](.github/CONTRIBUTING.md) covers what to check first, what makes a report quick to fix and what's
out of scope.

## ⚠️ Disclaimer

These notes are an independent study aid for **learning purposes only**. They are not affiliated with or endorsed by
GitHub or Microsoft. Always verify against the
[official GH-500 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-500)
and the [GitHub security documentation](https://docs.github.com/en/code-security) before relying on any detail here.

## 🤝 Let's Connect

<p align="center">
  <a href="https://marcogrimaldi29.com/"><img src="https://img.shields.io/badge/marcogrimaldi29.com-0b1422?style=for-the-badge&logo=data:image/svg%2Bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMiAzMiIgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIj4KICA8ZGVmcz4KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iZyIgeDE9IjUiIHkxPSIxNiIgeDI9IjI3IiB5Mj0iMTYiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjM2ZiOTUwIiAvPgogICAgICA8c3RvcCBvZmZzZXQ9IjAuNSIgc3RvcC1jb2xvcj0iIzJlYzVjNSIgLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjNDQ5M2Y4IiAvPgogICAgPC9saW5lYXJHcmFkaWVudD4KICA8L2RlZnM%2BCiAgPGcgc3Ryb2tlPSJ1cmwoI2cpIiBzdHJva2Utd2lkdGg9IjEuOSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIj4KICAgIDxsaW5lIHgxPSIxNiIgeTE9IjEwLjUiIHgyPSIxNiIgeTI9IjcuNSIgLz4KICAgIDxsaW5lIHgxPSIxMC4yIiB5MT0iMTIuNiIgeDI9IjguNCIgeTI9IjEwLjgiIC8%2BCiAgICA8bGluZSB4MT0iMjEuOCIgeTE9IjEyLjYiIHgyPSIyMy42IiB5Mj0iMTAuOCIgLz4KICA8L2c%2BCiAgPHBhdGggZD0iTTguNSAyMCBhNy41IDcuNSAwIDAgMSAxNSAwIHoiIGZpbGw9InVybCgjZykiIC8%2BCiAgPGxpbmUgeDE9IjQuNSIgeTE9IjIwIiB4Mj0iMjcuNSIgeTI9IjIwIiBzdHJva2U9IiMyZWM1YzUiIHN0cm9rZS13aWR0aD0iMS45IiBzdHJva2UtbGluZWNhcD0icm91bmQiIC8%2BCjwvc3ZnPgo%3D&logoColor=white" alt="marcogrimaldi29.com" /></a>
  <a href="https://github.com/marcogrimaldi29"><img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>
  <a href="https://www.linkedin.com/in/marco-grimaldi29/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=data:image/svg%2Bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI%2BPHBhdGggZmlsbD0id2hpdGUiIGQ9Ik0yMC40NDcgMjAuNDUyaC0zLjU1NHYtNS41NjljMC0xLjMyOC0uMDI3LTMuMDM3LTEuODUyLTMuMDM3LTEuODUzIDAtMi4xMzYgMS40NDUtMi4xMzYgMi45Mzl2NS42NjdIOS4zNTFWOWgzLjQxNHYxLjU2MWguMDQ2Yy40NzctLjkgMS42MzctMS44NSAzLjM3LTEuODUgMy42MDEgMCA0LjI2NyAyLjM3IDQuMjY3IDUuNDU1djYuMjg2ek01LjMzNyA3LjQzM2EyLjA2MiAyLjA2MiAwIDAgMS0yLjA2My0yLjA2NSAyLjA2NCAyLjA2NCAwIDEgMSAyLjA2MyAyLjA2NXptMS43ODIgMTMuMDE5SDMuNTU1VjloMy41NjR2MTEuNDUyek0yMi4yMjUgMEgxLjc3MUMuNzkyIDAgMCAuNzc0IDAgMS43Mjl2MjAuNTQyQzAgMjMuMjI3Ljc5MiAyNCAxLjc3MSAyNGgyMC40NTFDMjMuMiAyNCAyNCAyMy4yMjcgMjQgMjIuMjcxVjEuNzI5QzI0IC43NzQgMjMuMiAwIDIyLjIyNSAweiIvPjwvc3ZnPg%3D%3D" alt="LinkedIn" /></a>
</p>

Maintained by **Marco Grimaldi**, Cloud Solution Architect. Find more study notes and certification reviews at
**[marcogrimaldi29.com](https://marcogrimaldi29.com/)**, or reach out through my
**[contact page](https://marcogrimaldi29.com/contact/)**.
