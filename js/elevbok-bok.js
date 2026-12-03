/* elevbok-bok.js – PILOT (Joachim 2026-12-03, bara samhällsboken): elevboken i läsbokens bokformat.
 *
 * En omformning av presentationen, inte en ny elevbok. Plattformens elevbok (plattform/, oförändrad) ritar frågorna
 * ur data/fragor.json som förut, med sin sparning, historik och flik-synk. Den här filen flyttar sedan varje
 * frågeblock (.elevbok-fraga-block) – samma element, med textrutan och dess sparning – till en egen sida i en bok
 * som ser ut som läsboken: en enkelsida per fråga, frågan överst och skrivytan som fyller resten av sidan och rullar
 * inom sidan (svaret delas aldrig på flera sidor).
 *   - Sida 1: elevbokens inledning (ur sidan, ordagrant) och delarna A–D och Resonera som innehållsförteckning.
 *   - Innehåll · frågor (som läsbokens Innehåll, öppnas på begäran): frågorna per del, med nummer och början av
 *     frågan; klick hoppar dit, aktuell fråga markerad.
 *   - ‹ › (och ← → utanför skrivytan) bläddrar fråga för fråga. Stäng (och Esc utanför skrivytan) stänger boken:
 *     då syns sidan som förut, med Spara mitt arbete, Ladda från fil och egna frågor under varje del.
 * Läsbokens klasser (bokskal/bok.css) används för utseendet; motorn (bokskal/bok.js) laddas inte här och ändras inte.
 * Sidans mått räknas som läsbokens enkelsida (bok.js: geometri). Frågorna är i samma ordning i dokumentet som förut,
 * så grindens kontroller av elevboken läser dem som tidigare. */
