// Showcase content for the home page and /work. Liberty figures are counts and
// ratios from the Nov 2026 source pack (no internal dollar figures); Roblox
// figures were read from pulse.shipfox.me on 28 Nov 2026.

// Four findings a recruiter can read in ten seconds; each links to its full case study.
export const HEADLINES = [
  { k: '93%', t: 'of players in our ad spike were brand new', b: 'D1 retention was 2 to 3%, so the fix was the first session, not more ads.', to: 'defend-rv' },
  { k: '20x', t: 'labour cost per node for contractors', b: 'and 3x slower than in-house crews. Leadership moved field work in-house.', to: 'make-vs-buy' },
  { k: '25%', t: 'of completions missing from the Director\'s report', b: 'Fixed: correlation with the live system went from 0.14 to 0.86.', to: 'aging' },
  { k: 'p = 0.73', t: 'in our thumbnail A/B test: no real winner', b: 'Roblox crowned a winner on 22 plays vs 13. A real 20% lift needs about 46,000 impressions per thumbnail.', to: 'thumb-test' },
];

export const PROOF = 'Built Pulse: 10,000+ Roblox games tracked since May 2026, 8.5 million+ readings, free API.';

export const flagships = [
  {
    id: 'pulse',
    tag: 'ROBLOX · 2026',
    title: 'Roblox Pulse',
    problem: 'Roblox publishes no market-wide analytics: no history, no revenue figures and nothing to benchmark a launch against.',
    did: 'Built a pipeline that reads 8,500+ games around the clock into Postgres, then turned it into lifecycle stages, 90-day launch curves, update impact against matched weekdays, game pass pricing and a revenue model fit to Roblox\'s public payout tiers.',
    result: 'A free public site and API, with a methodology page that states every limit: all metrics are proxies from public data.',
    tools: ['Next.js', 'PostgreSQL', 'GitHub Actions', 'Recharts'],
    tiles: [['10k+', 'games tracked'], ['8.5M+', 'readings'], ['May 2026', 'tracking since']],
    url: 'https://pulse.shipfox.me',
  },
  {
    id: 'defend-rv',
    tag: 'FIREBIT STUDIOS · 2026',
    title: 'Defend RV From Zombies: a spike that didn\'t stick',
    problem: 'Our zombie PvE shooter ran a sponsored ad campaign in August that took it from about 4,500 to 8,400 daily players. Did the campaign build an audience, and was traffic really the constraint?',
    did: 'Exported 140 days of the game\'s own Creator Hub analytics through Roblox\'s Open Cloud Analytics API (players, new vs returning, D1 and D7 retention, payers, revenue, platform) and compared its curve with the 21 PvE shooters Pulse follows.',
    result: 'The campaign rented players rather than building an audience: 93% of daily players were new, D1 retention was 2 to 3%, and at most 28 players paid in 140 days. It halved 7 days after its peak; none of the 21 PvE shooters in Pulse halved that fast (median 39+ days). The fix is the first session on touch screens (92% of players), not more ads.',
    tools: ['Open Cloud API', 'TypeScript', 'Python', 'Pulse'],
    compare: {
      title: 'Share of peak, 7-day average, days from peak',
      a: 'Defend RV (daily players)',
      b: 'HELLHOLE, zombie PvE shooter in Pulse (concurrent players)',
      points: [{ t: -14, rv: 0.338, hh: null }, { t: -13, rv: 0.384, hh: null }, { t: -12, rv: 0.414, hh: null }, { t: -11, rv: 0.45, hh: null }, { t: -10, rv: 0.488, hh: null }, { t: -9, rv: 0.53, hh: 0.431 }, { t: -8, rv: 0.554, hh: 0.533 }, { t: -7, rv: 0.575, hh: 0.587 }, { t: -6, rv: 0.66, hh: 0.697 }, { t: -5, rv: 0.723, hh: 0.818 }, { t: -4, rv: 0.777, hh: 0.931 }, { t: -3, rv: 0.821, hh: 0.917 }, { t: -2, rv: 0.879, hh: 0.964 }, { t: -1, rv: 0.937, hh: 0.979 }, { t: 0, rv: 1.0, hh: 1 }, { t: 1, rv: 0.974, hh: 0.953 }, { t: 2, rv: 0.9, hh: 0.845 }, { t: 3, rv: 0.817, hh: 0.725 }, { t: 4, rv: 0.739, hh: null }, { t: 5, rv: 0.643, hh: null }, { t: 6, rv: 0.548, hh: null }, { t: 7, rv: 0.451, hh: null }, { t: 8, rv: 0.362, hh: null }, { t: 9, rv: 0.336, hh: null }, { t: 10, rv: 0.323, hh: null }, { t: 11, rv: 0.316, hh: null }, { t: 12, rv: 0.32, hh: null }, { t: 13, rv: 0.326, hh: 0.295 }, { t: 14, rv: 0.325, hh: 0.371 }, { t: 15, rv: 0.322, hh: 0.393 }, { t: 16, rv: 0.32, hh: null }, { t: 17, rv: 0.315, hh: null }, { t: 18, rv: 0.306, hh: null }, { t: 19, rv: 0.301, hh: null }, { t: 20, rv: 0.304, hh: null }, { t: 21, rv: 0.306, hh: null }, { t: 22, rv: 0.31, hh: null }, { t: 23, rv: 0.302, hh: null }, { t: 24, rv: 0.304, hh: null }, { t: 25, rv: 0.304, hh: 0.46 }, { t: 26, rv: 0.272, hh: 0.414 }, { t: 27, rv: 0.219, hh: 0.495 }, { t: 28, rv: 0.169, hh: 0.54 }, { t: 29, rv: 0.127, hh: 0.53 }, { t: 30, rv: 0.094, hh: 0.504 }, { t: 31, rv: 0.056, hh: 0.477 }, { t: 32, rv: 0.022, hh: 0.47 }, { t: 33, rv: 0.011, hh: 0.466 }, { t: 34, rv: 0.011, hh: null }, { t: 35, rv: 0.01, hh: null }, { t: 36, rv: 0.009, hh: null }, { t: 37, rv: 0.009, hh: null }, { t: 38, rv: 0.009, hh: null }, { t: 39, rv: 0.009, hh: null }, { t: 40, rv: 0.008, hh: null }, { t: 41, rv: 0.008, hh: null }, { t: 42, rv: 0.008, hh: null }, { t: 43, rv: 0.008, hh: 0.608 }, { t: 44, rv: 0.008, hh: 0.527 }, { t: 45, rv: 0.008, hh: 0.478 }, { t: 46, rv: 0.008, hh: 0.45 }, { t: 47, rv: 0.008, hh: null }, { t: 48, rv: 0.008, hh: null }, { t: 49, rv: 0.008, hh: 0.532 }, { t: 50, rv: 0.007, hh: 0.502 }, { t: 51, rv: 0.008, hh: 0.501 }],
    },
  },
  {
    id: 'thumb-test',
    tag: 'FIREBIT STUDIOS · A/B TEST',
    title: 'Five thumbnails, no real winner',
    problem: 'Roblox tested 5 thumbnails for Defend RV From Zombies, showing each to a random set of players, then sent about 80% of traffic to one "winner". Was it really better?',
    did: 'Pulled per-thumbnail impressions and qualified plays from Roblox\'s Analytics API, isolated the round where traffic was split evenly (13 Nov 2026, about 2,070 impressions each), and ran a chi-square test with a power check.',
    result: 'No significant difference (p = 0.73). The "winner" led on 22 qualified plays against 13, which is noise: this round could only have detected a change of about 95%. A realistic 20% lift needs about 46,000 impressions per thumbnail, so the next test runs longer with fewer variants.',
    tools: ['Open Cloud API', 'Python (SciPy)', 'Chi-square', 'Power analysis'],
    chart: { title: 'Qualified play-through rate, even round (13 Nov)', unit: '%', bars: [['Thumb 1', 1.02], ['Thumb 2', 0.9], ['Thumb 3', 0.86], ['Thumb 4', 0.77], ['Thumb 5', 0.64]] },
  },
  {
    id: 'make-vs-buy',
    tag: 'LIBERTY · 2025 · BY HAND',
    title: 'Make vs buy: field maintenance',
    problem: 'Leadership was paying contractors for field maintenance without knowing whether it was worth it.',
    did: 'Priced 7,757 field tasks across 347 nodes and 5 crews (68 techs) with the contractor rate card and SAP prices, and compared how long each side took.',
    result: 'Contractors cost about 20x more in labour per node and took about 3x longer. Leadership moved to in-house crews at scale.',
    tools: ['Excel', 'SAP', 'Cost model'],
    chart: { title: 'Days to complete a node', unit: ' days', bars: [['Contractor', 19.9], ['In-house', 6.9]] },
  },
  {
    id: 'aging',
    tag: 'LIBERTY · 2026',
    title: 'The invisible 25%',
    problem: 'The Director\'s weekly aging report didn\'t match the live system, so nobody could trust the SLA numbers.',
    did: 'Rebuilt the report (weeks 2 to 45, 14 charts, 5-day SLA), traced the gap to completions missing from standard reporting, fixed a misalignment, and used queue math (Little\'s law) to size the path back to SLA.',
    result: 'About 25% of completions had been invisible. Correlation with the live system rose from 0.14 to 0.86.',
    tools: ['Reporting', 'Correlation', 'Little\'s law'],
    chart: { title: 'Correlation with the live system', unit: '', bars: [['Before', 0.14], ['After', 0.86]] },
  },
];

