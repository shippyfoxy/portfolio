// Profile content shared by the home page and /work. Facts from the Nov 2026 source pack.

export const HERO = {
  kicker: '✦ OPEN TO REMOTE ROLES · SAN JUAN PR',
  pre: 'I TURN ',
  mid: 'PLAYERS',
  bridge: ' INTO ',
  end: 'PATTERNS',
  tail: '.',
  sub: "On Roblox since 2006 and working with Roblox studios since 2020: I co-founded Firebit Studios (7 live games, an 18,000+ member community) and run its game analytics. I built Roblox Pulse, live analytics for the whole Roblox market. By day I'm a reporting and business analyst at Liberty Puerto Rico, part of Nasdaq-listed Liberty Latin America, and before that I analysed satellite data for U.S. Army and Navy projects at Maxar. Fluent in English and Spanish.",
};

// Every figure here is checkable: dates from the resume, counts from Roblox and Pulse.
export const STATS = [
  { k: '20 yrs', v: 'On Roblox, playing since 2006' },
  { k: '6 yrs',  v: 'Working with Roblox studios, since 2020' },
  { k: '7',      v: 'Live games at Firebit, which I co-founded' },
  { k: '18k+',   v: 'Members in the Firebit community' },
  { k: '8.5k+',  v: 'Roblox games tracked by my Pulse' },
  { k: '+40%',   v: 'Over target at Liberty (Nasdaq: LILA)' },
];

// What I do now, one card per role, shown first on the home page.
export const ROLES = [
  {
    icon: '🎮',
    org: 'Firebit Studios',
    role: 'Co-founder, Game Analytics & Operations · since 2020',
    body: 'I run analytics for our 7 live Roblox games: each game\'s own data through Roblox\'s Open Cloud API, retention triage, ad campaign reviews, and A/B tests: a thumbnail test that found no real winner, and the next one designed on Roblox Experiments.',
    link: { label: 'SEE THE CASE STUDY', tab: 0, anchor: 'flagships' },
  },
  {
    icon: '📈',
    org: 'Roblox Pulse',
    role: 'Built and run solo · tracking since May 2026',
    body: 'Live analytics for the whole Roblox market: 8,500+ games read every 30 minutes, 7.3 million player-count readings so far. Developers use it to check a launch against thousands of others, time updates, price game passes and estimate revenue, with a free API.',
    link: { label: 'OPEN PULSE ↗', href: 'https://pulse.shipfox.me' },
  },
  {
    icon: '📊',
    org: 'Liberty Puerto Rico',
    role: 'Reporting & Business Analysis · part of Liberty Latin America (Nasdaq: LILA, 20+ countries)',
    body: 'Reporting, cost models, automation and fiber network data in ArcGIS for Puerto Rico\'s telecom network, which took over AT&T\'s Puerto Rico operations in 2020. I also set up the databases that store our fiber data. Highlights: the make-vs-buy study that moved field work in-house, and the aging report that found 25% of completions missing.',
    link: { label: 'SEE THE EXPERIENCE', tab: 1 },
  },
  {
    icon: '🛰️',
    org: 'Maxar Technologies',
    role: 'GIS Data Analyst · 2023 to 2025',
    body: 'Satellite data analysis across 1,000+ structures for U.S. Army, Navy and Texas projects under strict accuracy rules. As peer reviewer, cut rework 15% with new QA workflows.',
    link: { label: 'SEE THE EXPERIENCE', tab: 1 },
  },
];

// The roles I'm applying for, shown at the top so recruiters can match me to an opening.
export const TARGET_ROLES = ['Game Data Analyst', 'Product Analyst (games)', 'Business / BI Analyst'];

