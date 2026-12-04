# Fundex Global and Beyond the Prompt 2027: search and AI-discovery report

*3 December 2026 · branch `seo/search-discovery` (commits `df8f099`, `8109991`), not merged and not deployed.*
*Status key: **DONE** = implemented on the branch and tested locally · **RECOMMENDED** = needs Nahid's decision, access or copy approval · **UNAVAILABLE** = could not be checked without access.*
*This report promises no rankings or traffic. It has no invented analytics, testimonials, partners, attendance or speakers. Every number below was measured on 3 Dec 2026 or is marked as coming from an earlier session.*

---

## 1. Top 5 priorities

| # | Priority | Why it matters | Status |
|---|---|---|---|
| 1 | **Ship the prerendered site** (this branch). Every URL now returns its own HTML with content, title, description, canonical, social card and structured data, plus a real 404. | Today every URL on the live site returns the same 2.3 KB empty shell with the home page title. Crawlers that don't run JavaScript see nothing. That includes LinkedIn, Facebook and most AI crawlers. Google sees the content only after a deferred render. | **DONE on branch** · deploy needs Nahid's yes |
| 2 | **Verify Google Search Console and Bing Webmaster Tools.** Submit the sitemap and request indexing for `/hackathon`, `/hackathon/register` and `/hackathon/speakers`. | Without these there is no baseline and no way to see indexing problems. Bing also feeds Copilot and ChatGPT search results. Registration closes 20 Jan, so indexing time matters. | **UNAVAILABLE** (no access) · 15 min once access exists |
| 3 | **Fix or retire `hackathon.fundexglobal.vc`.** It has no DNS record (NXDOMAIN on Google DNS), so the redirect in `vercel.json` never runs. | Anyone typing or clicking that address gets "site can't be reached". | **RECOMMENDED** · DNS owner adds a CNAME and the domain in Vercel |
| 4 | **Get listed where builders look, and earn links from partners.** Hackathons Australia, Hackathon.com, dev.events and AllHackathons were planned for 1–4 Dec. Add Luma, the LaunchVic/ANZ startup calendar, uni club calendars, and "partner of" links from n8n, Lovable, Perfect Corp and Deakin DSC. | Event searches are mostly answered by aggregators. The site has no inbound links that search engines can find (a brand search returned nothing on 3 Dec). | **RECOMMENDED** · nothing submitted (§8) |
| 5 | **Turn on privacy-friendly measurement before the January peak:** Vercel Web Analytics (cookieless), a UTM convention, and a weekly registration-source report from the existing "How did you hear about us?" field. | There is no analytics of any kind today, so registrations can't be attributed to search, AI assistants or listings. | **RECOMMENDED** (§11) |

Also worth doing soon: link the home page to the event (the home page body never mentions it), and give the conference its own section with a time and a way to attend (§5).

---

## 2. Verified current state (live site, 3 Dec 2026)

| Check | Finding | Evidence |
|---|---|---|
| Stack and deploys | React 18 + Vite 5 + Tailwind single-page app. Vercel deploys `main` to production on every push (GitHub `mdriad8/fundex`). `fix/original-design-fixes` = `main` = `74d01f5`. | `git rev-list`; sibling notes 14 Nov (GitHub Deployments API) |
| Preferred domain | `https://www.fundexglobal.vc` | `https://fundexglobal.vc/` → 308 → www. `http://fundexglobal.vc/` → 308 → https apex → 308 → www (2 hops, Vercel default). HSTS on. |
| `hackathon.fundexglobal.vc` | **No DNS record** (Google DNS status 3 NXDOMAIN for A and CNAME). The redirect rule in `vercel.json` can't fire. | `dns.google/resolve` |
| Rendering | Every route returns the same 2,332-byte HTML: `<div id="root"></div>`, title "Fund'ex \| Strategy & Execution Partner for Founders", `og:url` = home. Per-page titles exist only after JavaScript runs (react-helmet-async). | Node `fetch` of `/`, `/hackathon`, `/hackathon/register` etc. |
| Status codes | **Soft 404s:** `/does-not-exist`, `/Services`, `/index.html`, `/llms.txt` and `/hackathon?utm_source=x` all return 200 with the shell. `/hackathon/` and `/hackathon` both return 200. | probe output |
| Crawler access | OAI-SearchBot, PerplexityBot, Googlebot, Bingbot, ClaudeBot and GPTBot all get HTTP 200 (no bot blocking), but all get the empty shell. | user-agent probes |
| robots.txt | `Allow: /`, `Disallow: /api/`, sitemap line. No AI-crawler distinctions. | live file |
| sitemap.xml | 12 hand-maintained URLs. Missing `/hackathon/speakers`, `/hackathon/partners`, `/hackathon/team` and the four `/hackathon/apply/*` pages. No `lastmod`. | live file |
| Structured data | One static `Organization` block in `index.html` (logo = favicon 192×192, ABN as `taxID`). The same block appears on every URL. No WebSite, BreadcrumbList or Event. | live HTML |
| Social cards | `og:title`, `og:url` and `og:image` are the home page's on every URL in raw HTML. LinkedIn and Facebook don't run JavaScript, so **every shared hackathon link shows the home card**. No `twitter:title/description/image`. | live HTML |
| Analytics | None. No GA4, no Vercel Analytics, no tag manager. The privacy policy says "This website does not use advertising or analytics cookies." | repo grep, `/privacy` |
| Search Console / Bing | No `google-site-verification` TXT on the apex, no verification meta tag or file, no `BingSiteAuth.xml`. Probably not verified; **access is needed to confirm**. | DNS TXT, repo |
| Email DNS (FYI) | SPF present; **`_dmarc` still missing** (flagged as a blocker on 15 Nov). | `dns.google` |
| Caching | Hashed `/assets/*` files served with `max-age=0, must-revalidate`. | response headers |
| In the index today | A web search on 3 Dec for `"Beyond the Prompt" 2027 hackathon Fundex` and for `Fundex Global Melbourne fundexglobal.vc` returned **no result for the site or event**. The brand query surfaced Findex (a different firm). | WebSearch |

