// bild-svg-koll.js – mäter texten i Samhällsbokens SVG-bilder (Joachim 2026-12-05): ingen text utanför bilden eller
// över en annan, och (i boken) ingen text under 14 px på skärmen i 1366×633, 1366×768 och mobilen 390×664.
//
//   node verktyg/bild-svg-koll.js <adress till avsnittssidan> <bild.svg> …
//   t.ex. node verktyg/bild-svg-koll.js http://127.0.0.1:8517/beslutsfattande/sveriges-styrelseskick/index.html
//         bilder/makten-utgar-fran-folket.svg bilder/riksdagen-2026.svg bilder/statsministeromrostning-2026.svg
//
// Kräver en webbserver för repot (bilderna läses med fetch). Steg 1: varje SVG för sig i Chrome – textens ruta
// (getBBox, med typsnitten inladdade) inom viewBox och inga två texter som överlappar. Steg 2: boken i de tre
// fönstren – bildens bredd på skärmen (blocktypen bild: högst spalten och 45 % av sidhöjden) gånger den minsta
// textstorleken i SVG:n (font-size, i enheter) ska vara minst 14 px. Skriver ut GRÖNT/RÖTT per bild och fönster.
'use strict';
const { spawn } = require('child_process'); const http = require('http'), os = require('os'), path = require('path'), fs = require('fs');
const [sida, ...bilder] = process.argv.slice(2);
if (!sida || !bilder.length) { console.error('användning: node verktyg/bild-svg-koll.js <avsnittssidan> <bild.svg> …'); process.exit(2); }
const FONSTER = [[1366, 633], [1366, 768], [390, 664]], MINST = 14;