// Published word for word with each speaker's approval. Digit's was drafted for him, at his request, from what he has seen first-hand.
export const TESTIMONIALS = [
  {
    quote: 'One of the best examples of what the new generation can do for legacy companies such as this telecommunications one, one of the few people who believe in data driven decisions, reporting and execution and played a pivotal role on the success of the PNM (proactive network maintenance) project that restructured all Puerto Rico.',
    who: 'Robindranath Maharaj',
    org: 'Director of Technical Operations, Liberty Puerto Rico',
    context: 'PNM was Liberty\'s first proactive network maintenance program, built from the ground up. Liberty has since launched a network guarantee for its customers.',
  },
  {
    quote: 'Edu\'s been part of Firebit since day one. Whenever we\'re arguing about what to build next or where to spend money, he\'s the one who comes back with the actual numbers, and most of the time he\'s right.',
    who: 'Digit',
    org: 'Owner, Firebit Studios',
  },
];

export const HOW = [
  { k: '01', t: 'Find the problem in the data', b: 'Reconcile sources, test the obvious explanation and look for what standard reporting misses.' },
  { k: '02', t: 'Build the fix', b: 'Models, dashboards and automations that run without me: Python, SQL, Power BI, Power Automate.' },
  { k: '03', t: 'Train people to use it', b: 'Guides and meetings in English and Spanish, from field technicians to the VP.' },
];

export const skills = [
  { icon:'🎮', title:'Player Analytics', body:'Cohort retention, segmentation, launch benchmarks, update impact and lifecycle stages, built on live Roblox data in Pulse.' },
  { icon:'📈', title:'Analysis', body:'Before/after impact analysis, correlation and R², forecasting, KPI design, queue math (Little\'s law), data validation and reconciliation.' },
  { icon:'📊', title:'Data & BI', body:'SQL (PostgreSQL), database setup, Python (pandas), Power BI, Power Query (M), advanced Excel, Microsoft Fabric, SAP, Oracle, SharePoint, ArcGIS and QGIS.' },
  { icon:'🤖', title:'AI & Automation', body:'Claude and Claude Code, Copilot, AI agents with human review, Power Automate, Microsoft Forms. Every output validated.' },
  { icon:'🌐', title:'Web', body:'JavaScript, React, Next.js, Recharts, Vercel, Neon Postgres, GitHub Actions.' },
  { icon:'🌎', title:'Bilingual Edge', body:'Native English and Spanish. Works across field, analytical and executive audiences, and leads meetings in both languages.' },
];

export const projects = [
  {
    name:'Roblox Pulse',
    tag:'LIVE · ROBLOX',
    client:'Built and run solo',
    desc:'Live analytics for the whole Roblox market: 8,500+ games read around the clock into Postgres. Lifecycle stages, 90-day launch percentile curves, update impact against matched weekdays, session length from Little\'s law, game pass pricing and a revenue model fit to public payout tiers. Free API and a public methodology page that shows its limits: every metric is a proxy from public data.',
    chips:['Next.js','Postgres','Free API'],
    url:'https://pulse.shipfox.me',
    visual:{ type:'iframe', src:'https://pulse.shipfox.me' },
  },
  {
    name:'Player Retention Dashboard',
    tag:'NDA · REAL DATA',
    client:'Roblox game, name withheld',
    desc:'Real per-user D1 to D14 cohort retention over 89 days (Feb to May 2026): D1 about 7.6%, D7 about 0.85%, D14 about 0.55%. Built as a Recharts dashboard. Click to explore.',
    chips:['Recharts','Cohorts','Live Demo'],
    onClick:'modal',
    visual:{ type:'chart' },
  },
  {
    name:'Repairs That Didn\'t Last',
    tag:'CASE STUDY · 2025',
    client:'Liberty Puerto Rico',
    desc:'Quality score rose from 57.6 to 87.9 across 1,143 repaired nodes. A follow-up study found 62% of 811 nodes slipped after repair, turning a success metric into a quality question. Separately, 52,000+ modem records showed R² under 0.01 against quality, ruling out usage as the driver.',
    chips:['Impact Analysis','R²','Python'],
    visual:{ type:'flow', steps:['1,143 repairs','57.6 to 87.9','62% slipped','Quality question'], bg:'#d81a1d' },
  },
  {
    name:'Node Health Bands',
    tag:'PYTHON · 2026',
    client:'Liberty Puerto Rico',
    desc:'A pandas algorithm sorts about 3,600 network nodes into 4 health bands with a two-week trend; one deep dive found 396 nodes degraded in a week across 9 tech bases. Tested a vendor score against Viavi XperTrack across 3,647 nodes (66.9% to 68.7% agreement).',
    chips:['Python','pandas','Validation'],
    visual:{ type:'flow', steps:['3,600 nodes','4 health bands','2-week trend','396 flagged'], bg:'#1a1410' },
  },
  {
    name:'SpliceTrace and the Splice Database',
    tag:'REQUIREMENTS · 2026',
    client:'Liberty Puerto Rico',
    desc:'Consolidated 4,300+ legacy spreadsheets into a 450,000+ record splice database and corrected a key figure overstated by more than double. Defined requirements for SpliceTrace, which turns service orders into field work packages, and directed the developer from a 9-screen prototype to production.',
    chips:['Data Model','Requirements','Product'],
    visual:{ type:'flow', steps:['4,300+ sheets','450k records','9-screen prototype','Production'], bg:'#e9b04d' },
  },
  {
    name:'Maxar Geospatial QA',
    tag:'GIS · DEFENCE',
    client:'Maxar Technologies (through Wovenware)',
    desc:'Spatial analysis of satellite data across 1,000+ structures for U.S. Army, Navy and Texas projects under strict accuracy requirements. As peer reviewer, cut rework 15% with new QA workflows.',
    chips:['GIS','QA','-15% Rework'],
    visual:{ type:'flow', steps:['Satellite data','2D/3D analysis','Peer review','-15% rework'], bg:'#d81a1d' },
  },
];

