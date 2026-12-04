import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ResponsiveContainer, Cell, LabelList,
} from 'recharts';
import { flagships, rhythm, kingLegacy, KL_UPDATE_DAY, passMedians, queries } from '../data/showcase';

const INK = '#1a1410';
const RED = '#d81a1d';
const GOLD = '#e9b04d';
const tick = { fill: INK, fontSize: 11, fontFamily: 'Inter', fontWeight: 700 };
const fmt = (v) => v.toLocaleString('en-GB');

export const SHOWCASE_CSS = `
.fs{display:flex;flex-direction:column;gap:24px;margin-bottom:56px;}
.fsc,#king-legacy{scroll-margin-top:24px;}
.fsc{background:var(--cream);border:3px solid var(--ink);box-shadow:6px 6px 0 0 var(--ink);border-radius:20px;display:grid;grid-template-columns:1.25fr 1fr;overflow:hidden;}
@media(max-width:820px){.fsc{grid-template-columns:1fr;}}
.fsc-t{padding:22px 24px;color:var(--ink);}
.fsc-v{border-left:3px solid var(--ink);background:var(--cream-2);padding:18px;display:flex;flex-direction:column;justify-content:center;gap:10px;min-width:0;}
@media(max-width:820px){.fsc-v{border-left:0;border-top:3px solid var(--ink);}}
.fsc-tag{display:inline-block;background:var(--primary);color:var(--cream);font-family:'Bangers',sans-serif;letter-spacing:.12em;font-size:.85rem;padding:3px 12px;border:3px solid var(--ink);border-radius:9999px;}
.fsc h3{font-family:'Bangers',sans-serif;font-size:1.9rem;letter-spacing:.02em;line-height:1;margin:12px 0 10px;}
.fsc dl{display:grid;grid-template-columns:auto 1fr;gap:6px 14px;font-size:.92rem;line-height:1.5;}
.fsc dt{font-family:'Bangers',sans-serif;letter-spacing:.08em;color:var(--primary);font-size:1rem;}
.fsc dd{color:rgba(26,20,16,.82);font-weight:500;}
.fsc dd.res{color:var(--ink);font-weight:800;}
@media(max-width:480px){.fsc dl{grid-template-columns:1fr;gap:2px;}.fsc dd{margin-bottom:8px;}}
.tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;}
.tile{background:var(--cream);border:3px solid var(--ink);border-radius:12px;padding:12px 8px;text-align:center;box-shadow:3px 3px 0 0 var(--ink);}
.tile b{display:block;font-family:'Bangers',sans-serif;font-size:1.8rem;color:var(--primary);line-height:1;}
.tile span{font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:rgba(26,20,16,.65);}
.vlabel{font-family:'Bangers',sans-serif;letter-spacing:.06em;color:var(--ink);font-size:1.1rem;}
.lab{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:22px;margin-bottom:56px;}
.lab .chart-card{display:flex;flex-direction:column;}
.lab .chart-card.wide{grid-column:1/-1;}
.lab a{color:var(--primary);font-family:'Bangers',sans-serif;letter-spacing:.08em;text-decoration:none;margin-top:10px;}
.sqlg{display:grid;grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:22px;margin-bottom:56px;}
@media(max-width:400px){.sqlg,.lab{grid-template-columns:1fr;}}
.sqlc{background:var(--cream);border:3px solid var(--ink);box-shadow:6px 6px 0 0 var(--ink);border-radius:20px;padding:20px;display:flex;flex-direction:column;gap:10px;color:var(--ink);min-width:0;}
.sqlc h3{font-family:'Bangers',sans-serif;font-size:1.35rem;letter-spacing:.02em;line-height:1.05;}
.sqlc p{font-size:.88rem;line-height:1.5;color:rgba(26,20,16,.78);font-weight:500;}
.sqlc pre{background:var(--ink);color:#f5efe0;border-radius:12px;padding:14px;font-size:.74rem;line-height:1.5;overflow-x:auto;font-family:ui-monospace,SFMono-Regular,Consolas,monospace;}
.sqlc a{color:var(--primary);font-family:'Bangers',sans-serif;letter-spacing:.08em;text-decoration:none;margin-top:auto;}
`;

