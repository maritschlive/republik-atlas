#!/usr/bin/env node
// Automatischer täglicher Politik-Feed-Updater für Republik-Atlas
// Ruft ausschließlich offizielle, öffentlich zugängliche Quellen ab:
// - ARD Tagesschau API (Inland / Politik)
// - Deutscher Bundestag (RSS: Aktuelle Themen)
// - Bundesrat (RSS: PlenumKOMPAKT)
// - Bundesregierung (RSS)
// Keine externen Abhängigkeiten (reines Node.js 20+).

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_PATH = path.resolve(__dirname, '../data/live_feed.json');
const UA = 'RepublikAtlasBot/1.0 (+https://github.com/maritschlive/republik-atlas)';

// Tagesschau API regionId -> ISO 3166-2 Bundesland
const TAGESSCHAU_REGION_MAP = {
  1: 'DE-BW',
  2: 'DE-BY',
  3: 'DE-BE',
  4: 'DE-BB',
  5: 'DE-HB',
  6: 'DE-HH',
  7: 'DE-HE',
  8: 'DE-MV',
  9: 'DE-NI',
  10: 'DE-NW',
  11: 'DE-RP',
  12: 'DE-SL',
  13: 'DE-SN',
  14: 'DE-ST',
  15: 'DE-SH',
  16: 'DE-TH',
};

const STATE_KEYWORDS = [
  ['DE-BW', /\b(Baden-Württemberg|Stuttgart|Özdemir)\b/i],
  ['DE-BY', /\b(Bayern|München|Söder|Freistaat Bayern)\b/i],
  ['DE-BE', /\b(Berlin|Abgeordnetenhaus|Wegner)\b/i],
  ['DE-BB', /\b(Brandenburg|Potsdam|Woidke)\b/i],
  ['DE-HB', /\b(Bremen|Bremerhaven|Bovenschulte)\b/i],
  ['DE-HH', /\b(Hamburg|Tschentscher)\b/i],
  ['DE-HE', /\b(Hessen|Wiesbaden|Boris Rhein)\b/i],
  ['DE-MV', /\b(Mecklenburg-Vorpommern|Schwerin|Schwesig)\b/i],
  ['DE-NI', /\b(Niedersachsen|Hannover|Olaf Lies)\b/i],
  ['DE-NW', /\b(Nordrhein-Westfalen|NRW|Düsseldorf|Wüst)\b/i],
  ['DE-RP', /\b(Rheinland-Pfalz|Mainz|Schnieder)\b/i],
  ['DE-SL', /\b(Saarland|Saarbrücken|Rehlinger)\b/i],
  ['DE-SN', /\b(Sachsen(?!-Anhalt)|Dresden|Kretschmer)\b/i],
  ['DE-ST', /\b(Sachsen-Anhalt|Magdeburg|Siegmund)\b/i],
  ['DE-SH', /\b(Schleswig-Holstein|Kiel|Daniel Günther)\b/i],
  ['DE-TH', /\b(Thüringen|Erfurt|Mario Voigt)\b/i],
];

const PARTY_PATTERNS = [
  ['CDU', /\b(CDU|Union)\b/],
  ['CSU', /\b(CSU|Union)\b/],
  ['SPD', /\bSPD\b/],
  ['GRUENE', /\b(Grünen?|Bündnis 90)\b/i],
  ['AFD', /\bAfD\b/],
  ['LINKE', /\b(Die Linke|Linkspartei|Linke)\b/],
  ['BSW', /\bBSW\b/],
  ['FDP', /\bFDP\b/],
  ['FW', /\bFreie[n]? Wähler\b/i],
];

const CATEGORY_PATTERNS = [
  ['Haushalt', /\b(Haushalt|Etat|Steuer|Schuldenbremse|Sondervermögen|Finanz|Milliarden)\b/i],
  ['Sicherheit', /\b(Polizei|Bundeswehr|Verteidigung|BND|Verfassungsschutz|Cyber|Sicherheit|Waffen|Kriminalität)\b/i],
  ['Migration', /\b(Migration|Asyl|GEAS|Abschiebung|Grenze|Flüchtling)\b/i],
  ['Soziales', /\b(Rente|Pflege|Grundsicherung|Bürgergeld|Mindestlohn|Sozial|Kindergeld|Wohnen|Miete)\b/i],
  ['Gesundheit', /\b(Organspende|Krankenhaus|Gesundheit|Krankenkasse|Pflegeversicherung|Notfall|Arzt)\b/i],
  ['Klima & Energie', /\b(Klima|Energie|Strom|Gas|Wasserstoff|Windkraft|CO2|Heizung|Atom)\b/i],
  ['Wirtschaft', /\b(Wirtschaft|Industrie|Bürokratie|Unternehmen|Handel|Mercosur|Zoll|Bauordnung|Tarif)\b/i],
  ['Bildung', /\b(Schule|Bildung|Kita|Ganztag|Universität|Hochschule|Lehrkräfte)\b/i],
  ['Verkehr', /\b(Bahn|Deutschlandticket|Verkehr|Autobahn|Führerschein|Brücke|ÖPNV)\b/i],
  ['Verwaltung', /\b(Digital|Wallet|Datenschutz|Verwaltung|Behörde|Besoldung|Justiz)\b/i],
];