**Positioning check (Capital • Strategy • Execution).** The live copy says "Strategy · Execution · Growth" and the footer says Fund'ex does not give financial product advice or arrange investments. That disclaimer is good and should stay. No page claims Fundex is a fund, an accelerator or AFSL-licensed. No page mentions Baazar or Silent Intent. **RECOMMENDED:** to bring in "Capital" without implying a fund, use "capital readiness" (business plans, pitch materials, investor-ready numbers) and keep the disclaimer next to it (§5). The Speakers page and the "get involved" copy presented Sun 24 Jan in Melbourne as a fixed date. **DONE:** both now say "proposed" or "to be confirmed", and the online programme is described separately.

---

## 3. Baseline and access

| Source | Status | What is needed |
|---|---|---|
| Google Search Console | **UNAVAILABLE** | Nahid (or whoever controls DNS) adds a Domain property for `fundexglobal.vc` using a TXT record. Then: submit `https://www.fundexglobal.vc/sitemap.xml`, inspect `/hackathon`, request indexing. |
| GA4 | **UNAVAILABLE** (none installed) | Decide between Vercel Web Analytics (cookieless, no banner, fits the current privacy wording) and GA4 (needs a consent banner and a privacy policy update). Recommendation: Vercel Web Analytics now; GA4 only if ads are planned. |
| Bing Webmaster Tools | **UNAVAILABLE** | Import from Search Console once verified (one click), then submit the sitemap. Optional: IndexNow. |
| Vercel logs and Analytics | **UNAVAILABLE** | Project is under Riad's Vercel team (previews are SSO-protected, per the 14 Nov notes). Needs a Viewer seat for Nahid, or Riad to enable Web Analytics. |
| Form conversions | **Partly available.** Registrations and applications go to a private Google Form/Sheet with a required "How did you hear about us?" field and a referrer field. | Sheet access for a weekly count by source (read-only). |
| Core Web Vitals | **UNAVAILABLE today.** The PageSpeed Insights public API returned "quota exceeded". There is no CrUX field data at this traffic level. | Run PageSpeed Insights in a browser after deploy. The 14 Nov sibling session measured Lighthouse 98–100 performance and 95–96 accessibility (not re-measured today). |
| ChatGPT critique / Codex code review | **UNAVAILABLE.** ChatGPT isn't signed in in this session's browser. Codex needs the branch on GitHub plus an authorised Codex session. | Nahid's OK to (a) push the branch and (b) use the signed-in ChatGPT project "Fundex Activities Overview". Nothing was sent and nothing was said, so nothing is recorded. |

---

## 4. Query-to-page map

Rules: one page per intent, no finance keyword stuffing, no duplicate landing pages, no suburb pages. Titles below are the ones now on the branch (DONE). Content gaps are RECOMMENDED unless marked.

