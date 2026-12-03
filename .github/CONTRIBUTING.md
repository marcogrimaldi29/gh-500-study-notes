# Contributing to GH-500 Study Notes

Thanks for helping keep these notes accurate. They cover **Exam GH-500: GitHub Advanced Security**, and GitHub's
security products change often: features move between products, previews reach general availability, settings get
renamed and defaults shift, sometimes between one revision of the study guide and the next. Reports from people studying
with the notes are how I catch it.

> [!IMPORTANT]
> **This repo takes issues, not pull requests.** Pull requests are off for visitors: I write every change myself and
> check it against the GitHub documentation, so the notes keep one voice and every page stays consistent with the
> others. If you know exactly how something should read, put your proposed wording in the issue. It's just as useful.

---

## Contents

- [Ways to Help](#-ways-to-help)
- [Before You Open an Issue](#-before-you-open-an-issue)
- [Opening an Issue](#-opening-an-issue)
- [Out of Scope](#-out-of-scope)
- [What Happens Next](#-what-happens-next)
- [Code of Conduct](#-code-of-conduct)
- [Security](#-security)

## 🙌 Ways to Help

Every report fits one of the five types in the issue template:

| Type | What it covers | For example |
| --- | --- | --- |
| **Content error** | Text, a table, a callout, a diagram or a code sample is wrong | A CodeQL workflow sample leaves out `security-events: write`, a `dependabot.yml` key sits at the wrong level, or a table puts a feature in the wrong product |
| **Outdated or renamed** | The product has changed since the page was written | A feature has moved between Secret Protection and Code Security, a preview has reached general availability, or a setting, tab or alert state has a new name |
| **Exam coverage** | The notes don't match the official study guide | The study guide was revised after July 2026, or it lists a skill the notes don't cover |
| **Site bug** | Search, navigation, the theme switcher, diagrams, layout, a broken link or accessibility | Search doesn't find `CWE-79`, a Mermaid diagram doesn't redraw in dark mode, or an alert table overflows on a phone |
| **Suggestion** | Something could be clearer or easier to study | A topic that would read better as a comparison table, a new row for the scenario-to-answer table, or another exam caveat |

## 🔎 Before You Open an Issue

- **Search the existing issues**,
  [open and closed](https://github.com/marcogrimaldi29/gh-500-study-notes/issues?q=is%3Aissue). If yours is already
  there, add a 👍 reaction, or a comment if you have something new, instead of opening a duplicate.
- **Check the date.** The notes are written against the **GH-500 skills measured as of July 2026**. If the
  "Skills measured as of" heading in the
  [study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-500) shows a
  newer date, say so in the issue, and glance at the guide's **Change log** section for what moved. It tells me which
  revision to compare against.
- **Check the current docs.** The [GitHub security documentation](https://docs.github.com/en/code-security) and the
  [GitHub Changelog](https://github.blog/changelog/label/application-security/) usually confirm whether something has
  changed, and give you the source the issue asks for.
- **One problem per issue.** Separate issues are easier to track, fix and close. Several typos on the same page can
  share one.
- **For a site bug, hard-refresh first** (Ctrl+F5, or Cmd+Shift+R on a Mac) in case your browser is showing an older
  copy of the page.

## 📝 Opening an Issue

1. Open a new issue with the
   [🐞 Report an Issue](https://github.com/marcogrimaldi29/gh-500-study-notes/issues/new?template=ISSUE_TEMPLATE.md)
   template.
2. Give it a title that names the page and the problem, for example *"Skill 2: push protection section lists the wrong
   bypass reasons"* rather than *"Mistake in the notes"*.
3. Fill in the template's sections, and skip any that don't apply.

> [!TIP]
> To link straight to a section, click it in **On this page**, then copy the address from your browser's address bar.

### What Makes a Report Easy to Fix

- **A link to the exact section**, not just the page
- **The text as the notes have it**, quoted, so I can find it even after the page has changed
- **An official source** for any content change. The GitHub Docs are best, followed by the study guide and the GitHub
  Changelog. A report without one may take longer, because every change is checked against the documentation before it
  goes in
- **For a configuration sample**, such as a `dependabot.yml`, a CodeQL workflow or a custom pattern: the key or line
  that's wrong and, if you ran it, the error, log line or alert you got
- **For site bugs:** the steps to reproduce it, what you expected and what happened instead, your browser and device,
  and a screenshot if it shows the problem
- **For an accessibility barrier:** what got in your way and, if you use one, the assistive technology involved. The
  [accessibility statement](https://github.com/marcogrimaldi29/gh-500-study-notes/blob/main/.github/ACCESSIBILITY.md)
  explains how to report it
- **Your proposed wording**, if you have it. With pull requests off for visitors, it's the closest thing to suggesting
  an edit directly

## 🚫 Out of Scope

To keep the notes accurate and the issue tracker useful, please don't open issues for:

- **Live exam content.** Questions, answers or topics remembered from a real GH-500 exam break
  [Microsoft's exam security policy](https://learn.microsoft.com/en-us/credentials/support/exam-and-assessment-lab-security-policies).
  Issues or comments that include them will be closed and the content removed.
- **Exam booking, scores or retakes.**
  [Microsoft Credentials support](https://learn.microsoft.com/en-us/credentials/support/help) handles those.
- **Help with your own repositories or organization.** For an alert in your own code, a CodeQL analysis that fails, a
  security configuration that won't apply, or a licensing or billing question, ask in
  [GitHub Community Discussions](https://github.com/orgs/community/discussions/categories/code-security) or contact
  [GitHub Support](https://support.github.com/).
- **Anything private.** Issues are public, so leave out tokens, keys, secret scanning alert details, tenant IDs and
  customer details, including in screenshots. A code scanning or Dependabot alert from a private repository shows where
  that code is weak, so keep those out too.
- **Unofficial sources.** Exam dump sites, practice-test sites and AI chat answers aren't accepted as the source for a
  content change.
- **Promotion.** Requests to feature a third-party scanner, a course, a product or a service, affiliate links and paid
  placements won't be added.
- **Security vulnerabilities.** Please
  [report these privately](https://github.com/marcogrimaldi29/gh-500-study-notes/security/advisories/new), as the
  [security policy](https://github.com/marcogrimaldi29/gh-500-study-notes/blob/main/.github/SECURITY.md) describes,
  not in a public issue.

## 🔄 What Happens Next

- I maintain the notes on my own, in my spare time, so replies are best effort and there's no fixed response time.
- I check each report against the official documentation. If I need more detail, I'll ask on the issue, so keep an eye
  on your GitHub notifications.
- When a fix goes in, I close the issue with a note on what changed or a link to the commit. The live site updates
  shortly after.
- If nothing changes, I close the issue with the reason, such as out of scope, can't be verified, or working as
  intended.
- An issue waiting on a reply may be closed after a while. Add the missing details in a comment and it can be reopened.

## 🤝 Code of Conduct

By opening, commenting on or reacting to issues here, you agree to follow the
[Code of Conduct](https://github.com/marcogrimaldi29/gh-500-study-notes/blob/main/.github/CODE_OF_CONDUCT.md).
Comments that are abusive, spam or share live exam content may be hidden, edited or locked.

## 🔒 Security

Found a security problem with the site or this repo? Please don't open a public issue. Use
[Report a vulnerability](https://github.com/marcogrimaldi29/gh-500-study-notes/security/advisories/new) instead, so
only you and I can see it. The
[security policy](https://github.com/marcogrimaldi29/gh-500-study-notes/blob/main/.github/SECURITY.md) has the details.

---

If the notes helped you, a ⭐ on the [repository](https://github.com/marcogrimaldi29/gh-500-study-notes#readme) helps
other candidates find them. Thanks for helping make them better for the next GH-500 candidate.