// Figures as read from pulse.shipfox.me in late November 2026.
export const findings = [
  {
    k:'7x',
    title:'An update that multiplied a game',
    body:'King Legacy averaged about 5,500 players through October. Update 11 Part 1 and a Halloween event landed on 6 Nov: daily new visits went from 443k to 2.8M in two days, and the 7-day average peaked at 40,066. Three weeks on it still held 88% of that peak, so the update carried it, not a one-day spike.',
    url:'https://pulse.shipfox.me/games/1451439645',
  },
  {
    k:'2.5x',
    title:'Checking the revenue model',
    body:'Pulse estimates revenue from Roblox\'s Top Earning rank, since Roblox publishes no amounts. The one company-reported figure, Bloxburg\'s SEK 19M for Jul to Sep 2026 (about $0.67M a month), shows the model reading about 2.5 times low there. So every figure carries a range and an estimate label, and the check is published.',
    url:'https://pulse.shipfox.me/methodology#revenue-checks',
  },
  {
    k:'199',
    title:'What game passes cost',
    body:'Every pass of 1,714 games averaging 1,000+ players, read daily: 89% sell passes, the median costs 199 Robux (about 53c to the creator), and 99, 199 and 299 are the most used prices. Games in the Top Earning list charge more, a median of 250. Roblox hides sales, so this is pricing, not revenue.',
    url:'https://pulse.shipfox.me/passes',
  },
];

