// Turns company names inside a piece of text into underlined links to their sites.
// Longest names first, so "Liberty Puerto Rico" wins over a shorter match.
const SITES = [
  ['Liberty Communications of Puerto Rico', 'https://www.libertypr.com'],
  ['Liberty Latin America', 'https://www.lla.com'],
  ['Liberty Puerto Rico', 'https://www.libertypr.com'],
  ['Firebit Studios', 'https://firebit.dev'],
  ['Maxar Technologies', 'https://www.maxar.com'],
  ['Roblox Pulse', 'https://pulse.shipfox.me'],
  ['Maxar', 'https://www.maxar.com'],
];

const PATTERN = new RegExp(`(${SITES.map(([n]) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');

export function linkCompanies(text) {
  if (typeof text !== 'string') return text;
  return text.split(PATTERN).map((part, i) => {
    const site = SITES.find(([n]) => n === part);
    return site
      ? <a key={i} className='co' href={site[1]} target='_blank' rel='noopener noreferrer'>{part}</a>
      : part;
  });
}

export const COMPANY_CSS = `
.co{color:inherit;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:3px;}
.co:hover{text-decoration-color:var(--gold, #e9b04d);}
`;