function Bars({ chart }) {
  return (
    <>
      <div className='vlabel'>{chart.title}</div>
      <ResponsiveContainer width='100%' height={Math.max(170, chart.bars.length * 42)}>
        <BarChart data={chart.bars.map(([name, v]) => ({ name, v }))} layout='vertical' margin={{ top: 4, right: 48, left: 0, bottom: 0 }}>
          <XAxis type='number' hide domain={[0, 'dataMax']} />
          <YAxis type='category' dataKey='name' tick={tick} width={78} axisLine={{ stroke: INK }} tickLine={false} />
          <Bar dataKey='v' stroke={INK} strokeWidth={2} radius={[0, 6, 6, 0]} isAnimationActive={false}>
            {chart.bars.map((_, i) => <Cell key={i} fill={i === 0 ? RED : GOLD} />)}
            <LabelList dataKey='v' position='right' formatter={(v) => `${v}${chart.unit}`} style={{ ...tick, fontSize: 13 }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </>
  );
}

// Two curves scaled to their own peak, so daily players and concurrent players compare by shape.
function Compare({ c }) {
  return (
    <>
      <div className='vlabel'>{c.title}</div>
      <ResponsiveContainer width='100%' height={210}>
        <LineChart data={c.points} margin={{ top: 6, right: 8, left: -18, bottom: 0 }}>
          <CartesianGrid strokeDasharray='3 3' stroke='#1a141033' />
          <XAxis dataKey='t' type='number' domain={['dataMin', 'dataMax']} ticks={[-14, 0, 14, 28, 42]} tick={tick} axisLine={{ stroke: INK }} />
          <YAxis tick={tick} axisLine={{ stroke: INK }} domain={[0, 1]} ticks={[0, 0.5, 1]} tickFormatter={(v) => `${v * 100}%`} />
          <ReferenceLine x={0} stroke={INK} strokeDasharray='4 3' />
          <Line dataKey='hh' name={c.b} stroke={GOLD} strokeWidth={3} dot={false} connectNulls isAnimationActive={false} />
          <Line dataKey='rv' name={c.a} stroke={RED} strokeWidth={3} dot={false} isAnimationActive={false} />
        </LineChart>
      </ResponsiveContainer>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '.78rem', fontWeight: 700, color: INK }}>
        <span><span style={{ display: 'inline-block', width: 14, height: 4, background: RED, marginRight: 6, verticalAlign: 'middle' }} />{c.a}</span>
        <span><span style={{ display: 'inline-block', width: 14, height: 4, background: GOLD, marginRight: 6, verticalAlign: 'middle' }} />{c.b}</span>
      </div>
    </>
  );
}

