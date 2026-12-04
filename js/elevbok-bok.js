/* elevbok-bok.js – PILOT (Joachim 2026-12-03, v2 2026-12-04; bara samhällsboken): elevboken i läsbokens bokformat.
 *
 * En omformning av presentationen, inte en ny elevbok. Plattformens elevbok (plattform/, oförändrad) ritar frågorna
 * ur data/fragor.json som förut, med sin sparning, historik och flik-synk. Den här filen flyttar sedan varje
 * frågeblock (.elevbok-fraga-block) – samma element, med textrutan och dess sparning – till ett eget blad i en bok
 * som ser ut som läsboken: en fråga per blad, frågan överst och skrivytan som fyller resten av bladet och rullar
 * inom bladet (svaret flödar aldrig till nästa blad).
 *   - Uppslag (v2): två blad som läsbokens uppslag, med motorns mått (bokskal/bok.js: geometri). Först
 *     inledningsuppslaget (Joachim 2026-12-04): till vänster titeln och inledningen (ur sidan, ordagrant), till höger
 *     delarna som innehåll; sedan fråga 1–2, 3–4 … löpande genom delarna; vid ett udda antal är den sista högersidan
 *     tom, som i läsboken. Delen står i sidhuvudet på varje frågeblad.
 *     Ryms inget uppslag (motorns gränser, t.ex. i fliken) står en fråga per sida; mobilen: en fråga per skärm.
 *   - Innehåll · frågor (som läsbokens Innehåll, öppnas på begäran): frågorna per del, med nummer och början av
 *     frågan; klick hoppar dit, de frågor som syns är markerade.
 *   - ‹ › (och ← → utanför skrivytan) bläddrar uppslag för uppslag. Stäng (och Esc utanför skrivytan) stänger boken:
 *     då syns sidan som förut, med Spara mitt arbete, Ladda från fil och egna frågor under varje del.
 *   - ✦ AI-hjälp vid frågan (v2): motorns AI-återkoppling (Bok.kopieraTillAI, samma funktion som den öppna uppgiftens
 *     knapp). Tills prompten är bestämd kopieras bara frågan och elevens svar, ingen instruktionstext (Joachim 2026-12-04).
 * Läsbokens klasser (bokskal/bok.css) används för utseendet; motorn (bokskal/bok.js) laddas för AI-återkopplingen men
 * bygger ingen bok här. Frågorna är i samma ordning i dokumentet som förut, så grindens kontroller av elevboken läser
 * dem som tidigare. */
