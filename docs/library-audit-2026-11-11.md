# Library audit: 11 November 2026

This maintenance audit covers the published library, its source links, navigation, charts, CV examples, translations and vacancy inventory. It does not turn historical collections into complete datasets or complete the unfinished worldwide job search. The private backlog was empty at the start.

## Published changes

| Area | Result |
| --- | --- |
| Jobs | Attempted all 62 active sources and all 37 historical Unknown sources. Retained 43, removed 13 explicitly closed/expired listings and moved six unavailable or generic destinations to Unknown. Added four verified listings: Magnet Forensics, Metegrity, CAKE.com and Elektrum Lietuva. Three were leads from the October CV study. The resulting sample has 47 jobs across 23 countries and all six regions. |
| History | Preserved previous statuses and evidence. One previously Unknown Boels listing now returns 410 Gone. The history has 89 records, including 42 Unknown records. A blocked page is not treated as proof of closure. |
| Job charts | Consolidated equivalent API and LLM labels before aggregation and deduplicated each vacancy's tool list, so spelling variants no longer split one tool category across multiple bars or filters. Historical snapshots retain their original labels. |
| CV | Rechecked all 17 source leads from the earlier requirements study. Marked Parallel Partners expired and Capitec filled; they remain historical requirements examples. Corrected CAKE.com's current residence/work-eligibility restriction to the Balkans or the Philippines. The observatory now also uses the confirmed BScEcon award title. |
| EU loan | Updated the disbursed portion of the €90bn ceiling to approximately €24.1bn. This is the sum of the Commission's rounded component figures as of 5 November, not a loss estimate or all EU aid. The chart's undistributed balance is €65.9bn. |
| Civilian harm | Replaced the July–August comparison with matched January–September periods: 8,371 in 2024, 11,176 in 2025 and 17,781 in 2026. Separate deaths/injuries remain available in the detail. Replaced preliminary September information with the complete September report. |
| Civilian comparison | OHCHR's cumulative verified Ukrainian civilian death count is 17,605 through 30 September, including revisions to earlier records. It was read from the new report, not calculated by adding September to the old total. Iraq and Libya source figures were rechecked and are unchanged. Their periods and methods remain distinct. |
| Military losses | Retained CSIS's February 2022–June 2026 estimates and ranges, explicitly naming CSIS in the chart headlines. Added links to the BBC/Mediazona named records and methodology. No invented November estimate, named-death total, or inference from body exchanges. |
| Exchanges | Added the UAE's completed 23 October exchange of 270 people per side. The selected POW events now total 715 per side. The separate UAE cumulative statement is 8,537 across 27 mediation rounds, both sides combined. Selected remains exchanges retain their dates and limitations. |
| Religion and philosophy | Checked the published source destinations and reviewed the conceptual foundations against OCA, Vatican, Quran, Access to Insight, Jinja Honcho and Stanford material. No new numerical rankings or supposed universal doctrine added. Existing doctrinal provenance and review dates remain. |
| NATO and war catalogues | Reviewed navigation, arithmetic, filters, provenance and source accessibility. The supplied image's historical rows remain claims awaiting individual verification; the 127 duration and 55 outcome records remain selected reference collections. |
| Gender and political profile | Preserved the direct-voice conceptual argument, substance-abuse analogy, personal profile and dating speech. Did not restore previously removed placeholder material. |
| Localization | Updated revised prose and chart labels together in EN, FR, JA and RU. Reused existing translated templates for changed counts and dates, and directly authored the new prose. Coverage testing is not a claim of independent native-speaker review. |

## Job reconciliation and unfinished work

- Previous active pool: **62 = 43 retained + 13 closed + 6 Unknown**.
- Published pool: **47 = 43 retained + 4 new**; no historical restorations.
- Role focus: **29 developer, 3 manager, 5 team lead, 6 analyst, 4 product owner**.
- Historical Unknown: **42 = 37 previous − 1 confirmed closed + 6 newly uncertain**.
- A Registrų centras result looked live in search but returned HTTP 410 on direct retrieval; it was not published.
- Daycoval still exposes an application control while its ATS data says `frozen`. WNS's historical analyst page still lacks responsibilities and qualifications. Neither is promoted.
- Country/source inventories, local-language searches and all five role-family discovery lanes remain incomplete. This audit includes targeted follow-up and ten discovery queries, not a fresh exhaustive country-by-country search. Nedbank, Softtest and Santander leads remain unverified and are carried forward.
- `data/search-runs.json` records the source checks, transitions, pending leads and inherited country work. `data/cv-market-audit.json` preserves the original October study and adds a separately dated follow-up.

## Current source evidence

- [European Commission, 5 November 2026](https://enlargement.ec.europa.eu/news/commission-disburses-eur436-billion-ukraine-under-eur90-billion-ukraine-support-loan-2026-11-05_en): €3.2bn + €3.7bn MFA, €0.8bn Facility top-up, €16.4bn defence. These rounded values sum to €24.1bn.
- [OHCHR, September 2026](https://ukraine.ohchr.org/en/Protection-of-Civilians-in-Armed-Conflict-September-2026) and [report PDF](https://ukraine.ohchr.org/sites/default/files/2026-10/Ukraine%20-%20protection%20of%20civilians%20in%20armed%20conflict%20(September%202026)_ENG.pdf): latest complete monthly report found on the audit date; the matched-period totals are deaths plus injuries. Cumulative deaths include retrospective revisions.
- [UAE Ministry of Foreign Affairs, 23 October 2026](https://www.mofa.gov.ae/en/MediaHub/News/2026/10/23/UAE-Russia-Ukraine): completed exchange and separate cumulative mediation totals. Announced future swaps are not counted.
- [CSIS, 1 July 2026](https://www.csis.org/analysis/russian-blood-and-treasure-ballooning-costs-putins-war), [Mediazona methods](https://zona.media/casualties) and [named records](https://200.zona.media/): different evidence types, not interchangeable counts.
- [Iraq Body Count](https://www.iraqbodycount.org/) and [Airwars Libya](https://airwars.org/conflicts/all-belligerents-in-libya-2011/): unchanged source figures with their existing limitations.

## Verification and limits

The baseline test suite passed before edits. Final checks cover the revised data, four-language coverage, 80 language/route views, desktop/mobile overflow and scrolling, maps and country totals, chart arithmetic, CV generation and transcript parity. The source-availability register records 71 distinct public destinations; 62 returned 200, six returned 403 and three returned 202 challenge responses. An HTTP response alone does not validate a source's claims. Accessible alternatives were used for the new finance figures; challenged historical citations were retained without pretending that every source was freshly verified.

Raw fetched pages and working scripts remain ignored under `test-results/`. No backlog inputs, pasted CV adverts or session drafts are published. The dating-speech source and all four transcript downloads must remain byte-for-byte unchanged.
