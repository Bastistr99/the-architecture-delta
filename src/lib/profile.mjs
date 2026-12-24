import { fromMarkdown } from 'mdast-util-from-markdown';
import { gfmTable } from 'micromark-extension-gfm-table';
import { gfmTableFromMarkdown } from 'mdast-util-gfm-table';
import { toString } from 'mdast-util-to-string';

function check(condition, label) {
  if (!condition) throw new Error('Unternehmensprofil: ' + label);
}

function number(value) {
  const n = Number(value.replaceAll('.', '').replace(',', '.').replace('%','').trim());
  check(Number.isFinite(n) && n > 0, 'Ungültige Zahl ' + value);
  return n;
}

export function readProfile(source, baseline) {
  const { children } = fromMarkdown(source, {
    extensions:[gfmTable()], mdastExtensions:[gfmTableFromMarkdown()],
  });
  const tables = new Map();
  for (const block of children) {
    if (block.type !== 'table') continue;
    const [header,...rows] = block.children.map(row => row.children.map(c => toString(c).trim()));
    check(rows.every(row => row.length === header.length && row.every(Boolean)), header[0]);
    tables.set(header[0], rows);
  }
  function table(key) {
    check(tables.has(key), 'Fehlende Tabelle ' + key);
    return tables.get(key);
  }
  function totals(key, cols) {
    const rows = table(key);
    const total = rows.at(-1);
    check(['Gesamt','Konzern'].includes(total[0]), key + ' ohne Summe');
    const data = rows.slice(0,-1);
    for (const col of cols) {
      const sum = data.reduce((acc,row) => acc + number(row[col]),0);
      check(Math.abs(sum - number(total[col])) < 0.001, key + ' – Summe in Spalte ' + (col+1));
    }
    return { data,total };
  }
  function match(pattern) {
    const m = source.match(pattern);
    check(m, 'Erwartete Angabe fehlt: ' + pattern);
    return m;
  }
  const [,name,version] = match(/^# (.+) · Unternehmensprofil (v[\d.]+)/);
  check(version === baseline.version, 'Profilversion und Registerversion stimmen nicht überein');
  const [,year] = match(/## Wirtschaftlicher Rahmen für (\d{4})/);
  const staff = totals('Standort',[1]);
  check(number(staff.total[1]) === baseline.total, 'Abweichung zur Belegschaft im Register');
  const locations = staff.data.map(([name,label,tasks])=>({name,label,tasks,size:number(label)}));
  check(locations.length === baseline.sites.length && baseline.sites.every(site =>
    locations.some(loc => loc.name === site.name && loc.size === site.size && loc.tasks === site.tasks)
  ), 'Standorte weichen vom Register ab');
  const sales = totals('Geschäftsbereich',[1,2]);
  const revenue = number(sales.total[1]);
  const divisions = sales.data.map(([name,amount,share,source])=>{
    const base = baseline.businesses.find(row=>row[0] === name);
    check(base, 'Fehlender Geschäftsbereich im Register: ' + name);
    check(Math.abs(100*number(amount)/revenue-number(share)) < 0.05, 'Umsatzanteil ' + name);
    return {name,amount,share,source,service:base[1],pct:number(share)};
  });
  const [,ebitda,dep,ebit] = match(/Bei ([\d.,]+) Mio. € EBITDA und ([\d.,]+) Mio. € Abschreibungen ergeben sich ([\d.,]+) Mio. € EBIT/);
  check(Math.abs(number(ebitda)-number(dep)-number(ebit))<0.001, 'Ergebnisrechnung');
  const teams = totals('Team',[1,2]);
  const people = table('Fiktive Person').map(([full,area,question])=>{
    const [name,role] = full.split(', ');
    return {name,role,area,question};
  });
  const chart = children.find(n=>n.type==='code' && n.lang==='mermaid')?.value || '';
  const branches = [];
  for (const line of chart.split('\n').slice(1).filter(l=>l.trim())) {
    const m = line.trim().match(/^(\w+)(?:\[([^\]]+)\])? (?:-->|-\. (.+?) \.->) (\w+)(?:\[([^\]]+)\])?$/);
    check(m, 'Unbekannte Organigrammzeile ' + line);
    const [,from,fromLabel,relation,to,toLabel] = m;
    branches.push({from,fromLabel,relation,to,toLabel});
  }
  const leaders = branches.filter(b=>b.from==='CEO').map(b=>({
    label:b.toLabel, person:people.find(p=>p.role===b.toLabel),
    areas:branches.filter(r=>r.from===b.to).map(r=>r.toLabel),
  }));
  const revision = branches.find(b=>b.to==='AR' && b.relation);
  const board = branches.find(b=>b.from==='AR' && b.to==='CEO');
  check(board && revision && leaders.length, 'Aufsicht und Berichtslinien prüfen');
  const margin = value => (100*number(value)/revenue).toLocaleString('de-DE',{maximumFractionDigits:1})+' %';
  return {
    name,version,year,locations,people,leaders,revision,board,divisions,history:table('Zeitraum'),
    ownership:match(/Die Muttergesellschaft ist [^\n]+/)[0],
    revenue:sales.total[1],ebitda,dep,ebit,ebitMargin:margin(ebit),ebitdaMargin:margin(ebitda),
    budget:teams.total[2],itCount:teams.total[1],budgetShare:margin(teams.total[2]),
    teams:teams.data.map(([name,count,cost,work])=>({
      name,count,cost,work,staffPct:100*number(count)/number(teams.total[1]),costPct:100*number(cost)/number(teams.total[2]),
    })),
    steps:table('Schritt'),strategy:children.find(n=>n.type==='list').children.map(n=>toString(n)),
  };
}
