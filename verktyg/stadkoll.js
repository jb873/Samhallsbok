// stadkoll.js – städsteget sist i varje order (Joachim 2026-12-09, CLAUDE.md Arbetsregler): visar vad som lever kvar.
//
//   node verktyg/stadkoll.js
//
// Skriver ut
//   - headless Chrome med en tillfällig profil (--user-data-dir i Temp), och om verktyget som startade den lever;
//   - node- och powershell-processer vars kommandorad nämner repot eller Code-sessionernas scratchpad (Temp\claude);
//   - antalet atomer i Windows globala atomtabell (16 384 platser). En dödad Chrome lämnar en atom kvar; när tabellen
//     är full går urklippet inte att skriva och Print Screen slutar fungera (felsökt 2026-12-09, verktyg/chrome-stad.js).
// Ändrar ingenting. Svarar med kod 1 om en Chrome lever utan sitt verktyg eller om tabellen är över 8 000.
'use strict';
const { execFileSync } = require('child_process');
const os = require('os'), path = require('path');

const ps = kod => execFileSync('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', kod], { encoding: 'utf8', windowsHide: true, timeout: 60000 });
const lever = pid => { try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; } };
let processer = JSON.parse(ps("@(Get-CimInstance Win32_Process -Filter \"Name='chrome.exe' or Name='node.exe' or Name='powershell.exe'\" | Select-Object ProcessId, ParentProcessId, Name, CreationDate, CommandLine) | ConvertTo-Json -Compress") || '[]');
if (!Array.isArray(processer)) processer = [processer];
const tmp = os.tmpdir().toLowerCase().replace(/\//g, '\\'), rot = path.resolve(__dirname, '..').toLowerCase();
let rott = 0;

const chrome = processer.filter(p => p.Name === 'chrome.exe' && p.CommandLine && !/--type=/.test(p.CommandLine)
  && (/--user-data-dir="?([^"\s]+)/.exec(p.CommandLine) || [])[1]?.toLowerCase().replace(/\//g, '\\').startsWith(tmp));
console.log(`Headless Chrome med tillfällig profil: ${chrome.length}`);
for (const p of chrome) {
  const prof = path.basename(/--user-data-dir="?([^"\s]+)/.exec(p.CommandLine)[1]), utan = !lever(p.ParentProcessId);
  if (utan) rott++;
  console.log(`  ${p.ProcessId}  ${prof}  ${utan ? 'UTAN SITT VERKTYG (kvarlämnad)' : 'verktyget lever (pid ' + p.ParentProcessId + ')'}`);
}

const mina = processer.filter(p => p.Name !== 'chrome.exe' && p.ProcessId !== process.pid && p.CommandLine
  && (p.CommandLine.toLowerCase().includes(rot) || /temp[\\/]claude[\\/]/i.test(p.CommandLine)) && !/stadkoll\.js/.test(p.CommandLine)
  && !/CLAUDE_CODE_SHELL/.test(p.CommandLine));
console.log(`node/powershell från repot eller scratchpad: ${mina.length}`);
for (const p of mina) console.log(`  ${p.ProcessId}  ${p.Name}  ${p.CommandLine.replace(/\s+/g, ' ').slice(0, 160)}`);

const atomer = Number(ps(`Add-Type -TypeDefinition 'using System; using System.Text; using System.Runtime.InteropServices; public static class StadAtom { [DllImport("kernel32.dll", CharSet=CharSet.Unicode)] static extern uint GlobalGetAtomName(ushort a, StringBuilder s, int n); public static int Rakna() { int c = 0; var sb = new StringBuilder(260); for (int a = 0xC000; a <= 0xFFFF; a++) { sb.Length = 0; if (GlobalGetAtomName((ushort)a, sb, 260) > 0) c++; } return c; } }'; [StadAtom]::Rakna()`).trim());
if (atomer > 8000) rott++;
console.log(`Globala atomer: ${atomer} av 16384${atomer > 8000 ? ' – FÖR MÅNGA: något dödar Chrome i stället för att stänga den' : ''}`);
process.exit(rott ? 1 : 0);
