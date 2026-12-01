import Head from 'next/head';
import Link from 'next/link';
import { linkCompanies, COMPANY_CSS } from '../components/Companies';
import socials from '../constants/socials';
import { HOW, skills, experience, badges, education, CONTACT, TARGET_ROLES, TESTIMONIALS } from '../data/profile';
import { flagships } from '../data/showcase';

// The same facts as the home page without the game theme, for non-gaming roles.
const CSS = `
body{background:#fbfaf7;color:#1c1c1c;font-family:Inter,system-ui,-apple-system,'Segoe UI',sans-serif;line-height:1.55;margin:0;}
.w{max-width:780px;margin:0 auto;padding:56px 20px 64px;}
.w h1{font-size:2.2rem;line-height:1.1;letter-spacing:-.02em;margin:0;}
.w .lead{font-size:1.1rem;color:#333;margin:12px 0 0;}
.w .links{display:flex;flex-wrap:wrap;gap:10px 18px;margin-top:16px;font-size:.95rem;}
.w a{color:#a01215;}
.w h2{font-size:1.25rem;letter-spacing:-.01em;margin:44px 0 14px;padding-bottom:6px;border-bottom:2px solid #1c1c1c;}
.w h3{font-size:1.05rem;margin:0;}
.w .muted{color:#666;font-size:.9rem;}
.w .case{border:1px solid #ddd;border-radius:10px;padding:16px 18px;margin-bottom:14px;background:#fff;}
.w dl{display:grid;grid-template-columns:auto 1fr;gap:4px 14px;margin:10px 0 0;font-size:.95rem;}
.w dt{font-weight:700;}
.w dd{margin:0;}
.w .how{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;}
.w .job{margin-bottom:22px;}
.w .job-top{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;}
.w ul{margin:8px 0 0;padding-left:1.2rem;}
.w li{margin-top:4px;}
.w .nums{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin-top:22px;}
.w .nums div{border:1px solid #ddd;border-radius:10px;padding:12px 14px;background:#fff;}
.w .nums b{display:block;font-size:1.6rem;line-height:1.1;letter-spacing:-.02em;}
.w .nums span{font-size:.85rem;color:#555;}
.w .back{display:inline-block;margin-bottom:24px;font-size:.9rem;}
`;

// Key results a corporate recruiter can scan; each one is backed by a case study or role below.
const NUMBERS = [
  ['+40%', 'over target across my Liberty contract'],
  ['20x', 'contractor labour cost found in my make-vs-buy study'],
  ['450k+', 'fiber records in a database I consolidated'],
  ['1,000+', 'structures analysed for U.S. defense projects'],
];

export default function Work() {
  return (
    <>
      <Head>
        <title>Eduardo Bonilla Santos · Business and Data Analyst</title>
        <meta name='description' content='Bilingual business and data analyst in San Juan, Puerto Rico. Case studies, experience and skills.' />
      </Head>
      <style dangerouslySetInnerHTML={{ __html: CSS + COMPANY_CSS }} />
      <main className='w'>
        <Link className='back' href='/'>← Gaming portfolio and Roblox Pulse</Link>
        <h1>Eduardo Bonilla Santos</h1>
        <p className='lead'>{linkCompanies('Bilingual business and data analyst who turns messy operational data into decisions leadership acts on. Now at Liberty Puerto Rico, part of Nasdaq-listed Liberty Latin America; before that, satellite data for U.S. Army and Navy projects at Maxar. Co-founder of Firebit Studios, a Roblox studio, since 2020.')}</p>
        <div className='nums'>
          {NUMBERS.map(([k, v]) => (
            <div key={v}><b>{k}</b><span>{v}</span></div>
          ))}
        </div>
        <div className='links'>
          <span>San Juan, PR · open to remote, willing to travel</span>
          <a href={`mailto:${CONTACT.email}`} style={{ background: '#a01215', color: '#fff', padding: '4px 12px', borderRadius: 6, textDecoration: 'none', fontWeight: 700 }}>Contact me</a>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a href={socials.linkedin} target='_blank' rel='noopener noreferrer'>LinkedIn</a>
          <a href='https://github.com/shippyfoxy' target='_blank' rel='noopener noreferrer'>GitHub</a>
        </div>

        <p className='muted' style={{ marginTop: 18 }}><strong>Looking for:</strong> {TARGET_ROLES.join(', ')}. Remote, or willing to travel.</p>

        {TESTIMONIALS.map((t) => (
          <figure key={t.who} style={{ margin: '24px 0 0', borderLeft: '4px solid #a01215', padding: '4px 0 4px 16px' }}>
            <blockquote style={{ margin: 0, fontSize: '1.05rem', lineHeight: 1.6 }}>&ldquo;{t.quote}&rdquo;</blockquote>
            <figcaption className='muted' style={{ marginTop: 8 }}>{t.who}, {linkCompanies(t.org)}</figcaption>
          </figure>
        ))}

        <h2>How I work</h2>
        <div className='how'>
          {HOW.map((h) => (
            <div key={h.k}><h3>{h.t}</h3><p className='muted'>{h.b}</p></div>
          ))}
        </div>

        <h2>Case studies</h2>
        {flagships.map((f) => (
          <section key={f.id} className='case'>
            <h3>{f.title}</h3>
            <dl>
              <dt>Problem</dt><dd>{f.problem}</dd>
              <dt>What I did</dt><dd>{f.did}</dd>
              <dt>Result</dt><dd><strong>{f.result}</strong></dd>
              <dt>Tools</dt><dd>{f.tools.join(', ')}</dd>
            </dl>
            {f.url ? <p className='muted' style={{ margin: '10px 0 0' }}><a href={f.url} target='_blank' rel='noopener noreferrer'>Open the live site</a></p> : null}
          </section>
        ))}

        <h2>Experience</h2>
        {experience.map((e) => (
          <div key={`${e.company}-${e.date}`} className='job'>
            <div className='job-top'>
              <h3>{e.role}</h3>
              <span className='muted'>{e.date.replace(/\b([A-Z])([A-Z]+)\b/g, (m, a, b) => (m === 'TO' ? 'to' : a + b.toLowerCase()))}</span>
            </div>
            <div className='muted'>{linkCompanies(e.company)} · {e.location}</div>
            <ul>{e.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
          </div>
        ))}

        <h2>Skills</h2>
        {skills.map((s) => (
          <p key={s.title} style={{ margin: '0 0 8px' }}><strong>{s.title}:</strong> {s.body}</p>
        ))}

        <h2>Education and certifications</h2>
        <ul>
          {[...education, ...badges].map((b) => <li key={b.name}>{b.name}, {b.issuer}</li>)}
        </ul>
      </main>
    </>
  );
}
