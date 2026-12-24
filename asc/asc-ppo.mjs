try { await import('file:///C:/GamesProjects/_lock/asc-vakt.mjs'); } catch { /* gemensam spärr för Apples timkvot, se APPSTORE-AUTOMATION.md */ }
// Produktsidetest (Product Page Optimization, p6) för Salon Tycoon: Hair & Spa. Kopia av fire-truck-games-ember-town/asc/asc-ppo.mjs.
//   samma skärmbilder men spegelstunden (iphone69-2) först, alla 15 språk
//   node asc/asc-ppo.mjs lage | skapa [--om] | inskick | starta | avsluta
// Bara ett test åt gången hos Apple. Testet granskas av Apple först: lägg det i ett reviewSubmission med «inskick», sedan «starta».
// Låt det gå minst 14 dagar. Kräver att en version är ute (READY_FOR_SALE).
import { kvotVanta, kvot429 } from './kvot.mjs';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const ISS = '08e19ca3-bbeb-4a09-8096-06f1e3eb6e4b', KID = '94H7H2CY53', APP = '6850642197';
const STORE = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'app', 'store');
const key = fs.readFileSync('C:/Users/palss/Downloads/AuthKey_94H7H2CY53.p8', 'utf8');
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
function jwt() {
  const n = Math.floor(Date.now() / 1000);
  const h = b64({ alg: 'ES256', kid: KID, typ: 'JWT' }), p = b64({ iss: ISS, iat: n - 60, exp: n + 1140, aud: 'appstoreconnect-v1' });
  return `${h}.${p}.${crypto.sign('sha256', Buffer.from(`${h}.${p}`), { key, dsaEncoding: 'ieee-p1363' }).toString('base64url')}`;
}
const API = 'https://api.appstoreconnect.apple.com';
async function call(method, p, body, varv = 0) {
  await kvotVanta();
  const r = await fetch(p.startsWith('http') ? p : API + p, { method, headers: { Authorization: `Bearer ${jwt()}`, 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
  const txt = await r.text(); let j = null; try { j = JSON.parse(txt); } catch { /* tomt */ }
  if (r.status === 429 && varv < 4) { kvot429('salontycoon/asc/asc-ppo.mjs'); return call(method, p, body, varv + 1); }
  if (!r.ok) { const e = new Error(`${method} ${p} → ${r.status}: ${txt.slice(0, 900)}`); e.status = r.status; throw e; }
  return j;
}
async function alla(p) { const out = []; let next = p; while (next) { const j = await call('GET', next); out.push(...(j.data || [])); next = j.links?.next || null; } return out; }
const rel = (type, id) => ({ data: { type, id } });

const TEST = { namn: 'Mirror first', variant: 'Mirror first', andel: 50, ordning: [2, 1, 3, 4, 5, 6] };
const SPRAK = { 'en-US': 'en', sv: 'sv', 'de-DE': 'de', 'fr-FR': 'fr', 'es-ES': 'es', it: 'it', 'pt-BR': 'pt', 'nl-NL': 'nl', da: 'da', no: 'nb', fi: 'fi', pl: 'pl', tr: 'tr', id: 'id', ms: 'ms' };
const BILDSET = [
  { typ: 'APP_IPHONE_67', prefix: 'iphone69-', mått: [1320, 2868] },
];
const testen = () => alla(`/v1/apps/${APP}/appStoreVersionExperimentsV2?limit=50`);
const varianter = (id) => alla(`/v2/appStoreVersionExperiments/${id}/appStoreVersionExperimentTreatments?limit=10`);
const lokaler = (tid) => alla(`/v1/appStoreVersionExperimentTreatments/${tid}/appStoreVersionExperimentTreatmentLocalizations?limit=50`);

async function laddaUpp(setId, fil) {
  const buf = fs.readFileSync(fil), fileName = path.basename(fil);
  const r = await call('POST', '/v1/appScreenshots', { data: { type: 'appScreenshots', attributes: { fileName, fileSize: buf.length }, relationships: { appScreenshotSet: rel('appScreenshotSets', setId) } } });
  for (const op of r.data.attributes.uploadOperations) {
    const h = {}; for (const x of op.requestHeaders) h[x.name] = x.value;
    const u = await fetch(op.url, { method: op.method, headers: h, body: buf.subarray(op.offset, op.offset + op.length) });
    if (!u.ok) throw new Error(`uppladdningen av ${fileName}: ${u.status}`);
  }
  await call('PATCH', `/v1/appScreenshots/${r.data.id}`, { data: { type: 'appScreenshots', id: r.data.id, attributes: { uploaded: true, sourceFileChecksum: crypto.createHash('md5').update(buf).digest('hex') } } });
  for (let i = 0; i < 30; i++) {
    await new Promise((res) => setTimeout(res, 3000));
    const st = (await call('GET', `/v1/appScreenshots/${r.data.id}`)).data.attributes.assetDeliveryState;
    if (st?.state === 'COMPLETE') return 'COMPLETE';
    if (st?.state === 'FAILED') return `FAILED ${JSON.stringify(st.errors)}`;
  }
  return 'väntar fortfarande';
}

const cmd = process.argv[2] || 'lage';
if (cmd === 'lage') {
  const t = await testen();
  if (!t.length) console.log('(inga produktsidetest)');
  for (const e of t) {
    console.log(`test ${e.id} «${e.attributes.name}» ${e.attributes.state} andel ${e.attributes.trafficProportion}% start ${e.attributes.startDate || '-'} slut ${e.attributes.endDate || '-'}`);
    for (const v of await varianter(e.id)) {
      const l = await lokaler(v.id);
      const rad = [];
      for (const x of l) {
        const sets = await alla(`/v1/appStoreVersionExperimentTreatmentLocalizations/${x.id}/appScreenshotSets`);
        const n = []; for (const s of sets) n.push(`${s.attributes.screenshotDisplayType}=${(await alla(`/v1/appScreenshotSets/${s.id}/appScreenshots`)).length}`);
        rad.push(`${x.attributes.locale}: ${n.join(' ') || 'inga bilder'}`);
      }
      console.log(`  variant ${v.id} «${v.attributes.name}» ${rad.join(' · ')}`);
    }
  }
}
if (cmd === 'skapa') {
  let e = (await testen()).find((x) => x.attributes.name === TEST.namn);
  if (!e) {
    e = (await call('POST', '/v2/appStoreVersionExperiments', { data: { type: 'appStoreVersionExperiments', attributes: { name: TEST.namn, trafficProportion: TEST.andel, platform: 'IOS' }, relationships: { app: rel('apps', APP) } } })).data;
    console.log(`✓ test skapat ${e.id}`);
  } else console.log(`- testet finns: ${e.id} ${e.attributes.state}`);
  let v = (await varianter(e.id)).find((x) => x.attributes.name === TEST.variant);
  if (!v) {
    v = (await call('POST', '/v1/appStoreVersionExperimentTreatments', { data: { type: 'appStoreVersionExperimentTreatments', attributes: { name: TEST.variant, }, relationships: { appStoreVersionExperimentV2: rel('appStoreVersionExperiments', e.id) } } })).data;
    console.log(`✓ variant skapad ${v.id}`);
  } else console.log(`- varianten finns: ${v.id}`);
  const har = await lokaler(v.id);
  if (TEST.ordning) for (const [locale, sprak] of Object.entries(SPRAK)) {
    const mapp = path.join(STORE, 'skarmbilder', sprak);
    if (!fs.existsSync(mapp)) { console.log(`✗ ${mapp} saknas – kör node tools/storebilder.cjs ${sprak}`); continue; }
    let l = har.find((x) => x.attributes.locale === locale);
    if (!l) l = (await call('POST', '/v1/appStoreVersionExperimentTreatmentLocalizations', { data: { type: 'appStoreVersionExperimentTreatmentLocalizations', attributes: { locale }, relationships: { appStoreVersionExperimentTreatment: rel('appStoreVersionExperimentTreatments', v.id) } } })).data;
    const sets = await alla(`/v1/appStoreVersionExperimentTreatmentLocalizations/${l.id}/appScreenshotSets`);
    for (const B of BILDSET) {
      const filer = TEST.ordning.map((n) => `${B.prefix}${n}.png`).filter((f) => fs.existsSync(path.join(mapp, f)));
      if (!filer.length) { console.log(`✗ ${locale} ${B.typ}: inga bilder`); continue; }
      for (const f of filer) { const b = fs.readFileSync(path.join(mapp, f)); if (b.readUInt32BE(16) !== B.mått[0] || b.readUInt32BE(20) !== B.mått[1]) throw new Error(`${f} har fel mått`); }
      let set = sets.find((s) => s.attributes.screenshotDisplayType === B.typ);
      if (!set) set = (await call('POST', '/v1/appScreenshotSets', { data: { type: 'appScreenshotSets', attributes: { screenshotDisplayType: B.typ }, relationships: { appStoreVersionExperimentTreatmentLocalization: rel('appStoreVersionExperimentTreatmentLocalizations', l.id) } } })).data;
      const gamla = await alla(`/v1/appScreenshotSets/${set.id}/appScreenshots`);
      // Apple kopierar originalets bilder till varianten: samma filer ordnas bara om, i stället för att laddas upp igen
      const md5 = filer.map((f) => crypto.createHash('md5').update(fs.readFileSync(path.join(mapp, f))).digest('hex')), ord = md5.map((m) => gamla.find((g) => g.attributes.sourceFileChecksum === m));
      if (gamla.length === filer.length && ord.every(Boolean)) {
        await call('PATCH', `/v1/appScreenshotSets/${set.id}/relationships/appScreenshots`, { data: ord.map((g) => ({ type: 'appScreenshots', id: g.id })) });
        const nu = (await alla(`/v1/appScreenshotSets/${set.id}/appScreenshots`)).map((g) => g.attributes.fileName);
        console.log(`${nu.join() === filer.join() ? '✓' : '✗'} ${locale}: ordning ${nu.map((n) => n.replace(/\D*69-|\.png/g, '')).join(' ')}`); continue;
      }
      if (gamla.length && !process.argv.includes('--om')) { console.log(`- ${locale} ${B.typ}: ${gamla.length} bilder finns`); continue; }
      for (const g of gamla) await call('DELETE', `/v1/appScreenshots/${g.id}`);
      for (const f of filer) console.log(`  ${locale} ${B.typ} ${f}: ${await laddaUpp(set.id, path.join(mapp, f))}`);
      console.log(`✓ ${locale} ${B.typ}: ${filer.length} bilder`);
    }
  }
  console.log(`läge: ${(await call('GET', `/v2/appStoreVersionExperiments/${e.id}`)).data.attributes.state} (nästa: inskick)`);
}
if (cmd === 'inskick') {
  const e = (await testen()).find((x) => x.attributes.name === TEST.namn);
  if (!e) throw new Error('inget test – kör skapa');
  const s = (await call('POST', '/v1/reviewSubmissions', { data: { type: 'reviewSubmissions', attributes: { platform: 'IOS' }, relationships: { app: rel('apps', APP) } } })).data;
  await call('POST', '/v1/reviewSubmissionItems', { data: { type: 'reviewSubmissionItems', relationships: { reviewSubmission: rel('reviewSubmissions', s.id), appStoreVersionExperimentV2: rel('appStoreVersionExperiments', e.id) } } });
  const r = await call('PATCH', `/v1/reviewSubmissions/${s.id}`, { data: { type: 'reviewSubmissions', id: s.id, attributes: { submitted: true } } });
  console.log(`✓ inskickat ${s.id}: ${r.data.attributes.state}`);
}
if (cmd === 'starta' || cmd === 'avsluta') {
  const e = (await testen()).find((x) => x.attributes.name === TEST.namn);
  if (!e) throw new Error('inget test – kör skapa');
  const r = await call('PATCH', `/v2/appStoreVersionExperiments/${e.id}`, { data: { type: 'appStoreVersionExperiments', id: e.id, attributes: { started: cmd === 'starta' } } });
  console.log(`✓ ${cmd}: ${r.data.attributes.state}`);
}
