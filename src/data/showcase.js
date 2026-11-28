// Showcase content for the home page and /work. Liberty figures are counts and
// ratios from the Nov 2026 source pack (no internal dollar figures); Roblox
// figures were read from pulse.shipfox.me on 28 Nov 2026.

export const PROOF = 'Built Pulse: 8,500+ Roblox games tracked around the clock, with a free API.';

export const flagships = [
  {
    id: 'pulse',
    tag: 'ROBLOX · 2026',
    title: 'Roblox Pulse',
    problem: 'Roblox publishes no market-wide analytics: no history, no revenue figures and nothing to benchmark a launch against.',
    did: 'Built a pipeline that reads 8,500+ games around the clock into Postgres, then turned it into lifecycle stages, 90-day launch curves, update impact against matched weekdays, game pass pricing and a revenue model fit to Roblox\'s public payout tiers.',
    result: 'A free public site and API, with a methodology page that states every limit: all metrics are proxies from public data.',
    tools: ['Next.js', 'PostgreSQL', 'GitHub Actions', 'Recharts'],
    tiles: [['8.5k+', 'games tracked'], ['2.6M+', 'readings'], ['$0', 'hosting']],
    url: 'https://pulse.shipfox.me',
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