export const experience = [
  {
    company:'Liberty Communications of Puerto Rico',
    role:'Fiber Documentation Specialist, Reporting & Business Analysis',
    date:'APR 2026 TO PRESENT',
    location:'San Juan, PR',
    bullets:[
      'Own B2B fiber assignment for Puerto Rico and USVI: 500+ circuit assignments for enterprise, healthcare, government and carrier clients across 30+ hubs, with turnaround 65% faster.',
      'Found about 25% of completions missing from the Director\'s weekly aging report and raised its correlation with the live system from 0.14 to 0.86.',
      'Built a SharePoint-connected Power Query report (958 cleared orders over 53 weeks) the team refreshes without me.',
      'Run a daily AI agent that drafts the morning queue summary and work packages for human approval, phase 1 of a 3-phase automation roadmap I defined.',
      'Rebuilt the field capacity model for 20 technicians across 6 regions: demand at about 2x plan, 4 unmodelled work streams and a headcount gap.',
      'Map and maintain fiber network data in ArcGIS and set up the databases that store it, including a 450,000+ record splice database consolidated from 4,300+ legacy spreadsheets.',
    ],
  },
  {
    company:'Firebit Studios (Roblox studio)',
    role:'Co-founder, Game Analytics & Operations',
    date:'DEC 2020 TO PRESENT',
    location:'Remote',
    bullets:[
      'Co-founded the studio and have run its analytics and operations since 2020, across 7 live Roblox games and an 18,000+ member community, alongside my full-time roles. Superuser in the studio\'s Roblox group, the top rank under the owner.',
      'AI-assisted automation for asset pipelines and large content libraries, cutting production rework 20%. Bilingual bridge between the dev team and operations.',
      'Built a script on Roblox\'s Open Cloud Analytics API that exports each game\'s own data: players, new vs returning, D1 and D7 retention, payers, revenue and platform.',
      'Analysed a randomised thumbnail A/B test (5 variants, 10,362 impressions in the even round): no significant difference (p = 0.73). Showed the auto-picked winner rested on noise and sized the next test at about 46,000 impressions per variant.',
      'Showed a sponsored ad campaign rented players rather than building an audience: 93% new players, 2 to 3% D1 retention and at most 28 payers in 140 days, benchmarked against 21 PvE shooters in Pulse.',
    ],
  },
  {
    company:'Liberty Communications of Puerto Rico',
    role:'Data Analyst, then Business Analyst, Proactive Network Maintenance (contract via AppleOne)',
    date:'APR 2025 TO APR 2026',
    location:'San Juan, PR',
    bullets:[
      'Make-vs-buy study of 7,757 field tasks: contractors cost about 20x more per node and took about 3x longer. Leadership moved to in-house crews at scale.',
      'Measured repair impact across 1,143 nodes (quality 57.6 to 87.9), then found 62% of 811 nodes slipped afterwards.',
      'ABC inventory analysis of 185 materials with safety stock and reorder points; 2025 node-hardening bill of materials used to set purchase quantities.',
      'KPI reviews of 32,166 maintenance requests over 37 weeks; daily node health ranking for the VP of Technical Operations.',
      'Led daily operations meetings with supervisors, the Director and the VP in English and Spanish.',
      'Beat targets by 40% across the full contract scope. All by hand, self-taught.',
    ],
  },
  {
    company:'Maxar Technologies (through Wovenware)',
    role:'GIS Data Analyst, Geospatial Intelligence & Quality',
    date:'MAR 2023 TO MAR 2025',
    location:'San Juan, PR',
    bullets:[
      'Spatial analysis of satellite data across 1,000+ structures for U.S. Army, Navy and Texas projects.',
      'As peer reviewer, cut rework 15% with new QA workflows. Trained incoming analysts and wrote user guides.',
      'Self-taught Power BI; went from minimum wage to a merit promotion.',
    ],
  },
];

export const badges = [
  {icon:'📊',name:'Google Data Analytics Professional Certificate',issuer:'Google · July 2025',bg:'#d81a1d',color:'#f5efe0'},
  {icon:'🌍',name:'Going Places with Spatial Analysis',issuer:'Esri · March 2025',bg:'#e9b04d',color:'#1a1410'},
  {icon:'🗺️',name:'Getting Started with GIS',issuer:'Esri · July 2024',bg:'#1a1410',color:'#f5efe0'},
];

export const education = [
  {icon:'🎮',name:'Video Game Design & Programming coursework',issuer:'Atlantic University · 3 years completed',bg:'#d81a1d',color:'#f5efe0'},
  {icon:'💻',name:'Computer Engineering coursework',issuer:'Polytechnic University of Puerto Rico · 1 year completed',bg:'#1a1410',color:'#f5efe0'},
];

export const CONTACT = {
  email: 'eduardo_trabajos007@outlook.com',
  location: 'San Juan, PR',
};