| Intent | Audience | Target page | Title (on branch) | Content gap | Conversion action | Priority |
|---|---|---|---|---|---|---|
| Brand: "fundex", "fund'ex", "fundex global" | Prospects, partners, journalists | `/` | Fund’ex \| Strategy & Execution Partner for Founders | H1 "Building the Future, One Company at a Time" doesn't say what Fund'ex does. Name collision with Findex and other "Fundex" businesses. Organization schema + LinkedIn `sameAs` now help disambiguate (DONE). | Contact form | P1 |
| Brand + legal: "Fundex Global Pty Ltd", ABN | Due diligence | `/about` | About Fund’ex (Fundex Global Pty Ltd) \| Melbourne | Add the ABN line on About too (it's only in the footer). | Contact | P3 |
| Brand + place: "fundex melbourne" | Local partners | `/contact` | Contact Fund’ex \| Fundex Global, Melbourne | No public address. Add the office (Q2, Level 9, 2 Queen St) **only if Nahid wants it public**. A Google Business Profile only if the office is staffed. | Contact | P3 |
| Event brand: "beyond the prompt 2027", "fundex hackathon" | Builders | `/hackathon` | Beyond the Prompt 2027 \| Free Online AI Hackathon & Conference | "Beyond the Prompt" is a generic phrase used by others, so always pair it with "2027", "hackathon" and "Fund’ex" in listings and posts. | Register | P1 |
| Strategy advisory: "startup strategy consultant melbourne" | Founders | `/services` | Services: Strategy, Business Planning & Partnerships \| Fund’ex | No engagement shape (format, length, who it's for), no examples, no FAQ. Add what a first engagement looks like. Invent no clients. | Contact | P2 |
| Business planning / pitch prep: "business plan help startup", "pitch deck help" | Founders preparing to raise | `/services` (Business Planning section, add `id="business-planning"`) | same | Must say Fund'ex prepares materials and doesn't raise, advise on or arrange investment. "Capital readiness" wording (§5). | Contact | P2 |
| Partnerships / growth | Growing businesses | `/services` | same | Fine as one section. No separate page. | Contact | P3 |
| *Excluded:* "venture capital melbourne", "startup funding", "angel investors" | — | none | — | Out of scope: would imply a fund. Don't target. | — | — |
| Online AI hackathon: "online ai hackathon january 2027", "ai automation hackathon" | Builders worldwide | `/hackathon` | (above) | Dates, format and eligibility are on the page. "No-code welcome" and "free" appear in the hidden ticker, so repeat them in visible body text near the top. Directories answer most of these queries (§8). | Register | P1 |
| Beginner / no-code: "no-code hackathon", "beginner ai hackathon" | Beginners, designers | `/hackathon#faq` | — | FAQ covers it. Mention the Best Beginner-Led Team award near the top. | Register | P1 |
| Free online AI conference: "free online ai conference january 2027" | Learners | `/hackathon/speakers` (conference section) | Speakers & Judges \| Beyond the Prompt 2027 AI Conference | **Biggest gap:** no start time, no agenda, and no way to attend or watch. Publish a time (planning notes say 08:00 UTC; confirm first) and "how to join". | Register / get the stream link | P1 |
| Team-based global: "hackathon open to all countries", "international students hackathon australia" | International and AU students | `/hackathon` (#anywhere, FAQ) | — | Explained well (Australian-member rule, Showcase entries, matching). | Register (match me) | P2 |
| Australia: "ai hackathon australia 2027", "hackathon melbourne 2027" | AU students and clubs | `/hackathon` | — | Online event. **Don't target "in-person hackathon melbourne"** until the afternoon is confirmed. Then add one section and markup, not a new page. | Register | P1 |
| Sponsor: "sponsor a hackathon australia", "ai hackathon sponsorship" | Companies, devrel | `/hackathon/contribute` (#sponsor on `/hackathon`) | Get Involved: Sponsor, Speak or Partner \| Beyond the Prompt 2027 | Prospectus is a mailto only. Keep amounts out of public copy (rule). Add a short "what sponsors get / what we never do" block on Contribute. | Prospectus request email | P2 |
| Speaker: "call for speakers ai conference 2027" | Practitioners | `/hackathon/apply/speaker` | Apply as a Speaker \| Beyond the Prompt 2027 | Show the deadline (call open to 8 Jan) on the apply page itself. | Speaker application | P1 |
| Mentor: "hackathon mentor volunteer" | Experienced builders | `/hackathon/team` (Mentors) / `/hackathon/contribute` | — | **No mentor application route.** Add "Mentor" to Contribute, using the existing community form or an email link. | Application / email | P2 |
| Judge: "hackathon judge" | Senior practitioners | `/hackathon/speakers#judging` | — | Judges are recruited privately. Keep it that way; list judges only with consent. | — | P3 |
| Clubs and ambassadors: "campus ambassador ai", "club partner hackathon" | Students, club execs | `/hackathon/ambassadors`, `/hackathon/apply/club` | Campus Ambassadors \| … · Apply as a Club Partner \| … | Good. Partner pages should link back to these. | Application | P1 |
| University partner | Faculties, startup hubs | `/hackathon/apply/university` | Apply as a University Partner \| … | Fine. | Application | P2 |
| Rules / privacy: "beyond the prompt rules" | Registrants | `/hackathon/rules`, `/hackathon/privacy` | Official Rules & Code of Conduct \| … · Privacy Notice \| … | Fine. | — | P3 |

---

## 5. Exact content and metadata changes

Every page's **title, description, canonical, robots, Open Graph/Twitter card and breadcrumb are DONE** on the branch (`src/seo/routes.ts` holds all of them in one place). The copy edits below are **RECOMMENDED** and need Nahid's approval, except where marked DONE.

| Page | Change | Status |
|---|---|---|
| **Home** `/` | Keep the H1's style but make the eyebrow say what Fund'ex is: change "Strategy · Execution · Growth" → **"Capital readiness · Strategy · Execution"**. Under the CTA buttons add an event strip: **"Beyond the Prompt 2027: a free online AI & automation conference and 48-hour hackathon, 23–25 Jan. [Register free →](/hackathon/register)"**. This is the strongest internal link available and is time-limited (remove after 28 Jan). | RECOMMENDED |
| Home: services teaser | Business Planning card: add "Business plans, pitch materials and investor-ready numbers. We prepare you to raise; we don't arrange or advise on investments." | RECOMMENDED |
| **About** | Add one factual line: "Fundex Global Pty Ltd · ABN 49 694 783 205 · founded 2026 · Melbourne." Add "Fund'ex also runs Beyond the Prompt, a free global AI hackathon" with a link. Name the people behind Fund'ex only with consent. | RECOMMENDED |
| **Team** `/hackathon/team` | Person markup is generated automatically for consented team members (DONE). When the pending team-page edits land, add their LinkedIn URLs (`socials.linkedin`) as `sameAs` (one-line change in `src/seo/schema.ts`). | DONE / RECOMMENDED |
| **Services** | Give each service an `id` anchor (`#strategic-advisory`, `#business-planning`, `#partnerships`). Add "What a first engagement looks like" (format, duration, deliverable) and a 3-question FAQ: Who do you work with? Do you invest or raise money for us? (No.) How do we start? | RECOMMENDED |
| **Event overview** `/hackathon` | First paragraph: "A free, online, 48-hour AI & automation hackathon **for anyone 18+, anywhere: code or no-code, beginners welcome.** It opens with a free online conference on Sat 23 Jan." The ticker is `aria-hidden`, so its "No-code welcome / Free to enter" isn't read by crawlers or screen readers. | RECOMMENDED |
| **Conference** (section on `/hackathon/speakers`) | Add the start time once confirmed (planning notes say 08:00 UTC = 19:00 AEDT), "How to watch: the stream link is emailed to everyone registered and posted here on the day", and the talk list as sessions are confirmed. The conference Event markup then gets a `startDate` with a time. | RECOMMENDED |
| **Hackathon** (rules, schedule) | No change. Dates match the Official Rules (§3.1) and the markup (both now read from `src/pages/hackathon/dates.ts`, DONE). | DONE |
| **Schedule** (`/hackathon#schedule`) | Add a fixed text line above the collapsible table: "All times UTC. Hacking: Sat 23 Jan 00:00 → Mon 25 Jan 00:00 UTC (11:00 → 11:00 AEDT). Judging 25–27 Jan. Results Thu 28 Jan." The local-time column is client-only, which is fine. | RECOMMENDED |
| **Speakers & judges** | Intro now says "at the online conference on Saturday 23 January, and at a proposed Melbourne afternoon on Sunday 24 January (to be confirmed)". The card label reads "Sun 24 Jan · Melbourne · proposed · details by Fri 18 Dec". | DONE |
| **Sponsors & partners** | Description names the approved public partners (n8n, Lovable, Perfect Corp (YouCam API)). `/hackathon/sponsors` now 308-redirects to `/hackathon/partners` instead of duplicating it. Ask each partner to link to `/hackathon/partners#<slug>` from their own news or event page. | DONE / RECOMMENDED |
| **Register** | Description: "Register free for the 48-hour online AI & automation hackathon, 23–25 Jan 2027. Anyone 18+ worldwide, teams of 1–4, beginners and no-code welcome. Closes 20 Jan." Form unchanged. | DONE |
| **Rules / Privacy** | Metadata only. No copy change. | DONE |
| **FAQs** | Add 3 questions people search: "Is the conference free and how do I watch?", "What time does it start where I live?" (link `#anywhere`), "Can I join without a team?" (yes: matching rounds 4, 11, 18 Jan). No FAQPage markup: Google retired FAQ rich results in 2026. | RECOMMENDED |
| **Get involved** | "Speak" route now says the Melbourne day is proposed (DONE). Add a **Mentor** route (gap) and a sponsor block "What partners get · What we never do (sell data, guarantee numbers, influence judging)". | DONE / RECOMMENDED |
| **404** | Real HTTP 404, `noindex`, links home. | DONE |

---

## 6. Structured data

Google's documentation was checked on 3 Dec 2026:
- **Organization:** no required properties; logo at least 112×112 px.
- **Event:** the rich result requires a physical `location` with an address. Google says virtual-only events aren't supported. Free events use `price: 0`, and each event needs its own URL with the markup on it.
- **FAQ:** FAQ rich results were deprecated in May 2026 and the documentation was removed in June 2026.
- **Google-Extended:** doesn't affect Search inclusion.

| Markup | Where | Status |
|---|---|---|
| `Organization` (`#organization`): name, alternate names, legal name, ABN, logo, email, city, LinkedIn `sameAs`, description | `/`, `/about` (referenced by `@id` elsewhere) | **DONE** |
| `WebSite` | `/` | **DONE** |
| `WebPage` + `BreadcrumbList` (Home › Beyond the Prompt 2027 › page) | All 19 indexable pages. The visible breadcrumb now also starts at "Fund’ex". | **DONE** |
| `Event` for the hackathon: online (`OnlineEventAttendanceMode` + `VirtualLocation`). Start 2027-01-23T11:00+11:00 and end 2027-01-25T11:00+11:00, the same instants as 00:00 UTC. Free `Offer` with the register URL, valid from registration open to 20 Jan 12:00 UTC. Organiser, image, `typicalAgeRange 18-`. | `/hackathon` | **DONE** (schema.org-valid; **not eligible for Google's Event rich result**, because online-only events aren't supported. It is still useful to Bing, AI assistants and event aggregators.) |
| `Event` for the conference: online, free, date only (`2027-01-23`) because no time is public yet | `/hackathon/speakers` | **DONE** (same eligibility note) |
| Melbourne afternoon | none, deliberately: it is unconfirmed, so there is no `Place` and no address | **DONE (omitted)** |
| `Person` | Generated only from `visible()` entries in `people.ts` (written consent recorded). Today: Nahid on `/hackathon/team`. Speakers and judges appear automatically once consented. | **DONE** |
| FAQPage | Not added (feature retired) | **DONE (omitted)** |

**Validation** (Schema.org validator, `validator.schema.org`, built HTML from `dist/`):

| Page | Types parsed | Errors | Warnings |
|---|---|---|---|
| `/` | WebPage, Organization, WebSite | 0 | 0 |
| `/about` | WebPage, Organization, BreadcrumbList | 0 | 0 |
| `/services` | WebPage, BreadcrumbList | 0 | 0 |
| `/hackathon` | WebPage, BreadcrumbList, ListItem, Event, VirtualLocation, Organization, Offer | 0 | 0 |
| `/hackathon/speakers` | WebPage, BreadcrumbList, Event | 0 | 0 |
| `/hackathon/team` | WebPage, BreadcrumbList, Person | 0 | 0 |
| `/hackathon/register` | WebPage, BreadcrumbList | 0 | 0 |

**Google Rich Results Test:** **UNAVAILABLE** until there is a public preview URL (Vercel previews are SSO-protected). After deploy, expect Breadcrumb = valid, Organization = valid, and Event = "not eligible / missing location.address". That warning is expected and should not be "fixed" with a fake venue.

---

## 7. AI search discovery

| Platform | Crawler / source | Policy on the branch | Status |
|---|---|---|---|
| ChatGPT search | `OAI-SearchBot` (search) · `ChatGPT-User` (user-initiated fetches; OpenAI says robots.txt may not apply) | Allowed, explicit group | **DONE** |
| OpenAI training | `GPTBot` | Allowed (unchanged from today). Opting out doesn't affect ChatGPT search. | **RECOMMENDED: Nahid decides** |
| Perplexity | `PerplexityBot` (search index) · `Perplexity-User` (user fetches, generally ignores robots.txt) | Allowed | **DONE** |
| Google Search, AI Overviews, AI Mode | `Googlebot` (`Google-Extended` only controls Gemini training/grounding; it "does not impact a site's inclusion in Google Search") | Allowed | **DONE** |
| Google Gemini training | `Google-Extended` | Allowed (unchanged) | **RECOMMENDED: Nahid decides** |
| Bing / Copilot | `bingbot` (also a source for several AI assistants) | Allowed. Needs Bing Webmaster Tools. | DONE / **UNAVAILABLE** |
| Claude | `Claude-SearchBot` (search) · `ClaudeBot` (training) | Allowed, separate groups | DONE / Nahid decides |
| Apple, Common Crawl | `Applebot-Extended`, `CCBot` (training) | Allowed | Nahid decides |

- **Why prerendering matters most for AI search.** Most AI crawlers don't execute JavaScript. Before this branch, every one of them saw an empty page on every URL. After it, each URL carries its full text and an Event block with dates, eligibility and the registration link. That is exactly what an assistant needs to answer "is there a free online AI hackathon in January?"
- **No hidden prompts, no cloaking.** Crawlers get the same HTML as people.
- **`llms.txt` (experiment):** `/llms.txt` gives a plain factual summary with links: company, disclaimer, event dates, eligibility, and the Melbourne afternoon marked "proposed, not confirmed". No major platform has committed to reading it. Treat any effect as unproven and review it in March. **DONE**
- **Tests run 3 Dec (live site, before deploy):**
  - Every crawler user agent gets 200 with the 2.3 KB empty shell.
  - A web search for the event and the brand returns no fundexglobal.vc result.
  - Not done: queries inside ChatGPT, Perplexity or Copilot (no signed-in access in this session).
- **Tests to repeat 7 and 30 days after deploy:** ask ChatGPT (search on), Perplexity, Copilot and Google AI Mode:
  1. "free online AI hackathon January 2027"
  2. "Beyond the Prompt 2027 hackathon"
  3. "Fundex Global Melbourne"
  4. "AI hackathon open to international students with an Australian teammate"

  Record whether the site is cited and whether the facts are right, using the measurement log in §11.

---

## 8. External discovery shortlist (nothing sent, bought or created)

This builds on `hackathon/22_EVENT_LISTINGS.md` (16 Nov research). The LinkedIn and Facebook events are already live (16 Nov). Costs are as researched; re-check at submission. Each item needs Nahid's yes, and some need an account.

| Where | Route | Eligibility | Cost | Relevance | Status |
|---|---|---|---|---|---|
| Hackathons Australia | Organiser submission form | Hackathons open to Australians, online OK | Free | High (AU builders) | Planned 1–4 Dec; **submission not verified** |
| Hackathon.com | "List my hackathon" | Any public hackathon | Free listing | Medium-high (global) | Planned 1–4 Dec; not verified |
| dev.events | Submit event (dates, location, registration link) | Developer events | Free | Medium (devs, AI category) | Planned 1–4 Dec; not verified |
| AllHackathons | Organiser submission | Hackathons | Free | Medium | Planned 1–4 Dec; not verified |
| Luma | Create a public event (calendar listing, not registration: link back to `/hackathon/register`) | Anyone with an account | Free for free events | High for AI/builder communities in Melbourne and online | **RECOMMENDED** (needs an account; avoid a second RSVP list) |
| LaunchVic events calendar / ANZ Startup Events Calendar | Ask `events@launchvic.org` how to submit | Startup-ecosystem events in Victoria / ANZ | Not confirmed (likely free) | Medium (founders, Melbourne) | **RECOMMENDED** |
| University club calendars (Deakin DSC first, then the club partners in `59_PARTNER_TRACKER.csv`) | Ask each club partner to add it to their events page and newsletter **with a link** | Club partners | Free | High (students, and the link itself) | **RECOMMENDED** |
| Partner pages and newsletters (n8n, Lovable, Perfect Corp) | Ask for a "community event" mention or newsletter slot linking to `/hackathon/partners#<slug>` | Confirmed partners | Free | High (relevant links) | **RECOMMENDED** |
| Meetup groups (Melbourne AI Developers, Generative AI for Developers, AI Engineering Network) | Ask organisers to share in their group, not to list as a new Meetup | Organiser's discretion | Free | Medium | Contacts in `41_PARTNERS_AND_SPEAKERS_HUNT.md` |
| Humanitix / Eventbrite | Only for a separate orientation session or the Melbourne afternoon **once confirmed** | — | Free for free events | Medium | Later |
| Devpost · MLH · Devfolio · DoraHacks | — | Devpost public hackathons are paid for company-run events; MLH needs mostly-student events | Paid / ineligible | — | **Skip** (16 Nov decision) |
| Associations (ACS, AIIA) | Member event calendars | Usually member-only | Membership fees | Low-medium | **Skip for 2027** unless a member partner lists it |

**Listing copy (short, 2 sentences):**
> Beyond the Prompt 2027 is a free, online AI & automation conference (Sat 23 Jan) and 48-hour hackathon (23–25 Jan 2027) run by Fund'ex (Fundex Global, Melbourne). Anyone 18+ can build from anywhere, code or no-code, in teams of 1–4. Each build has to work for one real user. Register by 20 Jan: https://www.fundexglobal.vc/hackathon/register

**Listing copy (long):** use the 16 Nov description in `22_EVENT_LISTINGS.md`, with these changes:
- Registration line: "Registration is open now on the Fund'ex website and closes Wed 20 Jan (12:00 UTC)."
- Partner line: "Builders get support from n8n, Lovable and Perfect Corp (YouCam API)." Quantities only as on the partners page; no cash amounts.
- Don't mention the Melbourne afternoon until it is confirmed.

Use these tags: `ai`, `automation`, `no-code`, `hackathon`, `online`, `beginner-friendly`, `australia`.

**UTM convention for every listing link:** `?utm_source=<site>&utm_medium=listing&utm_campaign=btp2027`, for example `utm_source=devevents`. Canonicals already strip these for search.

---

## 9. Backlog

| Issue | URL | Evidence | Fix | Benefit | Effort | Risk | Validation | Status |
|---|---|---|---|---|---|---|---|---|
| Client-only rendering | all | 2,332 B identical HTML on every URL | Build-time prerender + hydration | Content, metadata and schema visible to every crawler and social card | M | Medium (hydration) | 19 routes rendered; no hydration warnings in the dev build; prerender checks fail the build on a missing title, canonical or h1 | DONE (branch) |
| Soft 404s | `/does-not-exist`, `/llms.txt`, `/Services` | 200 + shell | Remove the SPA catch-all; serve `404.html` with 404 | Clean index, correct error reporting | S | Medium: an unregistered route would 404 | Local Vercel emulation: 404 + `noindex` | DONE (branch) |
| Trailing-slash and `.html` duplicates | `/hackathon/`, `/index.html` | both 200 | `trailingSlash: false`, `cleanUrls` | One URL per page | S | Low | 308 locally | DONE (branch) |
| Duplicate sponsors page | `/hackathon/sponsors` | same component as partners | 308 → `/hackathon/partners` | No duplicate | S | Low | 308 locally | DONE (branch) |
| Same title, description and OG on every URL (raw HTML) | all | live HTML | Per-route registry + `<Seo>` | Correct snippets and share cards | S | Low | Titles unique (unit test) | DONE (branch) |
| Event share image | `/hackathon/*` | home OG on shares | `/hackathon/og.png` (1200×630, no amounts) | Better LinkedIn/Facebook cards | S | Low | og tags in built HTML | DONE (branch) |
| Incomplete, hand-written sitemap | `/sitemap.xml` | 12 URLs | Generated from the registry (19) | All pages discoverable | S | Low | Built file | DONE (branch) |
| Thin structured data | all | 1 static Organization | Graph per page | Entity clarity, breadcrumbs, event facts | M | Low | Schema.org validator 0/0 | DONE (branch) |
| AI crawler policy unclear | `/robots.txt` | single `*` group | Named search and training groups | Opt out of training without losing search | S | Low | Built file | DONE (branch); training opt-out = Nahid |
| Hashed assets not cached | `/assets/*` | `max-age=0` | `immutable, 1 year` | Faster repeat visits | S | Low | header in `vercel.json` (check on preview) | DONE (branch) |
| Content hidden without JS | `.reveal` / `.fade-up` | opacity 0 until JS | `<noscript>` style | Readable without JS | S | Low | — | DONE (branch) |
| Breadcrumb misses the home level | hackathon pages | "Beyond the Prompt / X" | "Fund’ex / Beyond the Prompt 2027 / X" | Matches BreadcrumbList | S | Low | Rendered HTML | DONE (branch) |
| Melbourne day presented as fixed | `/hackathon/speakers`, `/hackathon/contribute`, `/hackathon` | copy | "proposed / to be confirmed" | Accuracy, trust | S | Low | Rendered HTML | DONE (branch) |
| `hackathon.` subdomain dead | `hackathon.fundexglobal.vc` | NXDOMAIN | CNAME + add domain in Vercel | Working short link | S | Low | `dns.google` | RECOMMENDED (DNS owner) |
| No Search Console / Bing | — | no verification | Verify, submit sitemap | Baseline, indexing control | S | None | Coverage report | UNAVAILABLE (access) |
| No analytics | all | none | Vercel Web Analytics (cookieless) | Sources, AI referrals, conversions | S | Low (privacy text update) | Dashboard | RECOMMENDED |
| Home doesn't link to the event | `/` | no body link | Event strip (§5) | Internal authority to the event | S | Low | — | RECOMMENDED |
| Conference has no time or way to attend | `/hackathon/speakers` | copy | Time + how to watch | Answers "free AI conference" searches | S | Low | — | RECOMMENDED (needs confirmation) |
| No mentor route | `/hackathon/contribute` | — | Add Mentor route | Mentor recruitment | S | Low | — | RECOMMENDED |
| Heavy HTML on the event page | `/hackathon` | 172 KB raw / 33 KB gzip (star-field spans) | Render stars as CSS/canvas | Smaller HTML, faster parse | M | Low | Lighthouse | RECOMMENDED (later) |
| Partner logos without width/height | `/hackathon`, partner cards | `<img>` without size | Add width/height | Less layout shift | S | Low | CLS in Lighthouse | RECOMMENDED |
| Two-hop http apex redirect | `http://fundexglobal.vc` | 308 → 308 | Vercel default; leave | — | — | — | — | No action |
| DMARC missing | DNS | no `_dmarc` | Add `v=DMARC1; p=none; rua=…` | Email deliverability for outreach | S | None | `dns.google` | RECOMMENDED (not SEO) |

---

## 10. Implemented branch and diff

- **Branch:** `seo/search-discovery`, from `origin/main` (`74d01f5`), in a separate worktree. The working checkout on `fix/original-design-fixes`, with the uncommitted team-page changes, was **not touched**. No shared files are edited, `TeamMember.role` is still used, and the `Meta` helper stays backward compatible.
- **Commits:** `df8f099` (SEO implementation) and `8109991` (Vercel build pin, Node 18+). 36 files, +931/−189 before this report.
- **Not pushed, not merged, not deployed.**

| Area | Files |
|---|---|
| Prerender | `src/entry-server.tsx` (StaticRouter + Helmet context, waits for lazy pages) · `scripts/prerender.mjs` (writes `dist/<route>.html`, `404.html` and `sitemap.xml`; fails the build on a missing title, canonical, JSON-LD or h1) · `package.json` build = client build → SSR build → prerender · `src/main.tsx` hydrates when `#root[data-path]` matches the URL, otherwise renders |
| SEO layer | `src/seo/routes.ts` (titles, descriptions, breadcrumbs, images: one registry) · `src/seo/schema.ts` (JSON-LD graph) · `src/seo/Seo.tsx` (head tags) · pages call `<Seo path>` / `<Meta path>` |
| Dates | `src/pages/hackathon/dates.ts` shared by the page schedule and the Event markup |
| Hydration safety | `useMinWidth` / `useReducedMotion` → `useSyncExternalStore` (server = false) · footer year `suppressHydrationWarning` |
| Hosting | `vercel.json`: `buildCommand`, `outputDirectory`, `cleanUrls`, `trailingSlash: false`, sponsors and ambassador-apply redirects, immutable `/assets`, SPA catch-all removed · `public/robots.txt` · `public/llms.txt` · `public/hackathon/og.png` · `public/sitemap.xml` removed (now generated) |
| Copy | Melbourne afternoon marked proposed (Hackathon, Speakers, Contribute) · breadcrumb starts at Fund’ex |
| Tests and tools | `tests/seo.test.ts` (11 tests) · `scripts/serve-dist.mjs` (local Vercel-routing emulator: `node scripts/serve-dist.mjs 4321` after `npm run build`) |

**Deployment risk and rollback.** If a page renders wrongly, the build now fails, and Vercel then keeps the current production version. If something slips through, revert the merge commit on `main`; the old SPA catch-all comes back with it.

---

## 11. Validation results (local, 3 Dec 2026)

| Check | Result |
|---|---|
| `tsc --noEmit` | Pass |
| ESLint (`npx eslint .`) | 0 errors, 0 warnings |
| Vitest | **76/76 pass** (65 existing + 11 new) |
| Build | `Prerendered 19 routes + 404.html; sitemap.xml lists 19 URLs` |
| Status codes (local Vercel emulation) | 19 routes → 200 · `/hackathon/nope` → **404** `noindex` · `/hackathon/` → 308 · `/hackathon/sponsors` → 308 · `/index.html` and `/hackathon.html` → 308 · `/sitemap.xml`, `/robots.txt`, `/llms.txt` → 200 |
| Per-page head | Each of the 19 pages: unique `<title>`, self-referencing `www` canonical, `index, follow, max-image-preview:large`, exactly one `<h1>`, one JSON-LD block |
| sitemap.xml | 19 `<loc>` entries, all `https://www.fundexglobal.vc/...`, no trailing slashes, all prerendered |
| robots.txt | `*` + 8 named crawler groups, `/api/` disallowed in each, sitemap line |
| Structured data | Schema.org validator 0 errors / 0 warnings (§6). Rich Results Test: UNAVAILABLE until a public URL exists. |
| Hydration | Dev build (readable React warnings): no hydration warnings on `/`, `/services`, `/about`, `/contact`, `/hackathon`, `/hackathon/register`. The 404 page renders client-side by design. An early mismatch on the 404 page was found and fixed (`data-path` check). |
| Registration | `/hackathon/register` after hydration: empty submit shows "Please check the 11 highlighted fields" and 8 visible "required" errors. `fetch` was stubbed, so **no data was sent**. A full submission was not run because it would write to the live Google Form. The form code is unchanged. |
| Mobile navigation (375×812) | Menu opens. Tapping "Hackathon" navigates client-side, and title, description, canonical and JSON-LD update to the event page's. |
| Still to verify on a Vercel preview | That Vercel serves `404.html` with status 404 without the catch-all, that `cleanUrls` and `trailingSlash` behave as emulated, the `/assets` cache header, the Rich Results Test, and Lighthouse/PageSpeed. |

---

## 12. Measurement plan

**Set up (RECOMMENDED; needs access or a decision):**
1. **Search Console** Domain property, then submit the sitemap. Track these weekly:
   - impressions and clicks for queries containing "fundex", "fund'ex" or "beyond the prompt" (branded)
   - everything else (non-branded)
   - the pages `/hackathon`, `/hackathon/register` and `/hackathon/speakers`
2. **Bing Webmaster Tools** (import from Search Console).
3. **Vercel Web Analytics** (cookieless). Update the privacy policy sentence to: "We use Vercel Web Analytics, which counts visits without cookies or personal identifiers." Read these from it:
   - **Referrers:** `chatgpt.com`, `perplexity.ai`, `copilot.microsoft.com`, `bing.com`, `gemini.google.com`, `google.com`, `linkedin.com`, `facebook.com`, listing sites
   - **UTM campaigns:** `btp2027`
   - **Page funnel:** `/hackathon` → `/hackathon/register`
4. **Conversions:** the Google Form/Sheet is the source of truth. Count weekly:
   - registrations by "How did you hear about us?" and "Club, society or ambassador who told you"
   - applications by type (club, community, university, speaker, ambassador)
   - sponsor prospectus emails (Gmail label)
5. **AI answer log** (a simple sheet). Monthly: run the 4 prompts in §7 on ChatGPT, Perplexity, Copilot and Google AI Mode. Record: cited (Y/N), URL cited, facts correct (Y/N), notes.

**Attribution limits (say these when reporting):**
- Analytics counts visits, not people.
- AI assistants often send no referrer, and ChatGPT adds `utm_source=chatgpt.com` only to some links.
- Search Console data is delayed 2–3 days and hides rare queries.
- Self-reported "how did you hear" is the most reliable source signal for registrations, but it is one answer per person.
- Social and dark-social shares (WhatsApp, Discord) mostly show as direct traffic.
- No figure here can be compared with "before", because there was no measurement before.

**Roadmap**

| When | Actions |
|---|---|
| **7 days** (by 10 Dec) | Nahid approves → merge to `main` → check production: 404s, sitemap, Rich Results Test, PageSpeed. Verify Search Console and Bing; submit the sitemap; request indexing for the 3 event pages. DNS: `hackathon.` CNAME, DMARC. Enable Vercel Web Analytics and update the privacy text. Submit the 4 planned directories with UTMs. |
| **30 days** (by 2 Jan) | Copy edits from §5 (home event strip, conference time and how to watch, mentor route, FAQ additions). Ask partners and clubs for links. Luma + LaunchVic. First AI answer log. Weekly registration-source report. |
| **90 days** (by 3 Mar) | Event lifecycle (below). Search Console review of branded vs non-branded queries. Decide on `llms.txt` (keep or remove). Services content depth (engagement shape, FAQ). Consider a short write-up per winning project, only with the teams' consent. |

**Monthly review routine (first Monday, 30 minutes):**
1. Search Console: coverage errors, queries, pages.
2. Bing: the same.
3. Analytics: referrers including AI, and the funnel.
4. Form sheet: sources and conversions.
5. AI answer log.
6. Check the sitemap matches the registry (the test enforces this).
7. Note 3 actions for the month.

**Event lifecycle:**

| When | What changes |
|---|---|
| **Now → 20 Jan** | Registration focus. The Event markup stays `EventScheduled`. |
| **20 Jan 12:00 UTC** | Registration closes. Set `REG_URL` closed in `Hackathon.tsx`. The register page copy says "Registration has closed". Keep the URL live (200) and don't redirect it. |
| **23–25 Jan** | Live. No markup changes. |
| **If dates change** | `eventStatus` → `EventRescheduled` + `previousStartDate`. |
| **If cancelled** | `EventCancelled` (keep the page). |
| **28 Jan** | Results. Add a "Results & winners" section to `/hackathon`, with names only with consent. |
| **February** | Convert `/hackathon` into a recap page ("Beyond the Prompt 2027: results"). Remove the Event `offers`. Keep the URL so links keep their value. |
| **Next edition** | A new `/hackathon` becomes the 2028 page. Move the 2027 recap to `/hackathon/2027`. Don't 301 the 2027 recap away. |

---

## 13. Remaining access, costs and decisions

| Item | Who | Cost | Status |
|---|---|---|---|
| **Approve merging `seo/search-discovery` to `main`** (deploys to production) | Nahid | — | **Decision needed** |
| Push the branch to GitHub for a Vercel preview, a PR and a Codex review | Nahid | — | Decision needed |
| Search Console + Bing verification (DNS TXT) | Nahid / DNS owner | Free | Access needed |
| DNS: `hackathon` CNAME + add the domain in Vercel; `_dmarc` TXT | DNS owner / Riad (Vercel team) | Free | Access needed |
| Vercel Web Analytics (Hobby plan includes a free monthly allowance; check the team plan) + privacy wording | Riad / Nahid | Free tier likely | Decision needed |
| Vercel project access for logs and analytics | Riad | — | Access needed |
| Google Form/Sheet read access for weekly source counts | Nahid | — | Access needed |
| Allow or block AI **training** crawlers (GPTBot, Google-Extended, ClaudeBot, Applebot-Extended, CCBot). Search crawlers stay allowed either way. | Nahid | — | Decision needed (currently allowed, unchanged) |
| Directory submissions and accounts (Luma, listing sites) | Nahid | Free | Approval needed per listing |
| ChatGPT critique of this strategy (signed-in project chat) | Nahid | — | Approval needed |
| Copy edits in §5, especially the home event strip and "capital readiness" wording | Nahid | — | Approval needed |
| Publish the office address, or a Google Business Profile | Nahid | Free | Decision (only if the office is staffed) |
| Conference start time + "how to watch" | Nahid | — | Confirmation needed |
