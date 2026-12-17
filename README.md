<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Harshit Verma | GitHub Profile Preview</title>
  <style>
    :root {
      color-scheme: dark;
      --page: #0b0f19;
      --ink: #edf1ff;
      --muted: #adb9d5;
      --line: #2c3652;
      --link: #abc2ff;
      font: 16px/1.55 system-ui, -apple-system, "Segoe UI", sans-serif;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      color: var(--ink);
      background: radial-gradient(ellipse 700px 560px at 50% -120px, #192847, transparent), var(--page);
    }
    a { color: var(--link); text-underline-offset: 3px; }
    a:hover { color: #d3ddff; }
    :focus-visible { outline: 2px solid #9dbaff; outline-offset: 4px; }
    .masthead {
      width: min(100% - 32px, 840px);
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
      margin: 28px auto 20px;
    }
    .masthead p { margin: 0; color: var(--muted); font-size: .91rem; font-weight: 600; }
    .actions { display: flex; flex-wrap: wrap; gap: 9px; align-items: center; }
    button, .button {
      display: inline-block;
      border: 1px solid #4b5b8d;
      border-radius: 9px;
      padding: .55rem .84rem;
      background: #181f38;
      color: #edf2ff;
      font: inherit;
      font-size: .88rem;
      font-weight: 650;
      cursor: pointer;
      text-decoration: none;
    }
    button:hover, .button:hover { background: #253357; }
    .primary { background: #a6b9fa; color: #111b36; border-color: #a6b9fa; }
    .primary:hover { background: #c0cdff; color: #111b36; }
    main { width: min(100% - 32px, 840px); margin: 0 auto 64px; }
    img { max-width: 100%; vertical-align: middle; }
    .profile h1 { margin: 0 0 12px; line-height: 1.15; }
    .profile h2 {
      margin: 40px 0 16px;
      padding-bottom: 10px;
      border-bottom: 1px solid var(--line);
      font-size: clamp(1.35rem, 4.3vw, 1.7rem);
      letter-spacing: -.025em;
    }
    .profile h3 { margin: 25px 0 12px; }
    .profile h3 img { transition: filter .2s; }
    .profile h3 a:hover img { filter: brightness(1.13); }
    .profile p, .profile ul { margin: 0 0 14px; color: #c9d4ec; }
    .profile p[align="center"] { margin: 0 0 13px; }
    .profile ul { padding-left: 1.3rem; }
    .profile li { margin: .27rem 0; }
    .profile strong { color: var(--ink); }
    .profile a strong { color: inherit; }
    .setup { border: 1px solid var(--line); border-radius: 18px; background: #111829; padding: clamp(16px, 4vw, 30px); margin-top: 42px; }
    .setup h2 { margin: 0 0 12px; font-size: 1.6rem; letter-spacing: -.025em; }
    .setup h3 { margin: 25px 0 8px; font-size: 1.13rem; }
    .setup p, .setup ul, .setup ol { color: #c3cfe8; }
    .setup li { margin: 7px 0; }
    .setup ol, .setup ul { padding-left: 1.3rem; }
    .setup label { display: block; margin: 18px 0 5px; font-weight: 650; }
    .setup input {
      width: min(100%, 490px);
      background: #0c1323;
      border: 1px solid #4b5b8d;
      border-radius: 8px;
      color: var(--ink);
      padding: .65rem .75rem;
      font: inherit;
    }
    .setup input:invalid { border-color: #f58699; }
    .setup code { color: #e0d9ff; overflow-wrap: anywhere; font-size: .9em; }
    .setup details { margin-top: 10px; border-top: 1px solid var(--line); padding-top: 10px; color: var(--muted); }
    .setup summary { cursor: pointer; color: var(--ink); }
    .setup textarea {
      display: block;
      resize: vertical;
      width: 100%;
      min-height: 14rem;
      margin: 10px 0;
      border: 1px solid #384264;
      border-radius: 8px;
      padding: .7rem;
      background: #0c1323;
      color: #dce7ff;
      font: 12px/1.5 ui-monospace, Consolas, monospace;
    }
    .hint { margin: .45rem 0 1rem; font-size: .88rem; }
    @media (prefers-reduced-motion: reduce) { .profile h3 img { transition: none; } }
  </style>
</head>
<body>
  <header class="masthead">
    <p>GitHub profile preview</p>
    <div class="actions">
      <a class="button" href="#setup">Setup &amp; files</a>
      <button class="primary" type="button" data-download="bundle">Download ZIP</button>
    </div>
  </header>

  <main>
    <article class="profile" id="profile" aria-label="GitHub README preview"></article>
    <noscript>JavaScript is required for the local preview and file downloads.</noscript>

    <section class="setup" id="setup">
      <h2>Publish to GitHub</h2>
      <p>The preview uses sample artwork for the snake and shows dashes for live statistics. Your GitHub workflow replaces those with your public contribution data.</p>
      <label for="linkedin">Your LinkedIn profile URL</label>
      <input type="url" id="linkedin" placeholder="https://www.linkedin.com/in/your-handle/" aria-describedby="linkedin-hint" autocomplete="url">
      <p class="hint" id="linkedin-hint">Add your exact LinkedIn URL before exporting. The export includes your GitHub contact link by default.</p>
      <div class="actions">
        <button type="button" class="primary" data-download="bundle">Download ZIP</button>
        <button type="button" data-download="README.md">Download README.md</button>
        <button type="button" data-download=".github/workflows/profile-assets.yml">Download workflow YAML</button>
      </div>

      <ol>
        <li>Unzip the bundle and open your public profile repository on GitHub. Use the existing default branch, <code>main</code>. <a href="https://github.com/harshitverma2103/harshitverma2103">Profile repository</a></li>
        <li>Commit the entire <code>assets/</code> directory at the repository root. Create <code>.github/workflows/profile-assets.yml</code> at that exact path. For the GitHub web editor, use <strong>Add file → Create new file</strong> and paste the workflow YAML.</li>
        <li>Open <strong>Actions → Generate profile assets → Run workflow</strong>. After a successful run, verify the generated files on the <code>profile-assets</code> branch. GitHub Pages and a personal access token are unnecessary. <a href="https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow">GitHub workflow instructions</a></li>
        <li>Replace the root <code>README.md</code> with the downloaded README and commit it to <code>main</code>. It now appears on your public profile. <a href="https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme">GitHub profile README documentation</a></li>
      </ol>

      <h3>Verification</h3>
      <ol>
        <li>Confirm <code>profile-assets</code> contains <code>activity.svg</code>, both snake SVGs, <code>snake.gif</code>, <code>tool-icons.svg</code>, <code>github-link.svg</code>, and <code>footer.svg</code>. An artwork warning in the workflow means it published the bundled fallback for that image. <a href="https://github.com/harshitverma2103/harshitverma2103/tree/profile-assets">Generated asset branch</a></li>
        <li>Open your public profile signed out and check desktop and phone widths. Check the hero, typing line, toolkit animation, project links, contact links, and footer. Switch the browser or device between light and dark appearance to check both snake palettes. <a href="https://github.com/harshitverma2103">Public profile</a></li>
        <li>Confirm the statistics card displays numbers and the snake follows your contribution grid. The card covers the last 365 days of public activity. Your current streak can continue through yesterday until you contribute today. The workflow refreshes daily at 03:23 UTC and also runs on demand.</li>
        <li>Confirm the profile view badge loads. It counts requests to the badge, and GitHub’s image cache can delay updates. <a href="https://github.com/antonkomarev/github-profile-views-counter">Counter documentation</a></li>
      </ol>

      <h3>Services used</h3>
      <ul>
        <li>GitHub Actions and the GitHub GraphQL API generate the contribution statistics. The publish action stores the images on <code>profile-assets</code>. <a href="https://docs.github.com/en/graphql/reference/objects#contributioncalendar">GitHub contribution calendar</a> · <a href="https://github.com/peaceiris/actions-gh-pages">Publish action</a></li>
        <li>Platane/snk generates the light and dark SVGs and the shareable GIF. <a href="https://github.com/Platane/snk">Platane/snk</a></li>
        <li>Skill Icons, Shields.io, and Capsule Render supply the icon strip, GitHub badge, and footer. The workflow checks each download before publishing the SVG and uses the included artwork when a service fails. <a href="https://github.com/tandpfun/skill-icons">Skill Icons</a> · <a href="https://shields.io/badges/static-badge">Shields.io</a> · <a href="https://github.com/kyechan99/capsule-render">Capsule Render</a></li>
        <li>Komarev supplies the live profile view badge. A bundled SVG animates the activity indicator next to it. <a href="https://github.com/antonkomarev/github-profile-views-counter">Komarev counter</a></li>
      </ul>

      <details>
        <summary>README.md source</summary>
        <textarea id="readme-source" aria-label="README source" spellcheck="false" readonly></textarea>
      </details>
      <details>
        <summary>Workflow YAML source</summary>
        <textarea id="workflow-source" aria-label="Workflow YAML source" spellcheck="false" readonly></textarea>
      </details>
    </section>
  </main>

  <script type="text/plain" data-file="assets/hero.svg">
<svg xmlns="http://www.w3.org/2000/svg" width="840" height="350" viewBox="0 0 840 350">
  <title>Harshit Verma — QA Automation Engineer / SDET</title>
  <defs>
    <linearGradient id="surface" x2="1" y2="1" gradientUnits="objectBoundingBox">
      <stop stop-color="#0C1326"/><stop offset="1" stop-color="#0E1021"/>
    </linearGradient>
    <linearGradient id="edge">
      <stop stop-color="#35558B"/><stop offset=".57" stop-color="#242A47"/><stop offset="1" stop-color="#6250A5"/>
    </linearGradient>
    <linearGradient id="ink"><stop stop-color="#F6F9FF"/><stop offset=".66" stop-color="#D6E0FF"/><stop offset="1" stop-color="#C9BEFF"/></linearGradient>
    <linearGradient id="beam" x1="-50" y1="0" x2="280" y2="0" gradientUnits="userSpaceOnUse">
      <stop stop-color="#567BF9" stop-opacity="0"/><stop offset=".5" stop-color="#7195FF"/><stop offset="1" stop-color="#B376FF" stop-opacity="0"/>
      <animateTransform attributeName="gradientTransform" type="translate" values="0 0;610 0;0 0" dur="14s" repeatCount="indefinite"/>
    </linearGradient>
    <radialGradient id="blue"><stop stop-color="#245AF3" stop-opacity=".42"/><stop offset="1" stop-color="#245AF3" stop-opacity="0"/></radialGradient>
    <radialGradient id="violet"><stop stop-color="#762EFE" stop-opacity=".41"/><stop offset="1" stop-color="#762EFE" stop-opacity="0"/></radialGradient>
    <pattern id="grid" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0V26" fill="none" stroke="#C6D3FF" stroke-opacity=".07"/></pattern>
    <clipPath id="frame"><rect x="1" y="1" width="838" height="348" rx="24"/></clipPath>
    <style>@media (prefers-reduced-motion: reduce) { .motion { display: none } }</style>
  </defs>
  <g clip-path="url(#frame)">
    <rect width="840" height="350" fill="url(#surface)"/>
    <ellipse cx="145" cy="24" rx="430" ry="275" fill="url(#blue)"/>
    <ellipse cx="746" cy="260" rx="398" ry="260" fill="url(#violet)">
      <animate class="motion" attributeName="cx" values="746;624;746" dur="14s" repeatCount="indefinite"/>
    </ellipse>
    <rect x="487" width="353" height="350" fill="url(#grid)"/>
    <path d="M30 1H810M30 349H810" stroke="url(#beam)" stroke-width="2" class="motion"/>
    <path d="M39 279H801" stroke="#364569" stroke-opacity=".68"/>
    <g fill="#A7BCEB" font-family="ui-monospace, Consolas, monospace" font-size="19" letter-spacing="2.2">
      <text x="44" y="80">QUALITY ENGINEERING</text>
      <text x="44" y="323" font-size="22" letter-spacing="1.1">2.5+ YEARS OF EXPERIENCE</text>
    </g>
    <rect x="44" y="98" width="40" height="3" rx="1.5" fill="#779BFF"/>
    <text x="41" y="178" fill="url(#ink)" font-family="Arial, sans-serif" font-size="73" font-weight="700" letter-spacing="-3">Harshit Verma</text>
    <text x="44" y="228" fill="#E0E7FF" font-family="Arial, sans-serif" font-size="31">QA Automation Engineer / SDET</text>

    <g transform="translate(597 65)">
      <circle cx="100" cy="100" r="98" fill="#10152E" fill-opacity=".75" stroke="#6559AD"/>
      <circle cx="100" cy="100" r="73" fill="none" stroke="#777FCE" stroke-opacity=".5" stroke-dasharray="2 6"/>
      <circle cx="100" cy="100" r="52" fill="#202549" stroke="#667DCC"/>
      <path d="M100 7V23M100 177v16M7 100h16m154 0h16" stroke="#7B8FCE" stroke-opacity=".6"/>
      <path d="M70 101l20 20 40-42" fill="none" stroke="#B4CEFF" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="100" cy="2" r="5" fill="#B8A6FF" class="motion">
        <animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="12s" repeatCount="indefinite"/>
      </circle>
    </g>
    <circle cx="787" cy="315" r="4" fill="#A593FF"/>
    <circle cx="773" cy="315" r="4" fill="#708FFF"/>
    <circle cx="759" cy="315" r="4" fill="#496CBA"/>
  </g>
  <rect x="1" y="1" width="838" height="348" rx="24" fill="none" stroke="url(#edge)" stroke-width="2"/>
</svg>
</script>

  <script type="text/plain" data-file="assets/typing.svg">
<svg xmlns="http://www.w3.org/2000/svg" width="840" height="72" viewBox="0 0 840 72">
  <title>Building test automation for web and APIs</title>
  <defs>
    <clipPath id="typed">
      <rect x="82" y="0" width="712" height="72">
          <animate attributeName="width" values="0;0;696" keyTimes="0;.10;1" dur="3.5s" fill="freeze"/>
      </rect>
    </clipPath>
    <style>@media (prefers-reduced-motion: reduce) { .typed { clip-path: none } .cursor { display: none } }</style>
  </defs>
  <rect x="1" y="1" width="838" height="70" rx="15" fill="#10182C" stroke="#334470" stroke-width="2"/>
  <path d="M32 28l9 8-9 8m15 2h13" fill="none" stroke="#91ADFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="82" y="46" fill="#D6E3FF" font-family="ui-monospace, Consolas, monospace" font-size="29" textLength="686" lengthAdjust="spacingAndGlyphs" clip-path="url(#typed)" class="typed">Building test automation for web and APIs</text>
  <rect x="781" y="24" width="10" height="27" rx="2" fill="#AC96FF" class="cursor">
    <animate attributeName="opacity" values=".8;0;.8" dur="1.3s" repeatCount="indefinite"/>
  </rect>
</svg>
</script>

  <script type="text/plain" data-file="assets/playwright.svg">
<svg xmlns="http://www.w3.org/2000/svg" width="840" height="166" viewBox="0 0 840 166">
  <title>Playwright E2E Framework</title>
  <defs>
    <linearGradient id="glass"><stop stop-color="#101829"/><stop offset="1" stop-color="#153374"/></linearGradient>
    <linearGradient id="rim"><stop stop-color="#7594FF"/><stop offset=".7" stop-color="#394065"/><stop offset="1" stop-color="#7594FF" stop-opacity=".72"/></linearGradient>
    <pattern id="dots" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#7594FF" opacity=".2"/></pattern>
  </defs>
  <rect x="1" y="1" width="838" height="164" rx="19" fill="url(#glass)" stroke="url(#rim)" stroke-width="2"/>
  <rect x="11" y="11" width="818" height="144" rx="13" fill="none" stroke="white" stroke-opacity=".07"/>
  <rect x="589" y="12" width="226" height="142" rx="12" fill="url(#dots)" opacity=".72"/>
  <path d="M35 38v91" stroke="#7594FF" stroke-width="3" stroke-linecap="round"/>
  <text x="52" y="62" fill="#7594FF" font-family="ui-monospace, Consolas, monospace" font-size="20" letter-spacing="1.7">PLAYWRIGHT / JAVASCRIPT</text>
  <text x="50" y="111" fill="#F3F5FF" font-family="Arial, sans-serif" font-size="39" font-weight="700">Playwright E2E Framework</text>
  <g transform="translate(610 23)">
  <rect x="0" y="10" width="180" height="99" rx="10" fill="#142548" stroke="#647FCC"/>
  <path d="M0 35h180" stroke="#647FCC"/>
  <circle cx="15" cy="23" r="3" fill="#779DFF"/><circle cx="26" cy="23" r="3" fill="#A693FF"/><circle cx="37" cy="23" r="3" fill="#C8B8FF"/>
  <path d="M17 51h66m-66 14h50m-50 14h58" stroke="#728BCB" stroke-width="3" stroke-linecap="round"/>
  <rect x="105" y="49" width="57" height="40" rx="6" fill="#354A8A"/>
  <path d="m121 69 7 7 16-15" fill="none" stroke="#BFCEFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
</svg>
</script>

  <script type="text/plain" data-file="assets/selenium.svg">
<svg xmlns="http://www.w3.org/2000/svg" width="840" height="166" viewBox="0 0 840 166">
  <title>Selenium Java Automation</title>
  <defs>
    <linearGradient id="glass"><stop stop-color="#101829"/><stop offset="1" stop-color="#40215F"/></linearGradient>
    <linearGradient id="rim"><stop stop-color="#C19AFF"/><stop offset=".7" stop-color="#394065"/><stop offset="1" stop-color="#C19AFF" stop-opacity=".72"/></linearGradient>
    <pattern id="dots" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#C19AFF" opacity=".2"/></pattern>
  </defs>
  <rect x="1" y="1" width="838" height="164" rx="19" fill="url(#glass)" stroke="url(#rim)" stroke-width="2"/>
  <rect x="11" y="11" width="818" height="144" rx="13" fill="none" stroke="white" stroke-opacity=".07"/>
  <rect x="589" y="12" width="226" height="142" rx="12" fill="url(#dots)" opacity=".72"/>
  <path d="M35 38v91" stroke="#C19AFF" stroke-width="3" stroke-linecap="round"/>
  <text x="52" y="62" fill="#C19AFF" font-family="ui-monospace, Consolas, monospace" font-size="20" letter-spacing="1.7">JAVA / SELENIUM WEBDRIVER</text>
  <text x="50" y="111" fill="#F3F5FF" font-family="Arial, sans-serif" font-size="39" font-weight="700">Selenium Java Automation</text>
  <g transform="translate(610 23)">
  <path d="M39 60h102M90 12v96" stroke="#A982E4" stroke-width="2" stroke-dasharray="4 5"/>
  <rect x="1" y="41" width="38" height="38" rx="8" fill="#342150" stroke="#9273D2"/>
  <rect x="141" y="41" width="38" height="38" rx="8" fill="#342150" stroke="#9273D2"/>
  <rect x="78" y="0" width="24" height="24" rx="5" fill="#403066" stroke="#9273D2"/>
  <rect x="78" y="96" width="24" height="24" rx="5" fill="#403066" stroke="#9273D2"/>
  <rect x="61" y="31" width="58" height="58" rx="12" fill="#513B81" stroke="#CBADF9"/>
  <path d="m82 49-10 11 10 11m16-22 10 11-10 11" fill="none" stroke="#E4D3FF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
</svg>
</script>

  <script type="text/plain" data-file="assets/stack.svg">
<svg xmlns="http://www.w3.org/2000/svg" width="840" height="96" viewBox="0 0 840 96">
  <title>Test automation workflow: Browser, API, data and CI</title>
  <defs>
    <linearGradient id="panel"><stop stop-color="#111A30"/><stop offset="1" stop-color="#1C193C"/></linearGradient>
    <linearGradient id="line"><stop stop-color="#6D9CFF"/><stop offset="1" stop-color="#BD87FF"/></linearGradient>
    <style>@media (prefers-reduced-motion: reduce) { .motion { display: none } }</style>
  </defs>
  <rect x="1" y="1" width="838" height="94" rx="17" fill="url(#panel)" stroke="#48547E" stroke-width="2"/>
  <path d="M108 39H732" stroke="url(#line)" stroke-width="2" opacity=".6"/>
  <circle cx="108" cy="39" r="5.5" fill="#EDF2FF" class="motion">
    <animate attributeName="cx" values="108;732;732" keyTimes="0;.82;1" dur="5.5s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.09;.74;1" dur="5.5s" repeatCount="indefinite"/>
  </circle>
  <g fill="#141A35" stroke-width="2">
    <circle cx="108" cy="39" r="8" stroke="#759DFF"/><circle cx="316" cy="39" r="8" stroke="#8C9EFF"/>
    <circle cx="524" cy="39" r="8" stroke="#A696FF"/><circle cx="732" cy="39" r="8" stroke="#C192FF"/>
  </g>
  <g fill="#DEE6FF" font-family="ui-monospace, Consolas, monospace" font-size="21" text-anchor="middle">
    <text x="108" y="76">BROWSER</text><text x="316" y="76">API</text><text x="524" y="76">DATA</text><text x="732" y="76">CI/CD</text>
  </g>
</svg>
</script>

  <script type="text/plain" data-file="assets/signal.svg">
<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20">
  <title>Profile view counter activity indicator</title>
  <style>@media (prefers-reduced-motion: reduce) { .pulse { display: none } }</style>
  <circle cx="10" cy="10" r="4" fill="#A091FB"/>
  <circle cx="10" cy="10" r="7" fill="none" stroke="#9684EF" opacity=".62" class="pulse">
    <animate attributeName="r" values="4;9;9" dur="2.4s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values=".85;0;0" dur="2.4s" repeatCount="indefinite"/>
  </circle>
</svg>
</script>

  <script type="text/plain" data-file="assets/tool-icons-fallback.svg">
<svg xmlns="http://www.w3.org/2000/svg" width="340" height="46" viewBox="0 0 340 46">
  <title>Java, JavaScript, Selenium, Postman, MongoDB, Git and GitHub Actions</title>
  <g fill="#141D35" stroke="#485A8D">
    <rect x="1" y="1" width="42" height="44" rx="10"/><rect x="50" y="1" width="42" height="44" rx="10"/>
    <rect x="99" y="1" width="42" height="44" rx="10"/><rect x="148" y="1" width="42" height="44" rx="10"/>
    <rect x="197" y="1" width="42" height="44" rx="10"/><rect x="246" y="1" width="42" height="44" rx="10"/>
    <rect x="295" y="1" width="42" height="44" rx="10"/>
  </g>
  <g fill="#DBE5FF" font-family="Arial, sans-serif" font-size="15" font-weight="700" text-anchor="middle">
    <text x="22" y="28">Jv</text><text x="71" y="28">JS</text><text x="120" y="28">Se</text><text x="169" y="28">Pm</text>
    <text x="218" y="28">DB</text><text x="267" y="28">Git</text><text x="316" y="28">CI</text>
  </g>
</svg>
</script>

  <script type="text/plain" data-file="assets/github-link-fallback.svg">
<svg xmlns="http://www.w3.org/2000/svg" width="94" height="26" viewBox="0 0 94 26">
  <title>GitHub</title>
  <rect width="94" height="26" rx="5" fill="#252F56"/>
  <text x="47" y="17.5" fill="white" font-family="Arial, sans-serif" font-size="12" font-weight="700" text-anchor="middle">GITHUB ↗</text>
</svg>
</script>

  <script type="text/plain" data-file="assets/footer-fallback.svg">
<svg xmlns="http://www.w3.org/2000/svg" width="840" height="90" viewBox="0 0 840 90">
  <title>Harshit Verma — QA Automation / SDET</title>
  <defs>
    <linearGradient id="wave"><stop stop-color="#13264F"/><stop offset=".55" stop-color="#253F92"/><stop offset="1" stop-color="#582698"/></linearGradient>
    <linearGradient id="wave2"><stop stop-color="#789BFA"/><stop offset="1" stop-color="#B47CFF"/></linearGradient>
    <style>@media (prefers-reduced-motion: reduce) { .motion { display: none } }</style>
  </defs>
  <path d="M0 28Q168 8 340 34T640 33T840 29V90H0Z" fill="url(#wave)"/>
  <path d="M0 28Q168 8 340 34T640 33T840 29" fill="none" stroke="url(#wave2)" stroke-width="2"/>
  <path d="M0 31Q168 11 340 37T640 36T840 32" fill="none" stroke="#DAE3FF" stroke-width="2" stroke-dasharray="56 840" class="motion">
    <animate attributeName="stroke-dashoffset" values="0;-896" dur="8s" repeatCount="indefinite"/>
  </path>
  <text x="420" y="68" text-anchor="middle" fill="#F3F4FF" font-family="Arial, sans-serif" font-size="24" font-weight="700">Harshit Verma</text>
</svg>
</script>

  <script type="text/plain" data-file="README.md">
<h1 align="center">
  <img src="assets/hero.svg" width="840" alt="Harshit Verma, QA Automation Engineer / SDET with 2.5+ years of experience">
</h1>

<p align="center">
  <img src="assets/typing.svg" width="840" alt="Building test automation for web and APIs">
</p>

<p align="center">
  <a href="#featured-projects"><strong>Explore the projects ↓</strong></a>
  &nbsp;·&nbsp;
  <a href="#contact">Get in touch</a>
</p>

<h2>About Me</h2>

<p>I’m a QA Automation Engineer / SDET with <strong>2.5+ years of experience</strong> testing web applications and APIs. I build browser checks in Java and JavaScript and use the Page Object Model to keep tests readable as applications change. I use Postman, SQL, and MongoDB to investigate failures beyond the UI.</p>

<h2>Technology Stack</h2>

<p align="center">
  <img src="assets/stack.svg" width="840" alt="An animated test workflow spanning browser, API, data, and CI/CD">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/harshitverma2103/harshitverma2103/profile-assets/tool-icons.svg" width="340" alt="Java, JavaScript, Selenium, Postman, MongoDB, Git, and GitHub Actions icons">
</p>

<ul>
  <li><strong>Languages and data</strong> · Java, JavaScript, SQL, MongoDB</li>
  <li><strong>Automation and test design</strong> · Playwright, Selenium WebDriver, TestNG, Page Object Model</li>
  <li><strong>API testing and delivery</strong> · Postman, Git, GitHub, GitHub Actions, Jira, TestRail</li>
</ul>

<h2>What I Do</h2>

<ul>
  <li><strong>UI automation</strong> · Build browser tests around user journeys with Playwright and Selenium WebDriver.</li>
  <li><strong>API testing</strong> · Use Postman to check responses, error cases, and behavior across requests.</li>
  <li><strong>Framework development</strong> · Organize test code around reusable page objects and helpers.</li>
  <li><strong>Regression testing</strong> · Prioritize repeatable checks for critical flows and areas affected by a change.</li>
  <li><strong>CI/CD</strong> · Configure GitHub Actions to run automated checks and surface results.</li>
</ul>

<h2>Featured Projects</h2>

<h3>
  <a href="https://github.com/harshitverma2103/playwright-e2e-framework"><img src="assets/playwright.svg" width="840" alt="Playwright E2E Framework, built with Playwright and JavaScript"></a>
</h3>

<p><strong>Playwright · JavaScript</strong></p>
<p>End-to-end tests for the Practice Software Testing storefront, organized around reusable page objects.</p>
<ul>
  <li>Chromium coverage for registration, login, product search, and sorting.</li>
  <li>Playwright HTML reports, screenshots on failure, and traces on the first retry.</li>
</ul>
<p><a href="https://github.com/harshitverma2103/playwright-e2e-framework"><strong>View the Playwright repository ↗</strong></a></p>

<h3>
  <a href="https://github.com/harshitverma2103/selenium-java-automation"><img src="assets/selenium.svg" width="840" alt="Selenium Java Automation, built with Selenium WebDriver and Java"></a>
</h3>

<p><strong>Java · Selenium WebDriver · Maven · TestNG</strong></p>
<p>Standalone Chrome automation examples for common browser interactions on public practice sites.</p>
<ul>
  <li>Examples cover static and dynamic dropdowns, autocomplete, checkboxes, and login redirects.</li>
  <li>TestNG assertions verify a currency selection and a login redirect in the corresponding examples.</li>
</ul>
<p><a href="https://github.com/harshitverma2103/selenium-java-automation"><strong>View the Selenium repository ↗</strong></a></p>

<h2>GitHub Statistics and Streak</h2>

<p align="center">
  <a href="https://github.com/harshitverma2103#contribution-activity"><img src="https://raw.githubusercontent.com/harshitverma2103/harshitverma2103/profile-assets/activity.svg" width="840" alt="Public GitHub contributions, current streak, and longest streak over the last 365 days"></a>
</p>

<h2>Contribution Snake</h2>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/harshitverma2103/harshitverma2103/profile-assets/snake-dark.svg">
    <img src="https://raw.githubusercontent.com/harshitverma2103/harshitverma2103/profile-assets/snake-light.svg" width="840" alt="An animated snake travels through Harshit Verma’s GitHub contribution grid">
  </picture>
</p>

<p align="center">
  <a href="https://raw.githubusercontent.com/harshitverma2103/harshitverma2103/profile-assets/snake.gif">View the contribution snake as a GIF</a>
</p>

<h2>Contact</h2>

<p>I’m open to conversations about QA automation, SDET opportunities, and test framework design.</p>

<p align="center">
  <a href="https://github.com/harshitverma2103"><img src="https://raw.githubusercontent.com/harshitverma2103/harshitverma2103/profile-assets/github-link.svg" height="26" alt="Harshit Verma on GitHub"></a><!-- LINKEDIN -->
</p>

<p align="center">
  <img src="assets/signal.svg" width="20" height="20" alt="">
  <img src="https://komarev.com/ghpvc/?username=harshitverma2103&amp;label=Profile%20views&amp;color=5146A0&amp;style=flat-square" height="20" alt="Profile view count">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/harshitverma2103/harshitverma2103/profile-assets/footer.svg" width="840" alt="Harshit Verma">
</p>
</script>

  <script type="text/plain" data-file=".github/workflows/profile-assets.yml">
name: Generate profile assets

on:
  workflow_dispatch:
  schedule:
    - cron: '23 3 * * *'

permissions:
  contents: read

concurrency:
  group: github-profile-assets
  cancel-in-progress: false

jobs:
  generate:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    permissions:
      contents: write
    steps:
      - name: Check out artwork
        uses: actions/checkout@v6
        with:
          persist-credentials: false

      - name: Generate contribution snake
        uses: Platane/snk@v3
        with:
          github_user_name: ${{ github.repository_owner }}
          outputs: |
            dist/snake-light.svg?palette=github-light&color_snake=%235B4BD2&color_dots=%23EBEDF3,%23CECBFC,%239F97F3,%237065D8,%234239A0
            dist/snake-dark.svg?palette=github-dark&color_snake=%23AB91FF&color_dots=%23192138,%23304175,%234658A5,%23716CD2,%23A180F4
            dist/snake.gif?color_background=%230D1325&color_snake=%23BB9CFF&color_dots=%23192138,%23304175,%234658A5,%23716CD2,%23A180F4

      - name: Build public contribution and streak card
        env:
          GH_TOKEN: ${{ github.token }}
          PROFILE_LOGIN: ${{ github.repository_owner }}
        run: |
          set -euo pipefail
          first_day="$(date -u -d '364 days ago' +%F)"
          today="$(date -u +%F)"
          now="$(date -u +%FT%TZ)"
          gh api graphql -f login="$PROFILE_LOGIN" \
            -f from="${first_day}T00:00:00Z" -f to="$now" \
            -f query='query($login: String!, $from: DateTime!, $to: DateTime!) {
              user(login: $login) {
                contributionsCollection(from: $from, to: $to) {
                  contributionCalendar {
                    weeks { contributionDays { date contributionCount } }
                  }
                }
              }
            }' > "$RUNNER_TEMP/profile-calendar.json"

          python3 - "$RUNNER_TEMP/profile-calendar.json" "$first_day" "$today" <<'PYTHON'
          import json
          import sys
          from datetime import date, timedelta
          from pathlib import Path

          payload = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
          calendar = payload["data"]["user"]["contributionsCollection"]["contributionCalendar"]
          days = {
              row["date"]: row["contributionCount"]
              for week in calendar["weeks"]
              for row in week["contributionDays"]
          }
          first, today = map(date.fromisoformat, sys.argv[2:])
          counts = [
              days.get((first + timedelta(days=offset)).isoformat(), 0)
              for offset in range((today - first).days + 1)
          ]

          run = longest = current = 0
          for index, count in enumerate(counts):
              run = run + 1 if count else 0
              longest = max(longest, run)
              if index == len(counts) - (1 if counts[-1] else 2):
                  current = run

          svg = """<svg xmlns="http://www.w3.org/2000/svg" width="840" height="170" viewBox="0 0 840 170">
            <title>Public GitHub contributions and streaks</title>
            <defs>
              <linearGradient id="panel"><stop stop-color="#111A30"/><stop offset="1" stop-color="#21193D"/></linearGradient>
            </defs>
            <rect x="1" y="1" width="838" height="168" rx="18" fill="url(#panel)" stroke="#495587" stroke-width="2"/>
            <path d="M280 57v89m280-89v89" stroke="#4E577B"/>
            <text x="420" y="37" fill="#B5C4EB" text-anchor="middle" font-family="ui-monospace, Consolas, monospace" font-size="19" letter-spacing="2">PUBLIC GITHUB ACTIVITY · LAST 365 DAYS</text>
            <g fill="#EEF1FF" text-anchor="middle" font-family="Arial, sans-serif" font-size="43" font-weight="700">
              <text x="140" y="103">{total}</text>
              <text x="420" y="103" fill="#AFC0FF">{current}</text>
              <text x="700" y="103" fill="#D6B7FF">{longest}</text>
            </g>
            <g fill="#D9E1FA" text-anchor="middle" font-family="Arial, sans-serif" font-size="23">
              <text x="140" y="137">Contributions</text>
              <text x="420" y="137">Current streak</text>
              <text x="700" y="137">Longest streak</text>
            </g>
          </svg>"""
          Path("dist/activity.svg").write_text(svg.format(
              total=f"{sum(counts):,}", current=f"{current} d", longest=f"{longest} d",
          ), encoding="utf-8")
          PYTHON

      - name: Cache artwork and fall back to bundled SVGs
        run: |
          set -euo pipefail
          cache_svg() {
            local output="$1" fallback="$2" url="$3" candidate
            candidate="$(mktemp)"
            if curl --fail --silent --show-error --location --proto '=https' \
                --max-time 12 --max-filesize 200000 --output "$candidate" "$url" &&
              python3 -c 'import sys, xml.etree.ElementTree as ET; sys.exit(ET.parse(sys.argv[1]).getroot().tag != "{http://www.w3.org/2000/svg}svg")' "$candidate"; then
              cp "$candidate" "dist/$output"
            else
              echo "::warning::Using bundled artwork for $output"
              cp "$fallback" "dist/$output"
            fi
            rm -f "$candidate"
          }
          cache_svg tool-icons.svg assets/tool-icons-fallback.svg \
            'https://skillicons.dev/icons?i=java,js,selenium,postman,mongodb,git,githubactions&theme=dark'
          cache_svg github-link.svg assets/github-link-fallback.svg \
            'https://img.shields.io/badge/GitHub-252F56?style=for-the-badge&logo=github&logoColor=white'
          cache_svg footer.svg assets/footer-fallback.svg \
            'https://capsule-render.vercel.app/api?type=waving&height=100&section=footer&color=0%3A13264F%2C55%3A253F92%2C100%3A582698&text=Harshit%20Verma&fontColor=F3F4FF&fontSize=26&fontAlignY=65&animation=fadeIn'

      - name: Publish generated artwork
        uses: peaceiris/actions-gh-pages@v4
        with:
          github_token: ${{ github.token }}
          publish_branch: profile-assets
          publish_dir: dist
          keep_files: true
          disable_nojekyll: true
</script>
  <script>
    const files = Object.fromEntries(Array.from(document.querySelectorAll("script[data-file]"),
      (element) => [element.dataset.file, element.textContent.replace(/^\n/, "")]
    ));
    const artworkPrefix = "https://raw.githubusercontent.com/harshitverma2103/harshitverma2103/profile-assets/";
    const workflowPath = ".github/workflows/profile-assets.yml";
    const linkedinInput = document.getElementById("linkedin");
    const profile = document.getElementById("profile");
    const readmeSource = document.getElementById("readme-source");

    function svgUrl(source) {
      return URL.createObjectURL(new Blob([source], { type: "image/svg+xml" }));
    }

    const previews = {
      "tool-icons.svg": svgUrl(files["assets/tool-icons-fallback.svg"]),
      "github-link.svg": svgUrl(files["assets/github-link-fallback.svg"]),
      "footer.svg": svgUrl(files["assets/footer-fallback.svg"]),
      "activity.svg": svgUrl("\u003csvg xmlns=\"http://www.w3.org/2000/svg\" width=\"840\" height=\"170\" viewBox=\"0 0 840 170\">\n  \u003ctitle>Public GitHub contributions and streaks\u003c/title>\n  \u003cdefs>\n    \u003clinearGradient id=\"panel\">\u003cstop stop-color=\"#111A30\"/>\u003cstop offset=\"1\" stop-color=\"#21193D\"/>\u003c/linearGradient>\n  \u003c/defs>\n  \u003crect x=\"1\" y=\"1\" width=\"838\" height=\"168\" rx=\"18\" fill=\"url(#panel)\" stroke=\"#495587\" stroke-width=\"2\"/>\n  \u003cpath d=\"M280 57v89m280-89v89\" stroke=\"#4E577B\"/>\n  \u003ctext x=\"420\" y=\"37\" fill=\"#B5C4EB\" text-anchor=\"middle\" font-family=\"ui-monospace, Consolas, monospace\" font-size=\"19\" letter-spacing=\"2\">PUBLIC GITHUB ACTIVITY · LAST 365 DAYS\u003c/text>\n  \u003cg fill=\"#EEF1FF\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-size=\"43\" font-weight=\"700\">\n    \u003ctext x=\"140\" y=\"103\">—\u003c/text>\n    \u003ctext x=\"420\" y=\"103\" fill=\"#AFC0FF\">—\u003c/text>\n    \u003ctext x=\"700\" y=\"103\" fill=\"#D6B7FF\">—\u003c/text>\n  \u003c/g>\n  \u003cg fill=\"#D9E1FA\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-size=\"23\">\n    \u003ctext x=\"140\" y=\"137\">Contributions\u003c/text>\n    \u003ctext x=\"420\" y=\"137\">Current streak\u003c/text>\n    \u003ctext x=\"700\" y=\"137\">Longest streak\u003c/text>\n  \u003c/g>\n\u003c/svg>"),
      "snake-light.svg": svgUrl("\u003csvg xmlns=\"http://www.w3.org/2000/svg\" width=\"840\" height=\"156\" viewBox=\"0 0 840 156\">\n  \u003ctitle>Snake layout preview using a sample grid\u003c/title>\n  \u003cdefs>\n    \u003cpattern id=\"grid\" width=\"17\" height=\"17\" patternUnits=\"userSpaceOnUse\">\n      \u003crect x=\"1\" y=\"1\" width=\"13\" height=\"13\" rx=\"3\" fill=\"#262E48\"/>\n    \u003c/pattern>\n  \u003c/defs>\n  \u003crect x=\"1\" y=\"1\" width=\"838\" height=\"154\" rx=\"18\" fill=\"#101629\" stroke=\"#485483\" stroke-width=\"2\"/>\n  \u003crect x=\"29\" y=\"32\" width=\"782\" height=\"85\" fill=\"url(#grid)\"/>\n  \u003cpath d=\"M104 82h119v-17h85V48h102v17h85v17h102\" fill=\"none\" stroke=\"#A588FF\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"50 680\">\n    \u003canimate attributeName=\"stroke-dashoffset\" values=\"30;-685\" dur=\"7s\" repeatCount=\"indefinite\"/>\n  \u003c/path>\n  \u003ctext x=\"420\" y=\"139\" fill=\"#B1BDDC\" font-size=\"14\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\">SAMPLE GRID · REPLACED BY YOUR CONTRIBUTIONS ON GITHUB\u003c/text>\n\u003c/svg>"),
      "views.svg": svgUrl("\u003csvg xmlns=\"http://www.w3.org/2000/svg\" width=\"98\" height=\"20\" viewBox=\"0 0 98 20\">\n  \u003ctitle>Profile views\u003c/title>\n  \u003crect width=\"98\" height=\"20\" rx=\"3\" fill=\"#2C2454\"/>\n  \u003ctext x=\"49\" y=\"14\" fill=\"#E6DFFF\" font-size=\"11\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\">Profile views\u003c/text>\n\u003c/svg>")
    };
    previews["snake-dark.svg"] = previews["snake-light.svg"];

    const localImages = Object.fromEntries(
      Object.entries(files)
        .filter(([path]) => path.startsWith("assets/"))
        .map(([path, source]) => [path, svgUrl(source)])
    );

    function readme() {
      const text = linkedinInput.value.trim();
      let linkedin = "";
      linkedinInput.setCustomValidity("");
      if (text) {
        const match = text.match(/^https:\/\/(?:[a-z]{2}\.|www\.)?linkedin\.com\/in\/([a-z0-9%_-]+)\/?(?:[?#].*)?$/i);
        if (match) {
          linkedin = ' &nbsp;·&nbsp; <a href="https://www.linkedin.com/in/' + match[1] + '/">LinkedIn</a>';
        } else {
          linkedinInput.setCustomValidity("Enter an HTTPS LinkedIn profile URL from linkedin.com/in/.");
        }
      }
      return files["README.md"].replace("<!-- LINKEDIN -->", linkedin);
    }

    function refresh() {
      const source = readme();
      readmeSource.value = source;
      const template = document.createElement("template");
      template.innerHTML = source;
      for (const image of template.content.querySelectorAll("img, source")) {
        const attribute = image.localName === "source" ? "srcset" : "src";
        const path = image.getAttribute(attribute);
        const preview = path.startsWith(artworkPrefix)
          ? previews[path.slice(artworkPrefix.length)]
          : localImages[path] || previews["views.svg"];
        image.setAttribute(attribute, preview);
      }
      const gif = template.content.querySelector('a[href$="/snake.gif"]');
      gif.textContent = "The GIF link works after the first GitHub Actions run.";
      gif.removeAttribute("href");
      for (const heading of template.content.querySelectorAll("h2")) {
        heading.id = heading.textContent.toLowerCase().replaceAll(" ", "-");
      }
      profile.replaceChildren(template.content);
    }

    const encoder = new TextEncoder();
    const crcTable = Array.from({ length: 256 }, (_, index) => {
      let value = index;
      for (let bit = 0; bit < 8; bit++) {
        value = (value >>> 1) ^ (value & 1 ? 0xedb88320 : 0);
      }
      return value >>> 0;
    });

    function zipHeader(size, fields) {
      const bytes = new Uint8Array(size);
      const view = new DataView(bytes.buffer);
      for (const [offset, value, width] of fields) {
        if (width === 4) view.setUint32(offset, value, true);
        else view.setUint16(offset, value, true);
      }
      return bytes;
    }

    function buildZip(contents) {
      const local = [];
      const central = [];
      let offset = 0;
      let centralLength = 0;
      for (const [path, source] of Object.entries(contents)) {
        const name = encoder.encode(path);
        const data = encoder.encode(source);
        let crc = 0xffffffff;
        for (const byte of data) crc = (crc >>> 8) ^ crcTable[(crc ^ byte) & 0xff];
        crc = (crc ^ 0xffffffff) >>> 0;

        const header = zipHeader(30, [
          [0, 0x04034b50, 4], [4, 20, 2], [12, 33, 2], [14, crc, 4],
          [18, data.length, 4], [22, data.length, 4], [26, name.length, 2]
        ]);
        const directory = zipHeader(46, [
          [0, 0x02014b50, 4], [4, 20, 2], [6, 20, 2], [14, 33, 2], [16, crc, 4],
          [20, data.length, 4], [24, data.length, 4], [28, name.length, 2], [42, offset, 4]
        ]);
        local.push(header, name, data);
        central.push(directory, name);
        offset += header.length + name.length + data.length;
        centralLength += directory.length + name.length;
      }
      const entries = Object.keys(contents).length;
      const end = zipHeader(22, [
        [0, 0x06054b50, 4], [8, entries, 2], [10, entries, 2],
        [12, centralLength, 4], [16, offset, 4]
      ]);
      return new Blob([...local, ...central, end], { type: "application/zip" });
    }

    function download(blob, name) {
      const anchor = document.createElement("a");
      anchor.href = URL.createObjectURL(blob);
      anchor.download = name;
      document.body.append(anchor);
      anchor.click();
      anchor.remove();
      setTimeout(() => URL.revokeObjectURL(anchor.href), 1000);
    }

    linkedinInput.addEventListener("change", refresh);
    document.getElementById("workflow-source").value = files[workflowPath];
    for (const button of document.querySelectorAll("[data-download]")) {
      button.addEventListener("click", () => {
        const markdown = readme();
        if (!linkedinInput.reportValidity()) return;
        const path = button.dataset.download;
        if (path === "bundle") {
          download(buildZip({ ...files, "README.md": markdown }), "harshit-verma-github-profile.zip");
        } else {
          const source = path === "README.md" ? markdown : files[path];
          download(new Blob([source], { type: "text/plain;charset=utf-8" }), path.split("/").at(-1));
        }
      });
    }

    refresh();
  </script>
</body>
</html>