(function () {
  'use strict';

  // Läsbokens mått (bokskal/bok.js): sidans format, textstorlek per sidhöjd, uppslagets gränser, marginalen för reglagen
  var KVOT = 0.8, KVOT_MIN = 0.72, KVOT_MAX = 0.92, TEXT_PER_HOJD = 0.0322, TEXT_BREDD_EXP = 0.45;
  var UPPSLAG_MIN_B = 760, UPPSLAG_MIN_H = 480, UPPSLAG_MIN_KVOT = 1.2, MARGINAL = 88, PAD = 8, MOBIL = '(max-width: 599px)';

  function h(tagg, attr) {
    var e = document.createElement(tagg);
    Object.keys(attr || {}).forEach(function (k) {
      if (k === 'text') e.textContent = attr[k];
      else if (k === 'klass') e.className = attr[k];
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), attr[k]);
      else if (attr[k] !== false && attr[k] != null) e.setAttribute(k, attr[k] === true ? '' : attr[k]);
    });
    for (var i = 2; i < arguments.length; i++) {
      [].concat(arguments[i]).forEach(function (b) { if (b) e.append(b); });
    }
    return e;
  }

  // sidor: frågorna; blad: bokens blad (0 = inledningen, 1 = innehållet, FORE - 1 + k = fråga k); nr: bladet eleven är vid
  var FORE = 2, sidor = [], delar = [], blad = [], nr = 0, uppslag = false, ui = {};

  // Plattformen ritar frågorna efter fetch: vänta tills varje del har sina frågor (eller ett fel)
  function vantaPaFragor(klar) {
    var forsok = 0;
    (function titta() {
      var c = [].slice.call(document.querySelectorAll('.underdel .elevbok-fragor'));
      var redo = c.length && c.every(function (x) {
        return !x.querySelector('.laddar-fragor') && x.querySelector('.elevbok-fraga-block, .laddar-fel');
      });
      if (redo) { klar(); return; }
      if (++forsok < 300) setTimeout(titta, 50);
    })();
  }

  function sidhuvud(namn, folio) {
    return h('header', { klass: 'sidhuvud' }, h('span', { klass: 'sh-namn' }, namn), h('span', { klass: 'sh-folio', text: folio }));
  }

  // ✦ AI-hjälp: frågan och elevens svar till motorns AI-återkoppling; kvittot i knappen en stund (och för skärmläsaren)
  var PLATS = '{{svar}}';
  function aiKnapp(s) {
    var knapp = h('button', { type: 'button', klass: 'eb-ai', title: 'Kopiera frågan och ditt svar till AI-återkoppling' },
      h('span', { 'aria-hidden': 'true', text: '✦ ' }), 'AI-hjälp');
    var etikett = knapp.innerHTML, vanta = null;
    knapp.addEventListener('click', function () {
      var svar = s.block.querySelector('textarea');
      var v = svar ? svar.value : '';
      var prompt = v.trim() ? s.fraga + '\n\n' + PLATS : s.fraga;
      Promise.resolve(window.Bok && Bok.kopieraTillAI ? Bok.kopieraTillAI(prompt, PLATS, v) : false).then(function (ok) {
        knapp.textContent = ok ? 'Kopierat ✓' : 'Gick inte';
        knapp.classList.toggle('fel', !ok);
        ui.meddela.textContent = ok ? 'Frågan och ditt svar är kopierade.' : 'Det gick inte att kopiera.';
        clearTimeout(vanta);
        vanta = setTimeout(function () { knapp.innerHTML = etikett; knapp.classList.remove('fel'); }, 2500);
      });
    });
    return knapp;
  }

  function bygg() {
    var hero = document.querySelector('.hero-banner'), avsnitt = hero && hero.querySelector('.avsnitt-label');
    var titel = hero && hero.querySelector('.subtitel');
    var overrad = [avsnitt && avsnitt.textContent.trim(), titel && titel.textContent.replace(/[—]/g, '').trim()]
      .filter(Boolean).join(' · ');

    // Delarna och frågorna, i sidans ordning
    [].slice.call(document.querySelectorAll('section.underdel')).forEach(function (sek) {
      var rubrik = sek.querySelector('h2'), bokstav = rubrik.querySelector('.underdel-bokstav');
      var del = { bokstav: bokstav ? bokstav.textContent.trim() : '',
        titel: bokstav ? rubrik.textContent.replace(bokstav.textContent, '').trim() : rubrik.textContent.trim(), sidor: [] };
      var block = [].slice.call(sek.querySelectorAll('.elevbok-fragor > .elevbok-fraga-block'));
      if (!block.length) return;
      block.forEach(function (b) {
        var t = b.querySelector('.elevbok-fraga-titel').textContent, m = /^(\d+)\.\s*/.exec(t);
        var s = { del: del, block: b, nr: m ? m[1] : '', etikett: m ? t.slice(m[0].length) : t };
        s.fraga = s.etikett.trim();
        del.sidor.push(s); sidor.push(s);
      });
      delar.push(del);
      // Under delen på sidan: en knapp som öppnar boken vid delens första fråga (egna frågor står kvar här)
      rubrik.after(h('p', { klass: 'eb-oppna-rad' },
        h('button', { type: 'button', klass: 'eb-oppna', onclick: function () { oppna(sidor.indexOf(del.sidor[0]) + FORE); } },
          'Frågorna i boken', h('span', { 'aria-hidden': 'true', text: ' →' }))));
    });
    if (!sidor.length) return false;

    // Inledningsuppslaget (Joachim 2026-12-04): bladet 1 (vänster) titeln och inledningen ordagrant (kopia ur sidan),
    // bladet 2 (höger) delarna som innehåll, med sidnummer
    var inl = document.querySelector('.elevbok-inledning');
    var forsta = h('article', { klass: 'sida eb-sida eb-forsta', 'data-nr': 1 },
      sidhuvud(h('span', { text: 'Elevboken' }), '1'),
      h('div', { klass: 'sidinnehall' },
        h('div', { klass: 'titelblock' }, overrad && h('p', { klass: 'overrad', text: overrad }),
          h('h1', { klass: 'boktitel', text: 'Elevboken' })),
        inl && h('div', { klass: 'eb-inledning' }, [].slice.call(inl.childNodes).map(function (n) { return n.cloneNode(true); }))));
    var innehall = h('article', { klass: 'sida eb-sida eb-innehall', 'data-nr': 2 },
      sidhuvud(h('span', { text: 'Elevboken' }), '2'),
      h('div', { klass: 'sidinnehall' },
        h('h2', { klass: 'innehall-rubrik', text: 'Innehåll' }),
        h('ol', { klass: 'toc' }, delar.map(function (d) {
          var s = sidor.indexOf(d.sidor[0]) + FORE;
          return h('li', null, h('button', { type: 'button', klass: 'toc-knapp toc-a', onclick: function () { ga(s); } },
            h('span', { klass: 'toc-nr', text: d.bokstav }), h('span', { klass: 'toc-titel', text: d.titel }),
            h('span', { klass: 'toc-prickar', 'aria-hidden': 'true' }), h('span', { klass: 'toc-sida', text: String(s + 1) })));
        }))));

    // Ett blad per fråga: sidhuvudet med delen och sidnumret, ✦ AI-hjälp i linje med frågan, sedan frågeblocket
    // (flyttat, inte kopierat)
    blad = [forsta, innehall].concat(sidor.map(function (s, i) {
      var namn = h('span', null, s.del.bokstav && h('span', { klass: 'nr', text: s.del.bokstav + ' · ' }), s.del.titel);
      s.block.insertBefore(aiKnapp(s), s.block.querySelector('.elevbok-fraga-titel'));
      var a = h('article', { klass: 'sida eb-sida eb-fragesida', 'data-nr': i + FORE + 1 }, sidhuvud(namn, String(i + FORE + 1)),
        h('div', { klass: 'sidinnehall' }, s.block));
      s.el = a;
      return a;
    }));

    // Läsbokens reglage: Stäng och Innehåll i vänstermarginalen, ‹ › bredvid boken; i mobilen listerna
    function stangKnapp(klass) {
      return h('button', { type: 'button', klass: klass + ' bok-stang', title: 'Stäng elevboken (Esc)', onclick: stang },
        h('span', { klass: 'las-x', 'aria-hidden': 'true', text: '✕' }), 'Stäng');
    }
    function innehallKnapp(klass) {
      return h('button', { type: 'button', klass: klass + ' bok-innehall', 'aria-haspopup': 'dialog', onclick: oppnaMeny },
        h('span', { klass: 'las-x', 'aria-hidden': 'true', text: '☰' }), 'Innehåll');
    }
    // Uppslaget: alla blad i ordning (de som inte syns är dolda), med den tomma högersidan sist
    ui.tom = h('div', { klass: 'sida hogersida tom-sida', 'aria-hidden': 'true', hidden: true });
    ui.uppslag = h('div', { klass: 'uppslag' }, blad, ui.tom);
    ui.scen = h('div', { klass: 'scen eb-scen', tabindex: '-1' }, ui.uppslag);
    ui.bak = h('button', { type: 'button', klass: 'sidpil sidpil-bak', 'aria-label': 'Föregående', text: '‹', onclick: function () { bladdra(-1); } });
    ui.fram = h('button', { type: 'button', klass: 'sidpil sidpil-fram', 'aria-label': 'Nästa', text: '›', onclick: function () { bladdra(1); } });
    ui.sidtext = h('div', { klass: 'las-sidtext' });
    ui.mobilText = h('span', { klass: 'eb-mobiltext' });
    ui.mobilBak = h('button', { type: 'button', klass: 'knapp', 'aria-label': 'Föregående', text: '‹', onclick: function () { bladdra(-1); } });
    ui.mobilFram = h('button', { type: 'button', klass: 'knapp', 'aria-label': 'Nästa', text: '›', onclick: function () { bladdra(1); } });
    ui.meddela = h('div', { klass: 'sr-only', 'aria-live': 'polite' });
    ui.toc = h('ol', { klass: 'toc eb-toc' });
    ui.meny = h('div', { klass: 'meny', hidden: true, onclick: function (e) { if (e.target === ui.meny) stangMeny(); } },
      h('div', { klass: 'meny-panel', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Innehåll · frågor' },
        h('div', { klass: 'meny-huvud' }, h('h2', { text: 'Innehåll · frågor' }),
          h('button', { type: 'button', klass: 'stang', text: 'Stäng', onclick: function () { stangMeny(); } })),
        ui.toc));
    ui.app = h('div', { klass: 'bokapp eb-bok', hidden: true, role: 'region', 'aria-label': 'Elevboken' },
      h('div', { klass: 'topplist' }, stangKnapp('knapp'), h('span', { klass: 'eb-topptitel', text: 'Elevboken' }), innehallKnapp('knapp')),
      h('div', { klass: 'scen-ram' }, ui.scen, ui.bak, ui.fram,
        h('div', { klass: 'las-kolumn las-vanster las-reglage' },
          h('div', { klass: 'las-topp' }, stangKnapp('las-knapp'), innehallKnapp('las-knapp')),
          h('div', { klass: 'las-botten' }, ui.sidtext))),
      h('div', { klass: 'bottenlist' }, ui.mobilBak, ui.mobilText, ui.mobilFram),
      ui.meny, ui.meddela);
    document.body.append(ui.app);

    addEventListener('resize', function () { if (!ui.app.hidden) { storlek(); visa(); } });
    document.addEventListener('keydown', tangent);
    return true;
  }

  // Läsbokens geometri (bok.js: geometri): ett uppslag när det ryms, annars en sida; mobilen hela skärmen
  function storlek() {
    var mobil = matchMedia(MOBIL).matches;
    ui.app.classList.toggle('smal', mobil);
    var r = ui.scen.getBoundingClientRect(), pad = mobil ? 0 : PAD, marg = mobil ? 0 : MARGINAL;
    var B = r.width - 2 * pad - 2 * marg, H = r.height - 2 * pad, sb, sh;
    uppslag = !mobil && B >= UPPSLAG_MIN_B && H >= UPPSLAG_MIN_H && B / H >= UPPSLAG_MIN_KVOT;
    if (uppslag) { sh = Math.min(H, B / 2 / KVOT_MIN); sb = Math.min(B / 2, sh * KVOT_MAX); }
    else if (mobil) { sb = B; sh = H; }
    else { sh = H; sb = Math.min(B, Math.max(sh * KVOT, 640)); }
    var format = Math.pow(Math.min(sb / sh, 0.9) / 0.9, TEXT_BREDD_EXP);
    var fs = mobil ? 16.5 : Math.max(15, Math.min(26, TEXT_PER_HOJD * sh * format));
    ui.scen.style.setProperty('--sb', sb.toFixed(1) + 'px');
    ui.scen.style.setProperty('--sh', sh.toFixed(1) + 'px');
    ui.scen.style.setProperty('--fs', fs.toFixed(2) + 'px');
  }

  // Bladen som syns vid bladet n: på ett uppslag inledningen och innehållet, sedan frågorna 1–2, 3–4 …; annars bara n
  function synliga(n) {
    if (!uppslag) return [n];
    var v = n - n % 2;
    return v + 1 < blad.length ? [v, v + 1] : [v];
  }

  function visa() {
    var vis = synliga(nr), smal = ui.app.classList.contains('smal');
    ui.uppslag.className = 'uppslag ' + (uppslag ? 'ar-uppslag' : 'ar-enkel') + (smal ? ' smal' : '');
    blad.forEach(function (b, i) {
      var k = vis.indexOf(i);
      b.hidden = k < 0;
      b.classList.toggle('vanstersida', uppslag && k === 0);
      b.classList.toggle('hogersida', uppslag && k === 1);
    });
    ui.tom.hidden = !(uppslag && vis.length === 1);
    var fragor = vis.filter(function (i) { return i >= FORE; }).map(function (i) { return i - FORE + 1; });
    var text = !fragor.length ? 'Inledning' : 'Fråga ' + fragor.join('–') + ' av ' + sidor.length;
    ui.sidtext.textContent = text;
    ui.mobilText.textContent = text;
    ui.bak.disabled = ui.mobilBak.disabled = vis[0] === 0;
    ui.fram.disabled = ui.mobilFram.disabled = vis[vis.length - 1] === blad.length - 1;
  }

  function ga(n) {
    nr = Math.max(0, Math.min(blad.length - 1, n));
    visa();
    synliga(nr).forEach(function (i) { var inne = blad[i].querySelector('.sidinnehall'); if (inne) inne.scrollTop = 0; });
  }
  // ‹ ›: uppslag för uppslag (en sida i taget utan uppslag)
  function bladdra(steg) {
    var vis = synliga(nr);
    ga(steg > 0 ? vis[vis.length - 1] + 1 : vis[0] - 1);
  }

  function oppna(n) {
    ui.app.hidden = false;
    document.documentElement.classList.add('eb-oppen');
    storlek();
    ga(n == null ? nr : n);
    ui.scen.focus({ preventScroll: true });
  }
  function stang() {
    stangMeny(false);
    ui.app.hidden = true;
    document.documentElement.classList.remove('eb-oppen');
  }

  // Innehåll · frågor: delarna och frågorna, de frågor som syns markerade
  function oppnaMeny() {
    var vis = synliga(nr);
    ui.toc.replaceChildren.apply(ui.toc, delar.map(function (d) {
      var forsta = sidor.indexOf(d.sidor[0]) + FORE;
      return h('li', null,
        h('button', { type: 'button', klass: 'toc-knapp toc-a', onclick: function () { stangMeny(false); ga(forsta); } },
          h('span', { klass: 'toc-nr', text: d.bokstav }), h('span', { klass: 'toc-titel', text: d.titel })),
        h('ol', { klass: 'eb-toc-fragor' }, d.sidor.map(function (s) {
          var n = sidor.indexOf(s) + FORE;
          return h('li', null, h('button', { type: 'button', klass: 'toc-knapp eb-toc-fraga', 'aria-current': vis.indexOf(n) >= 0 ? 'page' : false,
            onclick: function () { stangMeny(false); ga(n); } },
            h('span', { klass: 'toc-nr', text: s.nr }), h('span', { klass: 'toc-titel', text: s.etikett }),
            h('span', { klass: 'toc-sida', text: String(n + 1) })));
        })));
    }));
    ui.meny.hidden = false;
    (ui.toc.querySelector('[aria-current]') || ui.toc.querySelector('button')).focus();
  }
  function stangMeny(fokus) {
    if (ui.meny.hidden) return;
    ui.meny.hidden = true;
    if (fokus !== false) ui.scen.focus({ preventScroll: true });
  }

  // ← → bläddrar och Esc stänger, men inte medan eleven skriver (då flyttar pilarna markören i svaret)
  function tangent(e) {
    if (ui.app.hidden) return;
    if (!ui.meny.hidden) { if (e.key === 'Escape') { e.preventDefault(); stangMeny(); } return; }
    var skriver = /^(TEXTAREA|INPUT|SELECT)$/.test((e.target && e.target.tagName) || '');
    if (skriver) { if (e.key === 'Escape') e.target.blur(); return; }
    if (e.key === 'ArrowLeft') { e.preventDefault(); bladdra(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); bladdra(1); }
    else if (e.key === 'Escape') { e.preventDefault(); stang(); }
  }

  function start() {
    vantaPaFragor(function () {
      if (!bygg()) return;
      // #fråge-id (t.ex. från självskattningen): boken öppnas vid frågan; annars vid inledningen
      var mal = location.hash && document.getElementById(location.hash.slice(1));
      var vid = mal && sidor.filter(function (s) { return s.block === mal; })[0];
      oppna(vid ? sidor.indexOf(vid) + FORE : 0);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