const POLITICS_FILTER_RE =
  /\b(Bundestag|Bundesrat|Kabinett|Bundesregierung|Regierung|Gesetz|Beschluss|Reform|Koalition|Landtag|Minister|Kanzler|Partei|Wahl|Haushalt|Steuer|Rente|Pflege|Migration|Asyl|CDU|CSU|SPD|Grüne|AfD|Linke|FDP|BSW|Urteil|Verfassungsgericht|Merz|Klingbeil|Söder|Wüst|Özdemir|Schwesig|Woidke|Kretschmer|Siegmund|Organspende)\b/i;

function decodeEntities(str = '') {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/\s+/g, ' ')
    .trim();
}

function detectScope(text, regionIds = []) {
  if (Array.isArray(regionIds) && regionIds.length === 1) {
    const mapped = TAGESSCHAU_REGION_MAP[regionIds[0]];
    if (mapped) return mapped;
  }
  for (const [id, re] of STATE_KEYWORDS) {
    if (re.test(text)) return id;
  }
  return 'BUND';
}

function detectParties(text) {
  const found = [];
  for (const [key, re] of PARTY_PATTERNS) {
    if (re.test(text)) found.push(key);
  }
  return found.slice(0, 4);
}

function detectCategory(text) {
  for (const [cat, re] of CATEGORY_PATTERNS) {
    if (re.test(text)) return cat;
  }
  return 'Parlament';
}

function formatGermanDate(dateObj) {
  const months = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Juni', 'Juli', 'Aug', 'Sept', 'Okt', 'Nov', 'Dez'];
  return `${dateObj.getDate()}. ${months[dateObj.getMonth()]} ${dateObj.getFullYear()}`;
}

function formatUpdatedLabel(dateObj) {
  const months = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Juni', 'Juli', 'Aug', 'Sept', 'Okt', 'Nov', 'Dez'];
  const hh = String(dateObj.getHours()).padStart(2, '0');
  const mm = String(dateObj.getMinutes()).padStart(2, '0');
  return `${dateObj.getDate()}. ${months[dateObj.getMonth()]} ${dateObj.getFullYear()}, ${hh}:${mm} Uhr`;
}

function parseRssItems(xmlText) {
  const items = [];
  const itemMatches = xmlText.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  for (const raw of itemMatches) {
    const getTag = (tag) => {
      const m = raw.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i'));
      return m ? decodeEntities(m[1]) : '';
    };
    const title = getTag('title');
    const link = getTag('link');
    const description = getTag('description');
    const pubDateStr = getTag('pubDate') || getTag('dc:date');
    const parsedDate = pubDateStr ? new Date(pubDateStr) : new Date();
    const validDate = Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate;

    if (title && link) {
      items.push({ title, link, description, date: validDate });
    }
  }
  return items;
}