// Share of the weekly average, by day of week, over the last 20 weeks.
export const rhythm = [['Mon', 93], ['Tue', 88], ['Wed', 88], ['Thu', 86], ['Fri', 97], ['Sat', 128], ['Sun', 120]];

// King Legacy, daily average concurrent players, 1 Oct to 27 Nov 2026 (the last whole day read). Update 11 Part 1 shipped on 6 Nov.
export const kingLegacy = [
  4571, 5184, 6799, 6708, 5643, 4716, 4371, 4735, 5767, 6444, 6650, 4955, 4665, 4936, 5215, 5703, 6880, 6717, 4974, 4386,
  4595, 4713, 5315, 7005, 7204, 5409, 4953, 4910, 5180, 5564, 6607, 6210, 4799, 5174, 5963, 6502, 19521, 40198, 46380, 34328,
  34425, 35577, 34341, 38081, 51872, 51711, 34455, 30358, 32847, 33986, 37026, 46152, 46136, 31660, 32069, 28931, 28885, 31638,
].map((players, i) => {
  const d = new Date(Date.UTC(2026, 9, 1 + i));
  return { day: `${d.getUTCDate()} ${d.toLocaleString('en-GB', { month: 'short', timeZone: 'UTC' })}`, players };
});
export const KL_UPDATE_DAY = '6 Nov';

