# Validation report

Checked on 17 December 2026.

| Area | Result |
| --- | --- |
| Repository links | GitHub returned the public profile and both public repositories. The existing profile repository is public and uses `main` as its default branch. |
| Selenium project | Reviewed the Maven configuration and Java examples on `main` at [dadfafb](https://github.com/harshitverma2103/selenium-java-automation/tree/dadfafb50d049e8510abe975406ef54cd14240be). The feature copy reflects the committed Chrome examples and TestNG assertions. |
| Playwright project | Reviewed the package, config, page objects, and specs on `main` at [52bb725](https://github.com/harshitverma2103/playwright-e2e-framework/tree/52bb72577cd29c1a3f962382ee507cabd20c436f). The project card covers the enabled auth and category-filter tests. The product-search test is skipped and this revision has no GitHub Actions workflow. |
| GitHub Markdown | GitHub’s GFM renderer returned HTTP 200 for the final README. The rendered HTML retained the illustrated test cases, direct source links, image alternatives, and expandable light/dark snake. |
| Desktop and mobile | Chromium rendered the GitHub-generated HTML with GitHub-style CSS at 1120 pixels in dark mode and 360 pixels in light mode. All 26 image elements loaded. Both layouts fit the viewport without horizontal overflow. The snake selected the corresponding dark and light asset. |
| External images | All five README image URLs returned SVGs with HTTP 200 through GitHub’s image proxy. These include both Readme Stats cards, Streak Stats, Komarev, and Shields.io. Skill Icons and the Playwright logo are stored locally. |
| Contribution data | The committed snake SVGs and weekly chart use the public GitHub contribution calendar fetched on the validation date. The pinned snake action bundle generated both SVGs locally using data from that calendar. All SVGs parsed as XML. |
| Scheduled workflow | `actionlint` 1.7.12 passed on `.github/workflows/snake.yml`. The publish step pushed changed SVGs to a temporary Git remote and exited cleanly for unchanged SVGs. |
| Contact | The GitHub account resolved. GitHub’s public profile metadata supplied no email address. LinkedIn returned HTTP 999 to the automated request, so the supplied LinkedIn destination needs a manual check. |

The setup guide explains how to verify a hosted Actions run and check the live profile. [Setup and publishing guide](setup-guide.md)
