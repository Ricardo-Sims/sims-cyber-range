# Operation Lighthouse — public intelligence archive

**Scope:** Source-linked, educational defensive cyber threat intelligence. Operation Lighthouse is not a live feed, scanner, threat-blocking service or replacement for an organization's own assessment. The initial v2.20 release provided an empty archive framework; v2.21 added the inaugural approved daily briefing, SCR-LH-20261223; v2.22 added SCR-LH-20261224; v2.23 added SCR-LH-20261225; v2.24 added SCR-LH-20261226; v2.33 added SCR-LH-20261227; v2.34 added SCR-LH-20261228; v2.36 added SCR-LH-20261229; v2.37 added SCR-LH-20261230; v2.38 added SCR-LH-20261231; v2.40 added SCR-LH-20270101; v2.41 adds SCR-LH-20270102.

## Editorial workflow

1. Collect the private daily briefing. Verify material claims against primary public advisories, affected vendors and independent sources when needed. Track actual retrieval dates and preserve uncertainty.
2. Write a **separate sanitized public edition**. Exclude private case records, raw evidence, personal identifiers, unpublished indicators, credentials, sensitive operational details and exploit instructions.
3. Include a stable briefing ID (e.g. `SCR-LH-YYYYMMDD`, with a suffix for subsequent editions), title, publication date, source publication/event dates, retrieval date, category, executive summary, verified findings, affected technology, exploitation status where verified, confidence rationale, limitations, defensive actions and direct source links. Label uncertain items as unknown; distinguish source reports and analyst inference.
4. Obtain explicit maintainer approval for the exact report and public destination. A scheduled private briefing is not authorization to publish it.
5. Add the approved canonical Markdown report under `intelligence/briefings/`, a static HTML rendering of exactly the same approved public text, and its matching public article in `intelligence.html`. Link the HTML report from the card, preserve the Markdown source in the repository, and register each HTML report in `REPORTS` in `tools/perimeter/validate.py`. The report gets a direct back link to the archive and synchronized portfolio release footer. Feature the three latest approved editions in `#featured-briefings`, newest publication first. Move displaced cards into `#briefings #archive-list`, newest first; preserve each stable card ID and report URL, with each card present exactly once across the two sections. Use a stable report ID and date; link the detailed artifact; never silently overwrite a published assessment without a revision note. Keep the earlier-archive empty-state panel hidden when older cards exist; show it when the earlier archive is empty. Maintain the archive count via the actual cards, not a manual statistic.
6. Use the protected portfolio release workflow: version/date metadata, README and changelog, source/link and privacy checks, Perimeter tests, five required CI jobs, merge only after approval, deployment and mobile verification. No purported automation, private-to-public sync or draft export is permitted.

## Archive card format

The following is a markup template, not an actual briefing. Populate only after approval; use the matching category value: `daily`, `vulnerability`, `malware` or `advisory`.

```html
<article class="panel" data-category="daily">
  <div class="id">SCR-LH-YYYYMMDD / Daily briefing</div>
  <p class="project-date">Published · YYYY-MM-DD</p>
  <h3>Reviewed report title</h3>
  <p>Sanitized summary, with any material uncertainty preserved.</p>
  <a class="report" href="intelligence/briefings/SCR-LH-YYYYMMDD.html">Read briefing</a>
</article>
```

The search and category controls appear only when earlier archived cards exist; they do not hide the three featured editions. They filter pre-rendered public articles locally, have a live result count and require no network, credentials or external dependencies. With JavaScript disabled, approved article cards remain readable. Do not add actual report drafts to the public repository prior to approval.
