"""Render weekly public GitHub contributions as a standalone SVG."""

import argparse
from datetime import date
from html import escape
import json
import os
from pathlib import Path
from urllib.request import Request, urlopen


QUERY = """
query ($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        weeks { contributionDays { contributionCount date } }
      }
    }
  }
}
"""


def fetch_calendar(username):
    request = Request(
        "https://api.github.com/graphql",
        data=json.dumps({"query": QUERY, "variables": {"login": username}}).encode(),
        headers={
            "Authorization": f"Bearer {os.environ['GH_TOKEN']}",
            "Content-Type": "application/json",
            "User-Agent": "github-profile-activity",
        },
    )
    with urlopen(request, timeout=30) as response:
        return json.load(response)


def weekly_activity(response):
    if response.get("errors"):
        raise ValueError(response["errors"][0]["message"])
    weeks = response["data"]["user"]["contributionsCollection"]["contributionCalendar"]["weeks"]
    recent = [week["contributionDays"] for week in weeks if week["contributionDays"]][-13:]
    if not recent:
        raise ValueError("The contribution calendar returned no dated weeks.")
    counts = [sum(day["contributionCount"] for day in week) for week in recent]
    return recent, counts


def display_date(value):
    return date.fromisoformat(value).strftime("%d %b").lstrip("0")


def render(weeks, counts):
    maximum = max(counts)
    total = sum(counts)
    first = display_date(weeks[0][0]["date"])
    last = display_date(weeks[-1][-1]["date"])
    summary = escape(f"{total:,} public contributions · {first}–{last}")
    description = escape(f"Weekly public contributions from {first} to {last}. Weekly totals: "
                         + ", ".join(str(count) for count in counts) + ".")
    bars = []
    spacing = 710 / len(counts)
    for index, count in enumerate(counts):
        x = 85 + index * spacing
        height = 121 * count / max(1, maximum)
        week_start = weeks[index][0]["date"]
        week_end = weeks[index][-1]["date"]
        label = f"{week_start} to {week_end}: {count} contributions"
        bars.append(f'    <rect x="{x:.2f}" y="{224 - max(2, height):.2f}" width="{spacing - 12:.2f}" '
                    f'height="{max(2, height):.2f}" rx="4" fill="url(#bar)" opacity="{1 if count else .32}">'
                    f'<title>{label}</title></rect>')
    bar_markup = "\n".join(bars)
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 272" role="img" aria-labelledby="title desc">
  <title id="title">Weekly contribution activity</title>
  <desc id="desc">{description}</desc>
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
    <text x="35" y="81" font-size="22">{summary}</text>
    <text x="67" y="111" text-anchor="end" font-size="19">{maximum}</text>
    <text x="67" y="230" text-anchor="end" font-size="19">{'0' if maximum else ''}</text>
    <text x="85" y="251" font-size="18">{first}</text>
    <text x="786" y="251" text-anchor="end" font-size="18">{last}</text>
  </g>
  <path d="M81 103H795M81 163.5H795M81 224H795" fill="none" stroke="#343B5E"/>
  <g>
{bar_markup}
  </g>
</svg>
"""


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--username", required=True)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--calendar-file", type=Path, help="Local GitHub GraphQL response for offline rendering")
    arguments = parser.parse_args()
    if arguments.calendar_file:
        response = json.loads(arguments.calendar_file.read_text(encoding="utf-8"))
    else:
        response = fetch_calendar(arguments.username)
    arguments.output.write_text(render(*weekly_activity(response)), encoding="utf-8")


if __name__ == "__main__":
    main()
