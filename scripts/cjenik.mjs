// Publishes the price list file required by the Pravilnik o načinu objave
// cjenika proizvoda (NN 132/2026). Run `npm run cjenik` whenever a price on
// /usluge/izrada-web-stranica/cijene/ changes — by 11:00 on the day of the change.
//
// - Rows come from the Croatian pricing data the page renders, so the file
//   can't drift from what's shown.
// - Columns for services (čl. 3. st. 3., in that order): naziv usluge,
//   maloprodajna cijena + posebni oblik prodaje, bazna cijena. Retail prices
//   include PDV, since the file is for consumers.
// - UTF-8, columns split by ";" (čl. 6. st. 6.–7.).
// - File name (čl. 6. st. 4.): OIB_ZA_SVA_PRODAJNA_MJESTA_USLUGE_<broj
//   pohrane>_<GGGGMMDD_SSMM>.csv
// - A replaced file stays published for 15 days (čl. 3. st. 6.), then is removed.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OIB = '20392441672';
const OUT_DIR = path.join(root, 'public', 'cjenik');
const MANIFEST = path.join(root, 'src', 'data', 'cjenik.json');
const ARCHIVE_DAYS = 15;

const pricing = JSON.parse(
  fs.readFileSync(path.join(root, 'src/i18n/locales/hr/services.json'), 'utf8'),
).detail.webdev.pricing;

// "1.200 €" → 1200
const amount = (text) => parseFloat(text.replace(/[^\d,]/g, '').replace(',', '.'));
const withVat = (text) => Math.round(amount(text) * (1 + pricing.vat.rate / 100) * 100) / 100;
const money = (n) => n.toFixed(2).replace('.', ',');

const PERIOD = { godina: 'godišnje', mjesec: 'mjesečno', sat: 'po satu' };

const items = [
  ...pricing.packages,
  ...(pricing.webshop ? [pricing.webshop] : []),
  ...(pricing.extras?.items ?? []),
].map((item) => {
  const name = item.name.replace(/\n/g, ' ');
  return {
    name: item.period ? `${name} (${PERIOD[item.period] ?? item.period})` : name,
    price: withVat(item.price),
    base: withVat(item.anchor ?? item.price),
  };
});

const header = ['Naziv usluge', 'Maloprodajna cijena (EUR)', 'Posebni oblik prodaje', 'Bazna cijena (EUR)'];
const rows = items.map((i) => [i.name, money(i.price), 'NE', money(i.base)]);
// LF line endings: git normalises the committed file to LF anyway
const csv = `${[header, ...rows].map((r) => r.join(';')).join('\n')}\n`;

const manifest = fs.existsSync(MANIFEST)
  ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8'))
  : { storageNo: 0, current: null, archive: [] };

const currentPath = manifest.current && path.join(OUT_DIR, manifest.current);
if (currentPath && fs.existsSync(currentPath) && fs.readFileSync(currentPath, 'utf8') === csv) {
  console.log(`Cjenik nije promijenjen: /cjenik/${manifest.current}`);
  process.exit(0);
}

// GGGGMMDD_SSMM in Croatian time
const now = new Date();
const parts = Object.fromEntries(
  new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Zagreb', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(now).map((p) => [p.type, p.value]),
);
const stamp = `${parts.year}${parts.month}${parts.day}_${parts.hour}${parts.minute}`;

const storageNo = manifest.storageNo + 1;
const file = `${OIB}_ZA_SVA_PRODAJNA_MJESTA_USLUGE_${storageNo}_${stamp}.csv`;
fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(path.join(OUT_DIR, file), csv, 'utf8');

// Archive the file it replaces; drop archived files past the 15 days
const archive = manifest.current
  ? [...manifest.archive, { file: manifest.current, replacedAt: now.toISOString() }]
  : manifest.archive;
const keep = archive.filter(({ file: old, replacedAt }) => {
  const expired = now - new Date(replacedAt) > (ARCHIVE_DAYS + 1) * 24 * 60 * 60 * 1000;
  if (expired) fs.rmSync(path.join(OUT_DIR, old), { force: true });
  return !expired;
});

fs.mkdirSync(path.dirname(MANIFEST), { recursive: true });
fs.writeFileSync(
  MANIFEST,
  `${JSON.stringify({ storageNo, current: file, publishedAt: now.toISOString(), archive: keep }, null, 2)}\n`,
);
console.log(`Objavljen cjenik: /cjenik/${file}`);