// Median game pass price in Robux, subgenres with 30+ games read.
export const passMedians = [
  ['Action RPG', 310], ['Open World Action', 299], ['Deathmatch Shooter', 299], ['Life', 275], ['Battlegrounds', 199],
  ['Tycoon', 199], ['Incremental Sim', 199], ['Sports', 199], ['Escape', 199], ['1 vs All', 199],
  ['Vehicle Sim', 179], ['Sandbox', 129], ['Physics Sim', 119], ['Tower Obby', 79],
];

const SRC = 'https://github.com/shippyfoxy/Project-BA/blob/139e73a7c2816d7d377b1d56a3f742560421e6ab';

export const queries = [
  {
    title: 'Rolling 7-day average and new visits per day',
    why: 'Roblox only gives a lifetime visit counter and live player counts. A named window smooths daily players over 7 days, and lag() turns the lifetime counter into new visits per day.',
    sql: `select day,
       playing_avg,
       avg(playing_avg) over w7          as r7,
       count(*)        over w7          as window_days,
       visits_last - lag(visits_last)
                       over (order by day) as new_visits
from game_daily
where universe_id = $1
window w7 as (order by day
              range between interval '6 days' preceding
                        and current row)
order by day;`,
    url: `${SRC}/lib/trends/game.ts#L176-L189`,
  },
  {
    title: 'How concentrated is Roblox? Top-10 share by day',
    why: 'row_number() ranks every game within its day and a windowed sum gives the day\'s total, so one pass yields the share of all players held by the top 10 and by the single biggest game.',
    sql: `with r as (
  select day, universe_id, playing_avg,
         row_number() over (partition by day
                            order by playing_avg desc) as rn,
         sum(playing_avg) over (partition by day)    as tot
  from game_daily
)
select day,
       sum(playing_avg) filter (where rn <= 10) / max(tot) as top10_share,
       max(playing_avg) filter (where rn = 1)   / max(tot) as top1_share
from r
where rn <= 10
group by day;`,
    url: `${SRC}/lib/trends/genreTrends.ts#L99-L110`,
  },
  {
    title: 'How long does a hit last?',
    why: 'For every game that reached 5,000 players, a per-game rolling average finds the first day it fell below half and below a tenth of its peak week, the basis of the "how long hits last" benchmarks.',
    sql: `with r as (
  select d.universe_id, d.day,
         avg(d.playing_avg) over (
           partition by d.universe_id order by d.day
           range between interval '6 days' preceding
                     and current row) as a7
  from game_daily d
)
select h.universe_id,
       min(r.day - h.peak7_day)
         filter (where r.day > h.peak7_day
                   and r.a7 < 0.5 * h.peak7) as days_to_half,
       min(r.day - h.peak7_day)
         filter (where r.day > h.peak7_day
                   and r.a7 < 0.1 * h.peak7) as days_to_tenth
from hits h  -- games whose best week reached 5,000+
join r using (universe_id)
group by h.universe_id;`,
    url: `${SRC}/lib/trends/lifespan.ts#L106-L125`,
  },
];
