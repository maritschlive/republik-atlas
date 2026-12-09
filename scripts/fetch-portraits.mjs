import fs from 'node:fs/promises';
import path from 'node:path';

const OUT_DIR = '/home/maritsch/Projects/politik_karte/assets/portraits';

const PEOPLE = [
  { slug: 'friedrich-merz', title: 'Friedrich Merz' },
  { slug: 'cem-oezdemir', title: 'Cem Özdemir' },
  { slug: 'markus-soeder', title: 'Markus Söder' },
  { slug: 'kai-wegner', title: 'Kai Wegner' },
  { slug: 'dietmar-woidke', title: 'Dietmar Woidke' },
  { slug: 'andreas-bovenschulte', title: 'Andreas Bovenschulte' },
  { slug: 'peter-tschentscher', title: 'Peter Tschentscher' },
  { slug: 'boris-rhein', title: 'Boris Rhein' },
  { slug: 'manuela-schwesig', title: 'Manuela Schwesig' },
  { slug: 'olaf-lies', title: 'Olaf Lies' },
  { slug: 'hendrik-wuest', title: 'Hendrik Wüst' },
  { slug: 'gordon-schnieder', title: 'Gordon Schnieder' },
  { slug: 'anke-rehlinger', title: 'Anke Rehlinger' },
  { slug: 'michael-kretschmer', title: 'Michael Kretschmer' },
  { slug: 'ulrich-siegmund', title: 'Ulrich Siegmund' },
  { slug: 'daniel-guenther', title: 'Daniel Günther' },
  { slug: 'mario-voigt', title: 'Mario Voigt' },
  // Wichtige Parteispitzen (für Bund & Partei-Dossiers)
  { slug: 'lars-klingbeil', title: 'Lars Klingbeil' },
  { slug: 'franziska-brantner', title: 'Franziska Brantner' },
  { slug: 'felix-banaszak', title: 'Felix Banaszak' },
  { slug: 'alice-weidel', title: 'Alice Weidel' },
  { slug: 'tino-chrupalla', title: 'Tino Chrupalla' },
  { slug: 'ines-schwerdtner', title: 'Ines Schwerdtner' },
  { slug: 'fabio-de-masi', title: 'Fabio De Masi' },
  { slug: 'wolfgang-kubicki', title: 'Wolfgang Kubicki' },
];

const UA = 'RepublikAtlas/1.0 (local educational German politics map)';

async function fetchJson(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });

  const titles = PEOPLE.map((p) => p.title).join('|');
  const apiUrl =
    'https://de.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=pageimages&piprop=thumbnail|name&pithumbsize=320&titles=' +
    encodeURIComponent(titles);

  const data = await fetchJson(apiUrl);
  const pages = Object.values(data.query?.pages || {});

  const byTitle = new Map();
  for (const page of pages) {
    byTitle.set(page.title, page);
  }

  const results = [];
  for (const person of PEOPLE) {
    const page = byTitle.get(person.title);
    const thumb = page?.thumbnail?.source;
    if (!thumb) {
      console.log(`MISSING: ${person.title}`);
      results.push({ ...person, ok: false });
      continue;
    }

    // Small polite delay to avoid Wikimedia rate limits
    await new Promise((r) => setTimeout(r, 250));
    const imgRes = await fetch(thumb, { headers: { 'User-Agent': UA } });
    if (!imgRes.ok) {
      console.log(`FAILED (${imgRes.status}): ${person.title} -> ${thumb}`);
      results.push({ ...person, ok: false, thumb });
      continue;
    }

    const buf = Buffer.from(await imgRes.arrayBuffer());
    const ct = imgRes.headers.get('content-type') || '';
    const ext = ct.includes('png') ? 'png' : ct.includes('webp') ? 'webp' : 'jpg';
    const fileName = `${person.slug}.${ext}`;
    await fs.writeFile(path.join(OUT_DIR, fileName), buf);
    console.log(`OK: ${person.title} -> ${fileName} (${buf.length} bytes)`);
    results.push({
      slug: person.slug,
      title: person.title,
      ok: true,
      file: `assets/portraits/${fileName}`,
      wikiImage: page.pageimage || null,
    });
  }

  await fs.writeFile(path.join(OUT_DIR, 'manifest.json'), JSON.stringify(results, null, 2));
  const okCount = results.filter((r) => r.ok).length;
  console.log(`\nDone: ${okCount}/${PEOPLE.length} portraits downloaded.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