export function Flagships() {
  return (
    <div className='fs'>
      {flagships.map((f) => (
        <article key={f.id} id={f.id} className='fsc'>
          <div className='fsc-t'>
            <span className='fsc-tag'>{f.tag}</span>
            <h3>{f.title}</h3>
            <dl>
              <dt>PROBLEM</dt><dd>{f.problem}</dd>
              <dt>WHAT I DID</dt><dd>{f.did}</dd>
              <dt>RESULT</dt><dd className='res'>{f.result}</dd>
              <dt>TOOLS</dt><dd>{f.tools.join(' · ')}</dd>
            </dl>
          </div>
          <div className='fsc-v'>
            {f.chart ? <Bars chart={f.chart} /> : f.compare ? <Compare c={f.compare} /> : (
              <>
                <div className='tiles'>
                  {f.tiles.map(([k, v]) => <div key={v} className='tile'><b>{k}</b><span>{v}</span></div>)}
                </div>
                <a className='btn btn-gold' style={{ alignSelf: 'flex-start', fontSize: '1rem' }} href={f.url} target='_blank' rel='noopener noreferrer'>OPEN PULSE ↗</a>
              </>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

const ChartTip = ({ active, payload, label, unit = '' }) => (active && payload?.length ? (
  <div style={{ background: '#f5efe0', border: `3px solid ${INK}`, borderRadius: 10, padding: '8px 12px', fontFamily: 'Inter', fontSize: '.8rem', fontWeight: 800, color: INK }}>
    {label}: {fmt(payload[0].value)}{unit}
  </div>
) : null);

export function DataLab() {
  const peak = Math.max(...kingLegacy.map((d) => d.players));
  return (
    <div className='lab'>
      <div className='chart-card wide' id='king-legacy'>
        <div className='chart-title'>AN UPDATE THAT 7X&apos;D A GAME</div>
        <div className='chart-sub'>King Legacy, daily average players, 1 Oct to 27 Nov 2026. Update 11 Part 1 and a Halloween event shipped on 6 Nov; weekends spike on top.</div>
        <ResponsiveContainer width='100%' height={230}>
          <LineChart data={kingLegacy} margin={{ top: 8, right: 12, left: -6, bottom: 0 }}>
            <CartesianGrid strokeDasharray='3 3' stroke='#1a141033' />
            <XAxis dataKey='day' tick={tick} interval={9} axisLine={{ stroke: INK }} />
            <YAxis tick={tick} axisLine={{ stroke: INK }} tickFormatter={(v) => `${v / 1000}k`} domain={[0, Math.ceil(peak / 10000) * 10000]} />
            <Tooltip content={<ChartTip unit=' players' />} />
            <ReferenceLine x={KL_UPDATE_DAY} stroke={RED} strokeDasharray='4 3' label={{ value: 'Update 11', position: 'insideTopLeft', fill: RED, fontSize: 12, fontWeight: 800 }} />
            <Line type='monotone' dataKey='players' stroke={INK} strokeWidth={2.5} dot={false} isAnimationActive={false} />
          </LineChart>
        </ResponsiveContainer>
        <a href='https://pulse.shipfox.me/games/1451439645#updates' target='_blank' rel='noopener noreferrer'>SEE IT IN PULSE ↗</a>
      </div>

      <div className='chart-card'>
        <div className='chart-title'>SATURDAY IS 128%</div>
        <div className='chart-sub'>All tracked players by day of week, as % of the weekly average, last 20 weeks. Ship updates before the weekend.</div>
        <ResponsiveContainer width='100%' height={200}>
          <BarChart data={rhythm.map(([d, v]) => ({ d, v }))} margin={{ top: 18, right: 6, left: -22, bottom: 0 }}>
            <XAxis dataKey='d' tick={tick} axisLine={{ stroke: INK }} tickLine={false} />
            <YAxis tick={tick} axisLine={{ stroke: INK }} domain={[0, 140]} ticks={[0, 50, 100]} />
            <ReferenceLine y={100} stroke={INK} strokeDasharray='4 3' />
            <Bar dataKey='v' stroke={INK} strokeWidth={2} radius={[4, 4, 0, 0]} isAnimationActive={false}>
              {rhythm.map(([d]) => <Cell key={d} fill={d === 'Sat' || d === 'Sun' ? RED : GOLD} />)}
              <LabelList dataKey='v' position='top' style={{ ...tick, fontSize: 11 }} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <a href='https://pulse.shipfox.me/#rhythm' target='_blank' rel='noopener noreferrer'>SEE IT IN PULSE ↗</a>
      </div>

      <div className='chart-card'>
        <div className='chart-title'>WHAT A GAME PASS COSTS</div>
        <div className='chart-sub'>Median pass price in Robux, subgenres with 30+ games read. Roblox hides sales, so this is pricing, not revenue.</div>
        <ResponsiveContainer width='100%' height={360}>
          <BarChart data={passMedians.map(([s, v]) => ({ s, v }))} layout='vertical' margin={{ top: 0, right: 36, left: 0, bottom: 0 }}>
            <XAxis type='number' hide />
            <YAxis type='category' dataKey='s' tick={{ ...tick, fontSize: 10.5 }} width={128} axisLine={{ stroke: INK }} tickLine={false} interval={0} />
            <Tooltip content={<ChartTip unit=' Robux' />} cursor={{ fill: '#1a141014' }} />
            <Bar dataKey='v' fill={GOLD} stroke={INK} strokeWidth={2} radius={[0, 4, 4, 0]} isAnimationActive={false}>
              <LabelList dataKey='v' position='right' style={{ ...tick, fontSize: 11 }} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <a href='https://pulse.shipfox.me/passes#by-subgenre' target='_blank' rel='noopener noreferrer'>SEE IT IN PULSE ↗</a>
      </div>
    </div>
  );
}

export function SqlShowcase() {
  return (
    <div className='sqlg'>
      {queries.map((q) => (
        <div key={q.title} className='sqlc'>
          <h3>{q.title}</h3>
          <p>{q.why}</p>
          <pre><code>{q.sql}</code></pre>
          <a href={q.url} target='_blank' rel='noopener noreferrer'>SIMPLIFIED FROM PULSE&apos;S SOURCE ↗</a>
        </div>
      ))}
    </div>
  );
}
