# Accessibility

I want these notes to work for everyone preparing for GH-500, whether you read them with a keyboard, a screen reader, a
magnifier, voice control, high zoom or on a small phone. This page sets out what the site does today, how I last checked
it, where it still falls short and how to tell me when something gets in your way.

> [!NOTE]
> **Goal: [WCAG 2.2 Level AA](https://www.w3.org/TR/WCAG22/).** It's the standard I work towards, not a claim that the
> site conforms to it. The checks behind this page are my own, as described under [Latest Check](#-latest-check).

---

## ✅ What's in Place

- **Keyboard:** a **Skip to content** link is the first thing Tab reaches on every page, and every link, button and
  field shows a blue focus outline (the search field shows a blue underline instead). Tables and diagrams that scroll
  sideways on a narrow screen take focus, so the arrow keys can scroll them, and so do code samples, terminal panels and
  annotated code. On a phone or a narrow window the page list opens as a drawer: focus moves into it, the page behind it
  can't be reached until it closes, and **Esc** or its close button takes you back to the menu button.
- **Search:** **Ctrl+K** (**Cmd+K** on a Mac) or **/** opens it from anywhere. It's a native dialog, a screen reader
  hears how many results match as you type, the arrow keys move between results and **Enter** opens one. **Esc** closes
  it, and focus goes back to where you were (in some browsers, the first press clears what you typed).
- **Structure:** every page declares its language and has header, main content and footer landmarks, with labelled
  navigation for the page list, the breadcrumb, **On this page**, the previous and next links and the floating **Home**
  and **Back to top** shortcuts. The page list marks the page you're on, headings run in order without skipping a level,
  and buttons that only show an icon have a text name.
- **Images and diagrams:** photos have alt text, and decorative images are skipped. Each diagram sits in a figure whose
  caption sums it up, and that caption is the diagram's name for a screen reader. Without JavaScript you get each
  diagram's text definition instead of an empty box.
- **Colour and contrast:** text, code highlighting included, reaches at least 4.5:1 in both the light and the dark
  theme, and large text at least 3:1. Links in running text are underlined, severity Labels and alert states always
  spell out their word, and each kind of callout has its own icon as well as its colour.
- **Themes:** your first visit follows your device's light or dark setting, and the site remembers the theme from then
  on. The sunrise button in the bottom-left corner switches it.
- **Motion:** if your device asks for reduced motion, animations, transitions and smooth scrolling stop.
- **Zoom and small screens:** pages reflow down to 320 pixels wide, the equivalent of 400% zoom on a laptop, without the
  page scrolling sideways. The page list folds to an icon rail and then to a drawer, and **On this page** becomes a card
  under the page title.
- **Print:** printing leaves out the header, the page list, the footer and the floating buttons.

## 🔍 Latest Check

**December 3, 2026.** I checked the live site, fixed what I found, then ran the same checks again on the fixed version
before publishing it.

The tool was [axe-core](https://github.com/dequelabs/axe-core) 4.14.1, with its WCAG 2.0, 2.1 and 2.2 Level A and AA
rules and its best-practice rules. I ran it on all ten pages, in the light and the dark theme, at 1,280 and 320 pixels
wide, loading each page fresh with the theme already set and waiting until every diagram had rendered. Each page was
scanned as it loads, then with every expandable section open and scrolled to the end so the floating buttons showed,
with the navigation drawer open at 320 pixels, and with the page list folded to its icon rail at 1,280 pixels, both as
it loads and scrolled to the end. Search was scanned open, with results for prose, for code and for
`security-events: write`, and with no match. All of it ran in a Chromium-based browser.

Axe can't measure every kind of text, so I measured the rest myself: the gradient in the home page title at widths from
320 to 1,600 pixels, the numbers in numbered steps, terminal and annotation line numbers, the breadcrumb separator and
the search placeholder, as well as every diagram label against the shape it sits on. By keyboard, I checked the Tab
order and the focus outline forwards and backwards from the top of the page, that nothing hidden takes focus, that
focus stays in the drawer and in search, and that wide content can be scrolled. I focused every link and control on
every page, at both widths, to check that none ends up hidden behind the header, the drawer or the floating buttons. I
also checked that nothing scrolls the page sideways at 320 pixels, and looked over the table and figure markup, alt text
and heading levels.

The first pass, 176 scans of the live site, found these WCAG failures:

- **Contrast (1.4.3):** sidebar group labels, Labels, badges, severity and alert-state Labels, step numbers, terminal
  and annotation line numbers, search highlights and the search placeholder, and code highlighting in both themes
- **Use of colour (1.4.1):** links in running text stood out by colour alone
- **Reflow (1.4.10):** the Skill 3 title ran past the edge of a 320-pixel window
- **Keyboard (2.1.1):** wide tables and diagrams scrolled sideways at 320 pixels but couldn't take focus
- **Focus visible (2.4.7):** the search field had no focus indicator
- **Focus not obscured (2.4.11):** with the navigation drawer open, Tab went on to links hidden behind it
- **Label in name (2.5.3):** the search close button showed "Esc" but was named "Close search"
- **Name, role and value (4.1.2):** each search result put a link inside a list option
- **Target size (2.5.8):** with the page list folded and a page scrolled to its very end, the last rail links slid under
  the header

It also flagged best-practice issues: footer headings out of order, empty table header cells, floating buttons outside
any landmark and diagrams without an accessible name.

All of them were fixed except the last: near the end of a long page the page list still scrolls up under the header, as
[Known Limitations](#%EF%B8%8F-known-limitations) explains. The re-check of the fixed site, 174 scans of the same pages,
themes, widths and states, found no violations. All the text I measured by hand now reaches at least 4.5:1, the
gradient title included (4.5:1 at its lowest in the light theme and 6.3:1 in the dark one), though as large text it
needs only 3:1.

Automated checks find only some barriers, so this is a self-assessment rather than a guarantee.

## 💻 Supported Environments

The site is built for current versions of Google Chrome, Microsoft Edge, Mozilla Firefox and Apple Safari, on desktop
and mobile. If it doesn't work with NVDA, JAWS, Narrator, VoiceOver, TalkBack or any other assistive technology you use,
that's a bug, and I'd like to hear about it.

## ⚠️ Known Limitations

- **Not yet tested by a screen-reader user.** The checks above were automated or done by keyboard. Nobody has worked
  through the notes with NVDA, JAWS or VoiceOver yet.
- **No automated check runs at build time,** so a later change could bring a barrier back until the next check.
- **Diagrams are drawn as images.** A screen reader gets each diagram's name from its caption, but it may not be able
  to follow the diagram box by box.
- **Wide tables and diagrams scroll sideways** on narrow screens rather than shrinking. The keyboard can scroll them,
  but it can be awkward with a screen magnifier.
- **The page list scrolls under the header near the end of a long page.** On wider screens it stays beside the text
  until the page runs out, then moves up with the rest of the page, so its links can sit partly or wholly under the
  header. Scroll up a little, or Tab to one of its links, and it comes back into view.
- **Search builds its index the first time you open it,** by loading every page in your browser, so on a slow connection
  results can take a moment. The status line says so while it works.
- **English only.** The notes follow the English study guide and GitHub's English documentation.

## 🐞 Reporting a Barrier

If something gets in your way, please
[open an issue](https://github.com/marcogrimaldi29/gh-500-study-notes/issues/new?template=ISSUE_TEMPLATE.md), mark
**Site bug** and start the title with **"Accessibility:"**, for example *"Accessibility: the drawer won't close with
VoiceOver"*.

These details help:

- A link to the page or section
- What you were trying to do, and what happened instead
- Your device, operating system and browser
- Any assistive technology you use, with its version if you know it
- A screenshot or recording, only if you're happy to share one

You never need to share anything about your own functional diversity, only what went wrong. If GitHub doesn't work for
you, send me a private message on [LinkedIn](https://www.linkedin.com/in/marco-grimaldi29/) instead, starting it with
**"Accessibility: GH-500 Study Notes"**.

## 🔄 What Happens Next

A barrier that stops you reading or moving around the notes goes ahead of other bugs and content changes. I look after
the site on my own, so fixes are best effort, as the
[contributing guide](https://github.com/marcogrimaldi29/gh-500-study-notes/blob/main/.github/CONTRIBUTING.md) explains.
If a fix will take a while, I'll suggest a workaround on the issue where there is one, and I'll close the issue once
the fix is live.

---

*Last reviewed: December 3, 2026.*
