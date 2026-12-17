import { readFile, writeFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';

const query = `
query ($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        weeks { contributionDays { contributionCount date } }
      }
    }
  }
}
`;

async function fetchCalendar(username) {
  const token = process.env.GH_TOKEN;
  if (!token) {
    throw new Error('Set GH_TOKEN to fetch the GitHub contribution calendar.');
  }

  const response = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'github-profile-activity',
    },
    body: JSON.stringify({ query, variables: { login: username } }),
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) {
    throw new Error(`GitHub GraphQL request failed with HTTP ${response.status}.`);
  }
  return response.json();
}

function weeklyActivity(response) {
  if (response.errors?.length) {
    throw new Error(response.errors[0].message);
  }

  const calendar = response.data?.user?.contributionsCollection?.contributionCalendar;
  const weeks = calendar?.weeks.map(({ contributionDays }) => contributionDays)
    .filter((days) => days.length)
    .slice(-13);
  if (!weeks?.length) {
    throw new Error('The contribution calendar returned no dated weeks.');
  }

  return weeks.map((days) => ({
    start: days[0].date,
    end: days.at(-1).date,
    count: days.reduce((total, { contributionCount }) => total + contributionCount, 0),
  }));
}

const month = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' });
const number = new Intl.NumberFormat('en-US');

function displayDate(value) {
  const date = new Date(value);
  return `${date.getUTCDate()} ${month.format(date)}`;
}

function escapeXml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function render(weeks) {
  const counts = weeks.map(({ count }) => count);
  const maximum = Math.max(...counts);
  const total = counts.reduce((sum, count) => sum + count, 0);
  const first = displayDate(weeks[0].start);
  const last = displayDate(weeks.at(-1).end);
  const summary = `${number.format(total)} public contributions · ${first}–${last}`;
  const description = `Weekly public contributions from ${first} to ${last}. Weekly totals: ${counts.join(', ')}.`;
  const spacing = 710 / weeks.length;
  const bars = weeks.map(({ start, end, count }, index) => {
    const x = 85 + index * spacing;
    const height = Math.max(2, 121 * count / Math.max(1, maximum));
    const label = escapeXml(`${start} to ${end}: ${count} contributions`);
    return `    <rect x="${x.toFixed(2)}" y="${(224 - height).toFixed(2)}" width="${(spacing - 12).toFixed(2)}" `
      + `height="${height.toFixed(2)}" rx="4" fill="url(#bar)" opacity="${count ? 1 : 0.32}"><title>${label}</title></rect>`;
  }).join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 272" role="img" aria-labelledby="title desc">
  <title id="title">Weekly contribution activity</title>
  <desc id="desc">${description}</desc>
  <defs>
    <linearGradient id="bar" x1="0" x2="0" y1="0" y2="1">
      <stop stop-color="#A6AAFF"/><stop offset="1" stop-color="#6653D8"/>
    </linearGradient>
    <linearGradient id="edge">
      <stop stop-color="#365890"/><stop offset="1" stop-color="#6C51A2"/>
    </linearGradient>
  </defs>
  <rect x="1" y="1" width="878" height="270" rx="20" fill="#101427" stroke="url(#edge)" stroke-width="1.5"/>
  <g font-family="system-ui, -apple-system, Segoe UI, sans-serif" fill="#CDD8F7">
    <text x="34" y="51" font-size="33" font-weight="680" fill="#E7E3FF">Weekly contribution activity</text>
    <text x="35" y="81" font-size="22">${summary}</text>
    <text x="67" y="111" text-anchor="end" font-size="19">${maximum}</text>
    <text x="67" y="230" text-anchor="end" font-size="19">${maximum ? '0' : ''}</text>
    <text x="85" y="251" font-size="18">${first}</text>
    <text x="786" y="251" text-anchor="end" font-size="18">${last}</text>
  </g>
  <path d="M81 103H795M81 163.5H795M81 224H795" fill="none" stroke="#343B5E"/>
  <g>
${bars}
  </g>
</svg>
`;
}

const { values: options } = parseArgs({
  options: {
    username: { type: 'string' },
    output: { type: 'string' },
    'calendar-file': { type: 'string' },
  },
});

if (!options.username || !options.output) {
  throw new Error('Usage: node scripts/render-activity.mjs --username USER --output FILE [--calendar-file FILE]');
}

const response = options['calendar-file']
  ? JSON.parse(await readFile(options['calendar-file'], 'utf8'))
  : await fetchCalendar(options.username);
await writeFile(options.output, render(weeklyActivity(response)), 'utf8');
