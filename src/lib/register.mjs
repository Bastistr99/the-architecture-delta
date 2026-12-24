import { fromMarkdown } from 'mdast-util-from-markdown';
import { gfmTable } from 'micromark-extension-gfm-table';
import { gfmTableFromMarkdown } from 'mdast-util-gfm-table';
import { toString } from 'mdast-util-to-string';

function requireValue(value, message) {
  if (!value) throw new Error('Unternehmensregister: ' + message);
  return value;
}

// Read only approved structural fields. Never render the entire internal document.
export function readRegister(markdown) {
  const { children } = fromMarkdown(markdown, {
    extensions: [gfmTable()], mdastExtensions: [gfmTableFromMarkdown()],
  });
  const current = children.find(n => n.type === 'paragraph' && toString(n).startsWith('Aktueller Stand '));
  const [, version, status] = requireValue(current && toString(current).match(
    /^Aktueller Stand (v[\d.]+) · ([^\n]+)/
  ), 'Stand und Status fehlen.');

  // Later versions inherit unchanged subject areas, in document order.
  const sections = new Map();
  let active = false;
  let found = false;
  let area;
  for (const node of children) {
    if (node.type === 'heading' && node.depth <= 2) {
      if (found) break;
      const scenario = toString(node).match(/^(v[\d.]+) · Szenarioannahmen/);
      active = Boolean(scenario);
      found = scenario?.[1] === version;
      area = undefined;
    } else if (active && node.type === 'heading' && node.depth === 3) {
      area = toString(node).split(' · ')[0];
      sections.set(area, []);
    } else if (area) sections.get(area).push(node);
  }
  requireValue(found, 'Szenarioabschnitt für ' + version + ' fehlt.');
  const nodes = key => requireValue(sections.get(key), key + ' fehlt.');
  function paragraph(key) {
    const p = nodes(key).find(n => n.type === 'paragraph');
    return toString(requireValue(p, key + ' benötigt einen Absatz.'));
  }
  function table(key, column, width) {
    const t = nodes(key).find(n => n.type === 'table' && toString(n.children[0].children[0]) === column);
    const rows = requireValue(t, 'Tabelle fehlt: ' + column).children.slice(1)
      .map(row => row.children.map(cell => toString(cell).trim()));
    requireValue(rows.length && rows.every(row => row.length === width && row.every(Boolean)),
      'Spalten oder Werte prüfen: ' + column);
    return rows;
  }
  const staff = table('Organisation', 'Standort', 3);
  const totalRow = requireValue(staff.find(([name]) => name === 'Gesamt'), 'Gesamtsumme fehlt.');
  function count(label) {
    const value = Number(label.replaceAll('.', ''));
    requireValue(Number.isSafeInteger(value) && value > 0, 'Ungültige Mitarbeiterzahl: ' + label);
    return value;
  }
  const total = count(totalRow[1]);
  const sites = staff.filter(row => row !== totalRow)
    .map(([name, label, tasks]) => ({ name, label, tasks, size: count(label) }));
  requireValue(sites.reduce((sum, site) => sum + site.size, 0) === total, 'Standorte und Gesamtzahl stimmen nicht überein.');
  return {
    version, status, sites, total, headcount: totalRow[1], organization: paragraph('Organisation'),
    customers: paragraph('Geschäftsmodell'), businesses: table('Geschäftsmodell', 'Bereich', 3),
    process: paragraph('Prozesse'), contracts: table('Prozesse', 'Vertragsweg', 3),
    systems: table('Systemlandschaft', 'Domäne', 2), context: paragraph('Systemlandschaft'),
    openQuestions: paragraph('Offene Festlegungen'),
  };
}