async function fetchWithTimeout(url, timeoutMs = 12000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': UA, Accept: 'application/json, application/rss+xml, application/xml, text/xml' },
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchTagesschau() {
  const url = 'https://www.tagesschau.de/api2u/news/?ressort=inland';
  const raw = await fetchWithTimeout(url);
  const json = JSON.parse(raw);
  const news = Array.isArray(json.news) ? json.news : [];

  const items = [];
  for (const n of news) {
    const title = (n.title || '').trim();
    const summary = (n.firstSentence || n.topline || '').trim();
    const link = n.detailsweb || n.shareURL || '';
    if (!title || !link) continue;

    const fullText = `${title} ${summary}`;
    if (!POLITICS_FILTER_RE.test(fullText)) continue;

    const d = n.date ? new Date(n.date) : new Date();
    const validDate = Number.isNaN(d.getTime()) ? new Date() : d;

    items.push({
      id: `ts-${n.sophoraId || Buffer.from(link).toString('base64url').slice(0, 12)}`,
      date: formatGermanDate(validDate),
      isoDate: validDate.toISOString(),
      scope: detectScope(fullText, n.regionIds),
      institution: 'ARD Tagesschau (Inland)',
      category: detectCategory(fullText),
      status: 'Aktuell',
      title,
      summary: summary || 'Aktuelle Meldung aus der deutschen Bundes- und Landespolitik.',
      parties: detectParties(fullText),
      sources: [{ label: 'Tagesschau.de', url: link }],
      origin: 'tagesschau',
    });
  }
  return items.slice(0, 12);
}

async function fetchRssFeed({ name, url, institution, defaultScope = 'BUND', maxItems = 8 }) {
  const xml = await fetchWithTimeout(url);
  const parsed = parseRssItems(xml);

  return parsed.slice(0, maxItems).map((entry, idx) => {
    const fullText = `${entry.title} ${entry.description}`;
    const summary =
      entry.description && entry.description.length > 18
        ? entry.description.slice(0, 290) + (entry.description.length > 290 ? '…' : '')
        : `Offizielle Mitteilung von ${institution}.`;

    return {
      id: `rss-${name}-${idx}-${entry.date.toISOString().slice(0, 10)}`,
      date: formatGermanDate(entry.date),
      isoDate: entry.date.toISOString(),
      scope: defaultScope === 'BUND' ? detectScope(fullText) : defaultScope,
      institution,
      category: detectCategory(fullText),
      status: 'Mitteilung',
      title: entry.title,
      summary,
      parties: detectParties(fullText),
      sources: [{ label: institution, url: entry.link }],
      origin: name,
    };
  });
}

async function main() {
  const now = new Date();

  const tasks = [
    { key: 'tagesschau', label: 'Tagesschau API', run: () => fetchTagesschau() },
    {
      key: 'bundestag',
      label: 'Deutscher Bundestag',
      run: () =>
        fetchRssFeed({
          name: 'bundestag',
          url: 'https://www.bundestag.de/static/appdata/includes/rss/aktuellethemen.rss',
          institution: 'Deutscher Bundestag',
          maxItems: 8,
        }),
    },
    {
      key: 'bundesrat',
      label: 'Bundesrat',
      run: () =>
        fetchRssFeed({
          name: 'bundesrat',
          url: 'https://www.bundesrat.de/SiteGlobals/Functions/RSSFeed/RSSGenerator_top_plenumkompakt.xml?nn=4352850',
          institution: 'Bundesrat',
          maxItems: 6,
        }),
    },
    {
      key: 'bundesregierung',
      label: 'Bundesregierung',
      run: () =>
        fetchRssFeed({
          name: 'bundesregierung',
          url: 'https://www.bundesregierung.de/service/rss/breg-de/1151246/feed.xml',
          institution: 'Bundesregierung',
          maxItems: 6,
        }),
    },
  ];

  const settled = await Promise.allSettled(tasks.map((t) => t.run()));
  const sourcesStatus = [];
  const allItems = [];

  settled.forEach((res, i) => {
    const task = tasks[i];
    if (res.status === 'fulfilled') {
      console.log(`OK [${task.label}]: ${res.value.length} items`);
      sourcesStatus.push({ key: task.key, label: task.label, ok: true, count: res.value.length });
      allItems.push(...res.value);
    } else {
      console.warn(`WARN [${task.label}]: ${res.reason?.message || res.reason}`);
      sourcesStatus.push({
        key: task.key,
        label: task.label,
        ok: false,
        count: 0,
        error: String(res.reason?.message || res.reason),
      });
    }
  });

  // Deduplicate by normalized title or URL
  const seen = new Set();
  const deduped = [];
  for (const item of allItems) {
    const normTitle = item.title.toLowerCase().replace(/[^a-zäöüß0-9]/g, '').slice(0, 48);
    const urlKey = item.sources[0]?.url || '';
    if (seen.has(normTitle) || (urlKey && seen.has(urlKey))) continue;
    seen.add(normTitle);
    if (urlKey) seen.add(urlKey);
    deduped.push(item);
  }

  deduped.sort((a, b) => new Date(b.isoDate).getTime() - new Date(a.isoDate).getTime());

  if (deduped.length === 0) {
    try {
      await fs.access(OUT_PATH);
      console.warn('No items fetched; keeping existing data/live_feed.json intact.');
      process.exit(0);
    } catch {
      // No existing file yet
    }
  }

  const payload = {
    updatedAt: now.toISOString(),
    updatedAtLabel: formatUpdatedLabel(now),
    sourcesStatus,
    items: deduped.slice(0, 28),
  };

  await fs.mkdir(path.dirname(OUT_PATH), { recursive: true });
  await fs.writeFile(OUT_PATH, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(`\nSaved ${payload.items.length} live items to ${OUT_PATH} (${payload.updatedAtLabel})`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