(function () {
  'use strict';

  // Läsbokens mått (bokskal/bok.js): sidans bredd/höjd, textstorlek per sidhöjd, marginalen för reglagen
  var KVOT = 0.8, TEXT_PER_HOJD = 0.0322, TEXT_BREDD_EXP = 0.45, MARGINAL = 88, PAD = 8, MOBIL = '(max-width: 599px)';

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

  var sidor = [], delar = [], nr = 0, ui = {};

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
        del.sidor.push(s); sidor.push(s);
      });
      delar.push(del);
      // Under delen på sidan: en knapp som öppnar boken vid delens första fråga (egna frågor står kvar här)
      rubrik.after(h('p', { klass: 'eb-oppna-rad' },
        h('button', { type: 'button', klass: 'eb-oppna', onclick: function () { oppna(sidor.indexOf(del.sidor[0]) + 1); } },
          'Frågorna i boken', h('span', { 'aria-hidden': 'true', text: ' →' }))));
    });
    if (!sidor.length) return false;

    // Sida 1: inledningen ordagrant (kopia ur sidan) och delarna som innehåll
    var inl = document.querySelector('.elevbok-inledning');
    var forsta = h('article', { klass: 'sida eb-sida', 'data-nr': 1 },
      sidhuvud(h('span', { text: 'Elevboken' }), '1'),
      h('div', { klass: 'sidinnehall' },
        h('div', { klass: 'titelblock' }, overrad && h('p', { klass: 'overrad', text: overrad }),
          h('h1', { klass: 'boktitel', text: 'Elevboken' })),
        inl && h('div', { klass: 'eb-inledning' }, [].slice.call(inl.childNodes).map(function (n) { return n.cloneNode(true); })),
        h('h2', { klass: 'innehall-rubrik', text: 'Innehåll' }),
        h('ol', { klass: 'toc' }, delar.map(function (d) {
          var s = sidor.indexOf(d.sidor[0]) + 2;
          return h('li', null, h('button', { type: 'button', klass: 'toc-knapp toc-a', onclick: function () { ga(s); } },
            h('span', { klass: 'toc-nr', text: d.bokstav }), h('span', { klass: 'toc-titel', text: d.titel }),
            h('span', { klass: 'toc-prickar', 'aria-hidden': 'true' }), h('span', { klass: 'toc-sida', text: String(s) })));
        }))));

    // En sida per fråga: sidhuvudet med delen och sidnumret, sedan frågeblocket (flyttat, inte kopierat)
    var sidEl = [forsta].concat(sidor.map(function (s, i) {
      var namn = h('span', null, s.del.bokstav && h('span', { klass: 'nr', text: s.del.bokstav + ' · ' }), s.del.titel);
      var a = h('article', { klass: 'sida eb-sida eb-fragesida', 'data-nr': i + 2 }, sidhuvud(namn, String(i + 2)),
        h('div', { klass: 'sidinnehall' }, s.block));
      s.el = a;
      return a;
    }));

    // Läsbokens reglage: Stäng och Innehåll i vänstermarginalen, ‹ › bredvid sidan; i mobilen listerna
    function stangKnapp(klass) {
      return h('button', { type: 'button', klass: klass + ' bok-stang', title: 'Stäng elevboken (Esc)', onclick: stang },
        h('span', { klass: 'las-x', 'aria-hidden': 'true', text: '✕' }), 'Stäng');
    }
    function innehallKnapp(klass) {
      return h('button', { type: 'button', klass: klass + ' bok-innehall', 'aria-haspopup': 'dialog', onclick: oppnaMeny },
        h('span', { klass: 'las-x', 'aria-hidden': 'true', text: '☰' }), 'Innehåll');
    }
    ui.scen = h('div', { klass: 'scen eb-scen', tabindex: '-1' }, sidEl);
    ui.sidor = sidEl;
    ui.bak = h('button', { type: 'button', klass: 'sidpil sidpil-bak', 'aria-label': 'Föregående fråga', text: '‹', onclick: function () { ga(nr - 1); } });
    ui.fram = h('button', { type: 'button', klass: 'sidpil sidpil-fram', 'aria-label': 'Nästa fråga', text: '›', onclick: function () { ga(nr + 1); } });
    ui.sidtext = h('div', { klass: 'las-sidtext' });
    ui.mobilText = h('span', { klass: 'eb-mobiltext' });
    ui.mobilBak = h('button', { type: 'button', klass: 'knapp', 'aria-label': 'Föregående fråga', text: '‹', onclick: function () { ga(nr - 1); } });
    ui.mobilFram = h('button', { type: 'button', klass: 'knapp', 'aria-label': 'Nästa fråga', text: '›', onclick: function () { ga(nr + 1); } });
    ui.toc = h('ol', { klass: 'toc eb-toc' });
    ui.meny = h('div', { klass: 'meny', hidden: true, onclick: function (e) { if (e.target === ui.meny) stangMeny(); } },
      h('div', { klass: 'meny-panel', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Innehåll · frågor' },
        h('div', { klass: 'meny-huvud' }, h('h2', { text: 'Innehåll · frågor' }),
          h('button', { type: 'button', klass: 'stang', text: 'Stäng', onclick: function () { stangMeny(); } })),
        ui.toc));
    ui.app = h('div', { klass: 'bokapp eb-bok ar-enkel', hidden: true, role: 'region', 'aria-label': 'Elevboken' },
      h('div', { klass: 'topplist' }, stangKnapp('knapp'), h('span', { klass: 'eb-topptitel', text: 'Elevboken' }), innehallKnapp('knapp')),
      h('div', { klass: 'scen-ram' }, ui.scen, ui.bak, ui.fram,
        h('div', { klass: 'las-kolumn las-vanster las-reglage' },
          h('div', { klass: 'las-topp' }, stangKnapp('las-knapp'), innehallKnapp('las-knapp')),
          h('div', { klass: 'las-botten' }, ui.sidtext))),
      h('div', { klass: 'bottenlist' }, ui.mobilBak, ui.mobilText, ui.mobilFram),
      ui.meny);
    document.body.append(ui.app);

    addEventListener('resize', storlek);
    document.addEventListener('keydown', tangent);
    return true;
  }

  // Läsbokens enkelsida (bok.js: geometri, utan uppslag): hela höjden, bredden 0,8 av höjden men minst 640 px
  function storlek() {
    var mobil = matchMedia(MOBIL).matches;
    ui.app.classList.toggle('smal', mobil);
    var r = ui.scen.getBoundingClientRect(), pad = mobil ? 0 : PAD, marg = mobil ? 0 : MARGINAL;
    var B = r.width - 2 * pad - 2 * marg, H = r.height - 2 * pad, sb, sh;
    if (mobil) { sb = B; sh = H; } else { sh = H; sb = Math.min(B, Math.max(sh * KVOT, 640)); }
    var format = Math.pow(Math.min(sb / sh, 0.9) / 0.9, TEXT_BREDD_EXP);
    var fs = mobil ? 16.5 : Math.max(15, Math.min(26, TEXT_PER_HOJD * sh * format));
    ui.scen.style.setProperty('--sb', sb.toFixed(1) + 'px');
    ui.scen.style.setProperty('--sh', sh.toFixed(1) + 'px');
    ui.scen.style.setProperty('--fs', fs.toFixed(2) + 'px');
  }

  function ga(n) {
    n = Math.max(1, Math.min(ui.sidor.length, n));
    nr = n;
    ui.sidor.forEach(function (s, i) { s.hidden = i !== n - 1; });
    var text = n === 1 ? 'Inledning' : 'Fråga ' + (n - 1) + ' av ' + sidor.length;
    ui.sidtext.textContent = text;
    ui.mobilText.textContent = text;
    ui.bak.disabled = ui.mobilBak.disabled = n === 1;
    ui.fram.disabled = ui.mobilFram.disabled = n === ui.sidor.length;
  }

  function oppna(n) {
    ui.app.hidden = false;
    document.documentElement.classList.add('eb-oppen');
    storlek();
    ga(n || nr || 1);
    ui.scen.focus({ preventScroll: true });
  }
  function stang() {
    stangMeny(false);
    ui.app.hidden = true;
    document.documentElement.classList.remove('eb-oppen');
  }

  // Innehåll · frågor: delarna och frågorna, aktuell fråga markerad
  function oppnaMeny() {
    ui.toc.replaceChildren.apply(ui.toc, delar.map(function (d) {
      var forsta = sidor.indexOf(d.sidor[0]) + 2;
      return h('li', null,
        h('button', { type: 'button', klass: 'toc-knapp toc-a', onclick: function () { stangMeny(false); ga(forsta); } },
          h('span', { klass: 'toc-nr', text: d.bokstav }), h('span', { klass: 'toc-titel', text: d.titel })),
        h('ol', { klass: 'eb-toc-fragor' }, d.sidor.map(function (s) {
          var n = sidor.indexOf(s) + 2;
          return h('li', null, h('button', { type: 'button', klass: 'toc-knapp eb-toc-fraga', 'aria-current': n === nr ? 'page' : false,
            onclick: function () { stangMeny(false); ga(n); } },
            h('span', { klass: 'toc-nr', text: s.nr }), h('span', { klass: 'toc-titel', text: s.etikett }),
            h('span', { klass: 'toc-sida', text: String(n) })));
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
    if (e.key === 'ArrowLeft') { e.preventDefault(); ga(nr - 1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); ga(nr + 1); }
    else if (e.key === 'Escape') { e.preventDefault(); stang(); }
  }

  function start() {
    vantaPaFragor(function () {
      if (!bygg()) return;
      // #fråge-id (t.ex. från självskattningen): boken öppnas vid frågan; annars vid sida 1
      var mal = location.hash && document.getElementById(location.hash.slice(1));
      var vid = mal && sidor.filter(function (s) { return s.block === mal; })[0];
      oppna(vid ? sidor.indexOf(vid) + 2 : 1);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