const port = 9600 + Math.floor(Math.random() * 90), prof = fs.mkdtempSync(path.join(os.tmpdir(), 'svgkoll-'));
const ch = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--disable-gpu', '--no-first-run',
  '--disable-component-update', `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, 'about:blank']);
const vanta = ms => new Promise(r => setTimeout(r, ms));
const hamta = u => new Promise((ok, nej) => http.get(u, r => { let d = ''; r.on('data', x => d += x); r.on('end', () => ok(JSON.parse(d))); }).on('error', nej));
const stad = kod => { try { ch.kill(); } catch {} setTimeout(() => { try { fs.rmSync(prof, { recursive: true, force: true }); } catch {} process.exit(kod); }, 800); };

(async () => {
  let l; for (let i = 0; i < 50; i++) { try { l = await hamta(`http://127.0.0.1:${port}/json`); break; } catch { await vanta(200); } }
  const ws = new WebSocket(l.find(x => x.type === 'page').webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const v = new Map(); const jsfel = [];
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && v.has(m.id)) { v.get(m.id)(m); v.delete(m.id); }
    if (m.method === 'Runtime.exceptionThrown') jsfel.push(m.params.exceptionDetails.exception ? m.params.exceptionDetails.exception.description : m.params.exceptionDetails.text); };
  const cmd = (method, params = {}) => new Promise(r => { const i = ++id; v.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async x => { const r = (await cmd('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true })).result; if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails)); return r.result.value; };
  await cmd('Runtime.enable');
  let rott = 0;
  const bas = sida.replace(/[^/]*$/, '');

  // Steg 1: varje SVG för sig (inbäddad i en sida, så att getBBox mäter med de inbäddade typsnitten)
  await cmd('Emulation.setDeviceMetricsOverride', { width: 900, height: 900, deviceScaleFactor: 1, mobile: false });
  const minst = {};
  for (const b of bilder) {
    await cmd('Page.navigate', { url: bas + b }); await vanta(800);
    const r = await ev(`(async () => {
      await document.fonts.ready;
      const svg = document.documentElement, vb = svg.viewBox.baseVal, t = [...document.querySelectorAll('text')];
      const rutor = t.map(e => { const r = e.getBBox(); return { text: e.textContent, x: r.x, y: r.y, b: r.width, h: r.height,
        fs: parseFloat(getComputedStyle(e).fontSize), familj: getComputedStyle(e).fontFamily }; });
      const utanfor = rutor.filter(r => r.x < -0.5 || r.y < -0.5 || r.x + r.b > vb.width + 0.5 || r.y + r.h > vb.height + 0.5).map(r => r.text);
      // två texter överlappar om deras rutor skär varandra (lite marginal: glyfernas rutor har luft över och under)
      const over = [];
      for (let i = 0; i < rutor.length; i++) for (let j = i + 1; j < rutor.length; j++) {
        const a = rutor[i], c = rutor[j], ix = Math.min(a.x + a.b, c.x + c.b) - Math.max(a.x, c.x), iy = Math.min(a.y + a.h, c.y + c.h) - Math.max(a.y, c.y);
        if (ix > 0.5 && iy > 3) over.push(a.text + ' / ' + c.text);
      }
      const laddade = [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family.replace(/["']/g, '') + ' ' + f.weight);
      return { vb: [vb.width, vb.height], antal: rutor.length, minst: Math.min(...rutor.map(r => r.fs)), utanfor, over, laddade };
    })()`);
    minst[b] = { fs: r.minst, vb: r.vb };
    const ok = !r.utanfor.length && !r.over.length && r.laddade.length >= 2;
    if (!ok) rott++;
    console.log(`${ok ? 'GRÖNT' : 'RÖTT '}  ${b}: ${r.antal} texter, viewBox ${r.vb.join('×')}, minsta texten ${r.minst} enheter, typsnitt ${r.laddade.join(', ') || 'inga inladdade'}` +
      (r.utanfor.length ? ` | utanför bilden: ${r.utanfor.join(' · ')}` : '') + (r.over.length ? ` | över en annan: ${r.over.join(' · ')}` : ''));
  }

  // Steg 2: boken i de tre fönstren – bildens bredd på skärmen, räknad som motorn (bok.css: .b-bild img)
  for (const [B, H] of FONSTER) {
    await cmd('Emulation.setDeviceMetricsOverride', { width: B, height: H, deviceScaleFactor: 1, mobile: B < 600 });
    await cmd('Page.navigate', { url: sida + '#a' }); await vanta(2500);
    for (const b of bilder) {
      const r = await ev(`(async () => {
        const v = ms => new Promise(r => setTimeout(r, ms));
        // öppna texterna A–D på Standard (avsnittssidans knappar) och bläddra tills bilden syns
        const finns = () => [...document.querySelectorAll('.scen .b-bild img')].find(i => i.getAttribute('src') === ${JSON.stringify(b)} && i.offsetParent);
        const nk = document.querySelector('.niva-valjare .niva-knapp[data-niva="standard"]'); if (nk) { nk.click(); await v(300); }
        for (const t of ['a', 'b', 'c', 'd']) {
          const st = [...document.querySelectorAll('.bok-stang')].find(e => e.offsetParent); if (Bok.oppen && st) { st.click(); await v(600); }
          const tk = document.querySelector('.underdel-knapp[data-underdel="' + t + '"]'); if (!tk) continue;
          tk.click(); await v(1500);
          const n = document.querySelectorAll('.lr-sida').length;
          for (let s = 1; s <= n && !finns(); s++) { Bok.gaTill(s); await v(80); }
          if (finns()) break;
        }
        const img = [...document.querySelectorAll('.scen .b-bild img')].find(i => i.getAttribute('src') === ${JSON.stringify(b)} && i.offsetParent);
        if (!img) return null;
        await img.decode().catch(() => {});
        const r = img.getBoundingClientRect();
        return { bredd: r.width, hojd: r.height, sh: parseFloat(getComputedStyle(document.querySelector('.scen')).getPropertyValue('--sh')) };
      })()`);
      if (!r) { rott++; console.log(`RÖTT   ${B}×${H} ${b}: bilden syns inte i boken`); continue; }
      const px = minst[b].fs * r.bredd / minst[b].vb[0], ok = px >= MINST - 0.05 && r.hojd <= r.sh * 0.45 + 0.5;
      if (!ok) rott++;
      console.log(`${ok ? 'GRÖNT' : 'RÖTT '}  ${B}×${H} ${b}: ${Math.round(r.bredd)}×${Math.round(r.hojd)} px (${(100 * r.hojd / r.sh).toFixed(0)} % av sidhöjden), minsta texten ${px.toFixed(1)} px`);
    }
  }
  if (jsfel.length) { rott++; jsfel.forEach(x => console.log('JS-fel: ' + x)); }
  console.log(rott ? `RÖTT: ${rott}` : 'GRÖNT: texten i bilderna');
  ws.close(); stad(rott ? 1 : 0);
})().catch(e => { console.error(e); stad(1); });
