/* Deutsch Wortschatz – app logic. Data: window.WORDS, window.ADJ_CHOICES, window.FORMS (loaded lazily) */
(function () {
'use strict';
const W = window.WORDS || [];
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fold = s => s.toLowerCase().replace(/ß/g, 'ss').replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u');
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
};
let FAV = new Set(store.get('dw-fav', []));
const saveFav = () => store.set('dw-fav', [...FAV]);

/* ---------- grammar tables ---------- */
const CASES = ['Nominativ', 'Akkusativ', 'Dativ', 'Genitiv'];
const CQ = ['Wer? Was?', 'Wen? Was?', 'Wem?', 'Wessen?'];
const CK = ['n', 'a', 'd', 'g'];
const CCLS = ['c-n', 'c-a', 'c-d', 'c-g'];
const ART = {
  der:    { label: 'der',    m: ['der', 'den', 'dem', 'des'], f: ['die', 'die', 'der', 'der'], n: ['das', 'das', 'dem', 'des'], pl: ['die', 'die', 'den', 'der'], adj: 'weak', adjPl: 'weak' },
  ein:    { label: 'ein',    m: ['ein', 'einen', 'einem', 'eines'], f: ['eine', 'eine', 'einer', 'einer'], n: ['ein', 'ein', 'einem', 'eines'], pl: ['', '', '', ''], adj: 'mixed', adjPl: 'strong' },
  kein:   { label: 'kein',   m: ['kein', 'keinen', 'keinem', 'keines'], f: ['keine', 'keine', 'keiner', 'keiner'], n: ['kein', 'kein', 'keinem', 'keines'], pl: ['keine', 'keine', 'keinen', 'keiner'], adj: 'mixed', adjPl: 'weak' },
  mein:   { label: 'mein',   m: ['mein', 'meinen', 'meinem', 'meines'], f: ['meine', 'meine', 'meiner', 'meiner'], n: ['mein', 'mein', 'meinem', 'meines'], pl: ['meine', 'meine', 'meinen', 'meiner'], adj: 'mixed', adjPl: 'weak' },
  dieser: { label: 'dieser', m: ['dieser', 'diesen', 'diesem', 'dieses'], f: ['diese', 'diese', 'dieser', 'dieser'], n: ['dieses', 'dieses', 'diesem', 'dieses'], pl: ['diese', 'diese', 'diesen', 'dieser'], adj: 'weak', adjPl: 'weak' },
  none:   { label: 'no article', m: ['', '', '', ''], f: ['', '', '', ''], n: ['', '', '', ''], pl: ['', '', '', ''], adj: 'strong', adjPl: 'strong' }
};
const ENDS = {
  weak:   { m: ['e', 'en', 'en', 'en'], f: ['e', 'e', 'en', 'en'], n: ['e', 'e', 'en', 'en'], pl: ['en', 'en', 'en', 'en'] },
  mixed:  { m: ['er', 'en', 'en', 'en'], f: ['e', 'e', 'en', 'en'], n: ['es', 'es', 'en', 'en'], pl: ['en', 'en', 'en', 'en'] },
  strong: { m: ['er', 'en', 'em', 'en'], f: ['e', 'e', 'er', 'er'], n: ['es', 'es', 'em', 'en'], pl: ['e', 'e', 'en', 'er'] }
};
const GART = { m: 'der', f: 'die', n: 'das', pl: 'die' };
const GNAME = { m: 'masculine', f: 'feminine', n: 'neuter', pl: 'plural only' };
const CONTR = { 'von dem': 'vom', 'zu dem': 'zum', 'zu der': 'zur', 'bei dem': 'beim', 'in dem': 'im', 'in das': 'ins', 'an dem': 'am', 'an das': 'ans' };

const PRON = ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie/Sie'];
const REFL = ['mich', 'dich', 'sich', 'uns', 'euch', 'sich'];
const AUX = { haben: ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'], sein: ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'] };

const PREPS = {
  durch: ['Akk', 'Wir gehen durch den Park.'], 'für': ['Akk', 'Das ist für dich.'], gegen: ['Akk', 'Ich bin gegen den Plan.'],
  ohne: ['Akk', 'Ich gehe ohne meinen Bruder.'], um: ['Akk', 'Wir sitzen um den Tisch.'], bis: ['Akk', 'Bis nächsten Montag!'],
  entlang: ['Akk', 'Wir gehen die Straße entlang.'],
  aus: ['Dat', 'Ich komme aus der Türkei.'], bei: ['Dat', 'Ich wohne bei meinen Eltern.'], mit: ['Dat', 'Ich fahre mit dem Bus.'],
  nach: ['Dat', 'Nach dem Essen gehen wir.'], seit: ['Dat', 'Ich lerne seit einem Jahr Deutsch.'], von: ['Dat', 'Das ist ein Geschenk von meiner Mutter.'],
  zu: ['Dat', 'Ich gehe zum (= zu dem) Arzt.'], 'gegenüber': ['Dat', 'Die Bank ist gegenüber dem Bahnhof.'], 'außer': ['Dat', 'Alle außer mir sind da.'],
  ab: ['Dat', 'Ab dem ersten Mai ist das Büro offen.'],
  an: ['Wechsel', 'Ich hänge das Bild an die Wand. (wohin? Akk) · Das Bild hängt an der Wand. (wo? Dat)'],
  auf: ['Wechsel', 'Ich lege das Buch auf den Tisch. (wohin? Akk) · Das Buch liegt auf dem Tisch. (wo? Dat)'],
  hinter: ['Wechsel', 'Die Katze läuft hinter das Haus. (wohin?) · Die Katze sitzt hinter dem Haus. (wo?)'],
  in: ['Wechsel', 'Ich gehe in die Schule. (wohin? Akk) · Ich bin in der Schule. (wo? Dat)'],
  neben: ['Wechsel', 'Stell den Stuhl neben das Bett. (wohin?) · Der Stuhl steht neben dem Bett. (wo?)'],
  'über': ['Wechsel', 'Ich hänge die Lampe über den Tisch. (wohin?) · Die Lampe hängt über dem Tisch. (wo?)'],
  unter: ['Wechsel', 'Der Hund läuft unter den Tisch. (wohin?) · Der Hund liegt unter dem Tisch. (wo?)'],
  vor: ['Wechsel', 'Ich stelle das Auto vor das Haus. (wohin?) · Das Auto steht vor dem Haus. (wo?)'],
  zwischen: ['Wechsel', 'Ich setze mich zwischen die Kinder. (wohin?) · Ich sitze zwischen den Kindern. (wo?)'],
  wegen: ['Gen', 'Wegen des Regens bleiben wir zu Hause. (spoken often: wegen dem Regen)'], trotz: ['Gen', 'Trotz des Wetters gehen wir spazieren.'],
  'während': ['Gen', 'Während des Films schläft er.'], statt: ['Gen', 'Statt eines Autos kaufe ich ein Fahrrad.'], anstatt: ['Gen', 'Anstatt des Busses nehme ich das Taxi.'],
  innerhalb: ['Gen', 'innerhalb einer Woche'], 'außerhalb': ['Gen', 'außerhalb der Stadt'], aufgrund: ['Gen', 'aufgrund der Situation'],
  laut: ['Dat/Gen', 'Laut dem Wetterbericht regnet es morgen.'], dank: ['Dat/Gen', 'Dank deiner Hilfe hat es geklappt.']
};
const CASE_LONG = { Akk: 'always + Akkusativ', Dat: 'always + Dativ', Gen: '+ Genitiv (in speech often + Dativ)', Wechsel: 'two-way: Akkusativ for “wohin?” (movement), Dativ for “wo?” (position)', 'Dat/Gen': '+ Dativ or Genitiv' };

const DAT_VERBS = {
  helfen: 'Ich helfe dem Mann. / Kannst du mir helfen?', danken: 'Ich danke dir.', gefallen: 'Das Buch gefällt mir.',
  'gehören': 'Das Auto gehört meinem Vater.', antworten: 'Er antwortet der Lehrerin nicht.', folgen: 'Folgen Sie mir!',
  glauben: 'Ich glaube dir. (but: Ich glaube das. → Akk for things)', gratulieren: 'Wir gratulieren dem Kind zum Geburtstag.',
  passen: 'Die Hose passt mir nicht.', schmecken: 'Die Suppe schmeckt mir.', vertrauen: 'Ich vertraue meiner Freundin.',
  'zuhören': 'Hör mir bitte zu!', begegnen: 'Ich bin gestern einem alten Freund begegnet.', fehlen: 'Du fehlst mir.',
  verzeihen: 'Verzeih mir bitte!', widersprechen: 'Er widerspricht seinem Chef.', zustimmen: 'Ich stimme dir zu.',
  'ähneln': 'Sie ähnelt ihrer Mutter.', dienen: 'Das dient dem Zweck.', drohen: 'Er droht dem Nachbarn.', schaden: 'Rauchen schadet der Gesundheit.',
  'nützen': 'Das nützt mir nichts.', gelingen: 'Der Kuchen ist mir gelungen.', passieren: 'Was ist dir passiert?', raten: 'Ich rate dir, früh zu gehen.',
  'wehtun': 'Mir tut der Kopf weh.', zuschauen: 'Ich schaue den Kindern zu.', zusehen: 'Sie sieht mir beim Kochen zu.',
  leidtun: 'Es tut mir leid.', gehen: 'Wie geht es dir? – Mir geht es gut.', 'gefallen_': '', 'stehen': 'Das Kleid steht dir gut. (= suits you)',
  'gratulieren_': '', 'erlauben': 'Ich erlaube dir das. (Dat + Akk)', 'befehlen': 'Er befiehlt dem Soldaten …', 'zuhören_': ''
};
const DAT_AKK = {
  geben: 'Ich gebe dem Kind einen Apfel.', schenken: 'Ich schenke meiner Mutter Blumen.', zeigen: 'Zeig mir das Foto!',
  sagen: 'Sag mir die Wahrheit!', 'erklären': 'Der Lehrer erklärt den Schülern die Regel.', bringen: 'Bring mir bitte ein Glas Wasser.',
  schicken: 'Ich schicke dir eine Nachricht.', leihen: 'Kannst du mir dein Fahrrad leihen?', empfehlen: 'Ich empfehle dir dieses Buch.',
  'erzählen': 'Erzähl mir eine Geschichte!', schreiben: 'Ich schreibe meinem Freund einen Brief.', kaufen: 'Ich kaufe meiner Tochter ein Eis.',
  'wünschen': 'Ich wünsche dir einen schönen Tag.', anbieten: 'Darf ich Ihnen einen Kaffee anbieten?', mitbringen: 'Ich bringe dir etwas mit.',
  verkaufen: 'Er verkauft mir sein Auto.', beibringen: 'Sie bringt mir Deutsch bei.', versprechen: 'Ich verspreche dir das.',
  bieten: 'Er bietet mir einen Job.', reichen: 'Reichst du mir das Salz?', schulden: 'Du schuldest mir 10 Euro.', 'öffnen': 'Ich öffne dir die Tür.',
  holen: 'Ich hole dir einen Stuhl.', kochen: 'Ich koche dir eine Suppe.', 'senden': 'Ich sende Ihnen die Unterlagen.', 'vorstellen': 'Ich stelle dir meine Frau vor.',
  'beweisen': 'Ich beweise dir das.', 'mitteilen': 'Bitte teilen Sie mir das Ergebnis mit.', 'überlassen': 'Ich überlasse dir die Entscheidung.',
  'stehlen': 'Jemand hat mir das Handy gestohlen.', 'wegnehmen': 'Er nimmt dem Kind das Spielzeug weg.', 'nehmen': 'Das nimmt mir die Angst. (mostly + Akk only)'
};
const SAMPLE = { m: ['Mann', 'Mann', 'Mann', 'Mannes'], f: ['Frau', 'Frau', 'Frau', 'Frau'], n: ['Kind', 'Kind', 'Kind', 'Kindes'], pl: ['Kinder', 'Kinder', 'Kindern', 'Kinder'] };
const PRONOUN_TABLE = [['ich', 'mich', 'mir', 'mein'], ['du', 'dich', 'dir', 'dein'], ['er', 'ihn', 'ihm', 'sein'], ['sie', 'sie', 'ihr', 'ihr'], ['es', 'es', 'ihm', 'sein'],
  ['wir', 'uns', 'uns', 'unser'], ['ihr', 'euch', 'euch', 'euer'], ['sie', 'sie', 'ihnen', 'ihr'], ['Sie', 'Sie', 'Ihnen', 'Ihr']];
const PRON_WORDS = new Set(['ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'mich', 'mir', 'dich', 'dir', 'ihn', 'ihm', 'uns', 'euch', 'ihnen']);
const POSLABEL = { noun: 'noun', verb: 'verb', adjective: 'adjective', adverb: 'adverb', preposition: 'preposition', pronoun: 'pronoun', conjunction: 'conjunction',
  article: 'article', determiner: 'determiner', interjection: 'interjection', numeral: 'number', particle: 'particle', contraction: 'contraction',
  reflexive: 'verb (reflexive)', auxiliary: 'auxiliary verb', postposition: 'postposition', symbol: 'symbol', phrase: 'phrase', character: 'letter' };
const SMALL = new Set(['preposition', 'pronoun', 'conjunction', 'article', 'determiner', 'particle', 'numeral', 'contraction', 'interjection', 'postposition']);

/* ---------- prepare entries ---------- */
W.forEach((e, i) => {
  e.i = i;
  e.k = fold(e.w);
  e.K = e.W ? fold(e.W) : e.k;
  e.en = e.m.map(x => x[1].toLowerCase());
  e.p0 = (e.p[0] === 'reflexive' || e.p[0] === 'auxiliary') ? 'verb' : e.p[0];
  e.isNoun = e.p0 === 'noun' && !!e.n;
  e.gs = e.isNoun ? e.n.map(b => b.g) : [];
});
const BYW = new Map(W.map(e => [e.w, e]));

/* ---------- headword helpers ---------- */
function artSpan(g) { return `<span class="g-${g}">${GART[g]}</span>`; }
function nounHead(e) {
  const gs = e.gs.filter(g => g in GART);
  if (!gs.length) return esc(e.W || e.w);
  return gs.map(artSpan).join('/') + ' ' + esc(e.W || e.w);
}
function pluralOf(e) {
  if (!e.n) return '';
  const b = e.n[0];
  if (b.adj) return 'die ' + b.adj + 'en';
  if (b.g === 'pl') return '(plural)';
  if (b.f && b.f.np) return 'die ' + b.f.np.join(' / ');
  if (b.f) return 'no plural';
  return '';
}
function headHTML(e) {
  if (e.isNoun) return nounHead(e);
  let w = e.w;
  if (e.v && e.v.refl === 1) w = 'sich ' + w;
  return esc(w);
}
function firstGloss(e) { return e.m.length ? e.m[0][1] : ''; }

/* ---------- noun phrase builder ---------- */
function nounForm(block, e, ci, num) {
  const gk = num === 'p' ? 'pl' : block.g;
  if (block.adj) return null; // handled by caller
  if (block.f) {
    const v = block.f[CK[ci] + num];
    return v ? v : null;
  }
  // no form data: singular only, simple rule
  if (num === 'p') return null;
  let w = e.W || e.w;
  if (ci === 3 && (gk === 'm' || gk === 'n') && !/[sßxz]$/.test(w)) w += 's';
  return [w];
}
function markEnding(form, base) {
  if (!base || form === base) return esc(form);
  let i = 0;
  while (i < form.length && i < base.length && form[i] === base[i]) i++;
  if (i < base.length || i >= form.length) return esc(form); // stem change (Haus→Häuser) – no mark
  return esc(form.slice(0, i)) + '<span class="e">' + esc(form.slice(i)) + '</span>';
}
/* returns {html, plain, art} or null if the form does not exist */
function np(block, e, A, adjStem, ci, num, opts = {}) {
  const gk = num === 'p' ? 'pl' : block.g;
  if (block.g === 'pl' && num === 's') return null;
  const T = ART[A];
  const art = T[gk][ci];
  const type = num === 'p' ? T.adjPl : T.adj;
  const end = ENDS[type][gk][ci];
  let nounHTML, nounPlain;
  if (block.adj) {
    const ne = end;
    nounPlain = block.adj + ne;
    nounHTML = esc(block.adj) + '<span class="e">' + ne + '</span>';
  } else {
    const forms = nounForm(block, e, ci, num);
    if (!forms) return null;
    const baseArr = block.f ? block.f[CK[0] + num] : null;
    const base = baseArr ? baseArr[0] : null;
    nounPlain = forms[0];
    nounHTML = markEnding(forms[0], base) + (forms[1] && !opts.short ? ` <span class="alt">/ ${esc(forms[1])}</span>` : '');
  }
  const parts = [], plain = [];
  if (art) { parts.push(`<span class="g-${gk}">${art}</span>`); plain.push(art); }
  if (adjStem) { parts.push(esc(adjStem) + `<span class="adj-e">${end}</span>`); plain.push(adjStem + end); }
  parts.push(nounHTML); plain.push(nounPlain);
  return { html: parts.join(' '), plain: plain.join(' '), art };
}
function capFirstHTML(h) {
  // capitalise the first letter of visible text
  return h.replace(/^((?:<[^>]+>)*)([a-zäöü])/, (m, tags, c) => tags + c.toUpperCase());
}
function fillTemplate(t, block, e, A, adj, ci, num) {
  const x = np(block, e, A, adj, ci, num, { short: true });
  if (!x) return null;
  let out = esc(t);
  // contractions with the definite article
  out = out.replace(/\b(von|zu|bei|in|an) \{X\}/g, (m, prep) => {
    const c = CONTR[prep + ' ' + x.art];
    if (A === 'der' && c) {
      const rest = x.html.replace(/^<span[^>]*>[^<]*<\/span> ?/, '');
      return `<span class="g-${num === 'p' ? 'pl' : block.g}">${c}</span> ${rest} <span class="alt">(= ${prep} ${x.art})</span>`;
    }
    return prep + ' ' + x.html;
  });
  out = out.replace(/\{X\}/g, x.html);
  if (t.startsWith('{X}')) out = capFirstHTML(out);
  return out;
}
const EX_T = [
  { ci: 0, s: ['Das ist {X}.', '{X} ist hier.'], p: ['Das sind {X}.', '{X} sind hier.'] },
  { ci: 1, s: ['Ich sehe {X}.', 'Ich denke an {X}.', 'für {X} · ohne {X}'], p: null },
  { ci: 2, s: ['Wir sprechen von {X}.', 'mit {X} · zu {X}'], p: null },
  { ci: 3, s: ['wegen {X} · trotz {X}'], p: null }
];

/* ---------- detail view ---------- */
const state = { tverb: store.get('dw-tverb', 'sehen'), tnum: 's', art: store.get('dw-art', 'der'), adj: store.get('dw-adj', ''), gi: 0, current: null, adjArt: 'der' };

function nounSection(e, title) {
  const blocks = e.n.filter(b => b.f || b.adj || b.g);
  if (!blocks.length) return '';
  const gi = Math.min(state.gi, blocks.length - 1);
  const b = blocks[gi];
  const hasForms = !!(b.f || b.adj);
  let h = `<h3>${title || 'Article, plural &amp; cases'}</h3>`;
  if (blocks.length > 1) {
    h += `<div class="note">This word has <b>${blocks.length} genders</b> – often with different meanings: ` +
      blocks.map((x, j) => `<button class="star${j === gi ? ' on' : ''}" data-gi="${j}">${GART[x.g] || ''} ${esc(e.W || e.w)}</button>`).join(' ') + '</div>';
  }
  if (b.g === 'pl') h += `<div class="note">This noun exists <b>only in the plural</b> (like English “people”). Use plural verb forms: <i>Die ${esc(e.W)} sind …</i></div>`;
  if (b.adj) h += `<div class="note warn">This noun declines <b>like an adjective</b>: <i>der ${esc(b.adj)}e</i> but <i>ein ${esc(b.adj)}er</i> (m) / <i>eine ${esc(b.adj)}e</i> (f), plural <i>die ${esc(b.adj)}en</i>.</div>`;
  if (b.f && b.g === 'm' && b.f.as && b.f.ns && b.f.as[0] !== b.f.ns[0]) h += `<div class="note warn"><b>n-Deklination:</b> this masculine noun adds <b>-${esc(b.f.as[0].slice(b.f.ns[0].length) || 'n')}</b> in every case except Nominativ: <i>den ${esc(b.f.as[0])}, dem ${esc(b.f.ds ? b.f.ds[0] : '')}</i>.</div>`;
  if (!hasForms) h += `<div class="note">Plural form not in the data – the table shows the singular only.</div>`;
  // controls
  h += '<div class="ctrl"><div class="seg" id="artseg">' + ['der', 'ein', 'kein', 'mein', 'dieser', 'none'].map(a =>
    `<button data-art="${a}" class="${state.art === a ? 'active' : ''}">${ART[a].label}</button>`).join('') + '</div>';
  h += '<select id="adjsel" title="Add an adjective"><option value="">+ adjective…</option>' + adjOptions() + '</select></div>';
  // table
  h += '<table class="cases"><thead><tr><th></th><th>Singular</th><th>Plural</th></tr></thead><tbody>';
  for (let ci = 0; ci < 4; ci++) {
    const s = np(b, e, state.art, state.adj, ci, 's');
    const p = np(b, e, state.art, state.adj, ci, 'p');
    h += `<tr><th class="c ${CCLS[ci]}">${CASES[ci]}<small>${CQ[ci]}</small></th>` +
      `<td>${s ? s.html : '<span class="na">—</span>'}</td><td>${p ? p.html : '<span class="na">' + (b.g === 'pl' || !hasForms ? '—' : 'no plural') + '</span>'}</td></tr>`;
  }
  h += '</tbody></table>';
  if (state.art === 'ein') h += '<p class="alt">“ein” has no plural → plural without article (or use <i>kein / mein</i>).</p>';
  if (state.art === 'mein') h += '<p class="alt">dein, sein, ihr, unser, euer, Ihr work exactly like mein (euer → eure, euren …).</p>';
  // examples
  h += '<h3>Examples with each case</h3><ul class="ex">';
  EX_T.forEach(t => {
    const sg = t.s.map(x => fillTemplate(x, b, e, state.art, state.adj, t.ci, 's')).filter(Boolean);
    const plT = t.p || t.s;
    const pl = plT.map(x => fillTemplate(x, b, e, state.art, state.adj, t.ci, 'p')).filter(Boolean);
    h += `<li><span class="lab ${CCLS[t.ci]}">${CASES[t.ci]}</span> <span class="q">${CQ[t.ci]}</span>`;
    if (sg.length) h += `<span class="s">${sg.join('<span class="sep">|</span>')}</span>`;
    if (pl.length) h += `<span class="s alt">Plural: ${pl.join('<span class="sep">|</span>')}</span>`;
    h += '</li>';
  });
  h += '</ul><p class="alt">Two-way prepositions (in, an, auf …): Akkusativ for “wohin?”, Dativ for “wo?” – see Grammar help.</p>';
  h += nounTenseSection(e, b);
  return h;
}
function adjOptions() {
  const fav = ['rot', 'groß', 'klein', 'neu', 'alt', 'gut', 'schön', 'lang', 'kurz', 'jung', 'hoch', 'teuer'];
  const list = (window.ADJ_CHOICES || []);
  const map = new Map(list.map(x => [x[0], x[1]]));
  const extra = [['rot', 'rot'], ['blau', 'blau'], ['grün', 'grün'], ['schwarz', 'schwarz'], ['weiß', 'weiß'], ['hoch', 'hoh'], ['teuer', 'teur'], ['dunkel', 'dunkl']];
  extra.forEach(([a, s]) => { if (!map.has(a)) map.set(a, s); });
  const ordered = [...new Set([...fav, ...map.keys()])].filter(a => map.has(a));
  return ordered.map(a => `<option value="${esc(map.get(a))}" ${state.adj === map.get(a) ? 'selected' : ''}>${esc(a)}</option>`).join('');
}


/* ---------- every tense, every person ---------- */
const HATTE = ['hatte', 'hattest', 'hatte', 'hatten', 'hattet', 'hatten'];
const WAR = ['war', 'warst', 'war', 'waren', 'wart', 'waren'];
const WERDE = ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'];
const WUERDE = ['würde', 'würdest', 'würde', 'würden', 'würdet', 'würden'];
const SUBJ = ['ich', 'du', 'er', 'wir', 'ihr', 'sie'];
const SUBJ_LABEL = ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie/Sie'];
const K2_OWN = new Set(['sein', 'haben', 'werden', 'können', 'müssen', 'dürfen', 'sollen', 'wollen', 'mögen', 'wissen']);
const TENSES = [
  { k: 'Präsens', en: 'present', time: 'Heute' },
  { k: 'Präteritum', en: 'simple past (written)', time: 'Gestern' },
  { k: 'Perfekt', en: 'past (spoken)', time: 'Gestern' },
  { k: 'Plusquamperfekt', en: 'past perfect – had done', time: 'Vorher' },
  { k: 'Futur I', en: 'future', time: 'Morgen' },
  { k: 'Konjunktiv II', en: 'would …', time: 'Dann' }
];
/* parts of a verb form for person i in tense t: {fin, sep, nonfin} */
function vParts(v, inf, t, i) {
  const split = f => { const x = f.split(' '); return v.sep && x.length > 1 ? [x.slice(0, -1).join(' '), x[x.length - 1]] : [f, '']; };
  switch (t) {
    case 0: { const [a, s] = split(v.pr[i]); return { fin: a, sep: s, non: '' }; }
    case 1: { const [a, s] = split(v.pt[i]); return { fin: a, sep: s, non: '' }; }
    case 2: return { fin: AUX[v.aux][i], sep: '', non: v.p2 };
    case 3: return { fin: (v.aux === 'sein' ? WAR : HATTE)[i], sep: '', non: v.p2 };
    case 4: return { fin: WERDE[i], sep: '', non: inf };
    case 5: if (v.k2 && K2_OWN.has(inf)) { const [a, s] = split(v.k2[i]); return { fin: a, sep: s, non: '' }; }
      return { fin: WUERDE[i], sep: '', non: inf };
  }
}
/* one line: plain form ("ich bin gegangen") or sentence ("Gestern bin ich gegangen.") */
function tenseLine(v, inf, t, i, o = {}) {
  const P = vParts(v, inf, t, i);
  const refl = o.refl ? ` <span class="reflx">${REFL[i]}</span>` : '';
  const obj = o.obj ? ' ' + o.obj : '';
  const tail = (P.sep ? ` <span class="sepx">${esc(P.sep)}</span>` : '') + (P.non ? ` <b>${esc(P.non)}</b>` : '');
  const fin = `<b class="${t >= 2 && P.non ? 'auxx' : ''}">${esc(P.fin)}</b>`;
  if (!o.sentence) return `${SUBJ[i]} ${fin}${refl}${obj}${tail}`;
  const subj = i === 5 && o.formal ? 'Sie' : SUBJ[i];
  return `${TENSES[t].time} ${fin} ${subj}${refl}${obj}${tail}.`;
}
function tenseCards(v, inf, o = {}) {
  return `<div class="tenses${o.sentence ? ' wide' : ''}">` + TENSES.map((T, t) => `<div class="tcard"><h6>${T.k} <span>${T.en}</span></h6><ol>` +
    [0, 1, 2, 3, 4, 5].map(i => `<li>${o.sentence ? `<span class="who">${SUBJ_LABEL[i]}</span>` : ''}<span>${tenseLine(v, inf, t, i, o)}</span></li>`).join('') + '</ol></div>').join('') + '</div>';
}
/* verbs a noun can be used with as Akkusativ object */
const OBJ_VERBS = ['sehen', 'brauchen', 'suchen', 'finden', 'kaufen', 'nehmen', 'vergessen', 'mögen', 'haben', 'bekommen', 'verlieren', 'lieben'];
const OBJ_EN = { sehen: 'to see', brauchen: 'to need', suchen: 'to look for', finden: 'to find', kaufen: 'to buy', nehmen: 'to take', vergessen: 'to forget', 'mögen': 'to like', haben: 'to have', bekommen: 'to get', verlieren: 'to lose', lieben: 'to love' };
function relatedVerb(e) {
  const w = e.w, c = [w + 'en', w + 'n', w.replace(/ung$/, 'en'), w.replace(/ung$/, 'n'), w.replace(/e$/, 'en'), w.replace(/(e|er)$/, 'ern')];
  for (const x of c) { if (x === w) continue; const r = BYW.get(x); if (r && r.v && r.p0 === 'verb') return r; }
  return null;
}
function nounTenseSection(e, b) {
  const vw = OBJ_VERBS.includes(state.tverb) && BYW.get(state.tverb) && BYW.get(state.tverb).v ? state.tverb : 'sehen';
  const ve = BYW.get(vw); if (!ve || !ve.v) return '';
  const hasS = !!np(b, e, state.art, state.adj, 1, 's'), hasP = !!np(b, e, state.art, state.adj, 1, 'p');
  let num = state.tnum === 'p' && hasP ? 'p' : 's';
  if (!hasS) num = 'p';
  const x = np(b, e, state.art, state.adj, 1, num, { short: true });
  if (!x) return '';
  let h = `<h3>Examples in every tense – for every person</h3>`;
  h += '<div class="ctrl"><select id="tverb">' + OBJ_VERBS.filter(w => BYW.get(w) && BYW.get(w).v).map(w =>
    `<option value="${w}" ${w === vw ? 'selected' : ''}>${w} – ${OBJ_EN[w]}</option>`).join('') + '</select>';
  if (hasS && hasP) h += '<div class="seg" id="tnumseg">' + [['s', 'singular'], ['p', 'plural']].map(([k, l]) => `<button data-tnum="${k}" class="${num === k ? 'active' : ''}">${l}</button>`).join('') + '</div>';
  h += `<span class="alt">uses the article/adjective chosen above · ${esc(vw)} + <span class="c-a">Akkusativ</span></span></div>`;
  h += tenseCards(ve.v, vw, { sentence: true, obj: x.html });
  const rv = relatedVerb(e);
  if (rv) {
    h += `<h3>Related verb: <a class="vlink" data-w="${esc(rv.w)}">${esc(rv.w)}</a> <span class="alt" style="text-transform:none;letter-spacing:0">– ${esc(firstGloss(rv))}</span></h3>`;
    h += tenseCards(rv.v, rv.w, { refl: rv.v.refl === 1 });
  }
  return h;
}

function verbSection(e) {
  const v = e.v; if (!v) return '';
  const split = f => { const t = f.split(' '); return v.sep && t.length > 1 ? [t.slice(0, -1).join(' '), t[t.length - 1]] : [f, '']; };
  const refl = v.refl === 1;
  const row = (i, f) => {
    const [a, s] = split(f);
    return `${a}${refl ? ` <span class="reflx">${REFL[i]}</span>` : ''}${s ? ` <span class="na">…</span> <span class="sepx">${s}</span>` : ''}`;
  };
  let h = '<h3>Conjugation</h3>';
  const notes = [];
  if (v.sep) notes.push(`<b>Separable verb:</b> in a normal sentence the prefix <span class="sepx">${esc(v.sep)}</span> goes to the end: <i>ich ${esc(split(v.pr[0])[0])} … ${esc(v.sep)}</i>. In Perfekt it stays together: <i>${esc(v.p2)}</i>.`);
  if (refl) notes.push(`<b>Reflexive verb:</b> <i>sich ${esc(e.w)}</i> – use <span class="reflx">mich, dich, sich, uns, euch, sich</span>.`);
  else if (v.refl === 2) notes.push(`Also used reflexively: <i>sich ${esc(e.w)}</i> (see meanings).`);
  if (DAT_VERBS[e.w]) notes.push(`<b>+ Dativ:</b> ${esc(DAT_VERBS[e.w])}`);
  if (DAT_AKK[e.w]) notes.push(`<b>+ Dativ (person) + Akkusativ (thing):</b> ${esc(DAT_AKK[e.w])}`);
  notes.push(`<b>Perfekt with <span class="auxx">${v.aux}</span>:</b> ich ${AUX[v.aux][0]}${refl ? ' mich' : ''} ${esc(v.p2)}` + (v.note ? ` <span class="alt">(${esc(v.note)})</span>` : ''));
  h += notes.map(n => `<div class="note">${n}</div>`).join('');
  h += '<h3>Every tense – every person</h3>' + tenseCards(v, e.w, { refl });
  h += '<table class="cases verbtab"><tbody>';
  const sie = split(v.pr[5]);
  const imp = [];
  if (v.imp && v.imp[0]) imp.push(`(du) <b>${esc(v.imp[0].split(' ')[0])}${refl ? ' dich' : ''}${v.sep ? ' ' + esc(v.sep) : ''}!</b>`);
  if (v.imp && v.imp[1]) imp.push(`(ihr) <b>${esc(v.imp[1].split(' ')[0])}${refl ? ' euch' : ''}${v.sep ? ' ' + esc(v.sep) : ''}!</b>`);
  if (e.w !== 'sein') imp.push(`(Sie) <b>${esc(sie[0].charAt(0).toUpperCase() + sie[0].slice(1))} Sie${refl ? ' sich' : ''}${sie[1] ? ' ' + esc(sie[1]) : ''}!</b>`);
  else imp.push('(Sie) <b>Seien Sie!</b>');
  if (imp.length) h += `<tr><td>Imperativ</td><td>${imp.join(' · ')}</td></tr>`;
  h += `<tr><td>Partizip II</td><td>${esc(v.p2)} <span class="alt">(Perfekt with <span class="auxx">${v.aux}</span>)</span></td></tr>`;
  h += '</tbody></table>';
  return h;
}

function adjSection(e) {
  const a = e.a; if (!a) return '';
  let h = '<h3>Adjective forms</h3>';
  if (a.c || a.sup) h += `<div class="note">${esc(e.w)} → <b>${esc(a.c || '')}</b> (comparative) → <b>${esc(a.sup || '')}</b> (superlative)` +
    (a.c ? `<br><span class="alt">Example: Das Haus ist ${esc(a.c)} als das Auto. · ${esc(a.sup ? a.sup.charAt(0).toUpperCase() + a.sup.slice(1) : '')} ist …</span>` : '') + '</div>';
  if (!a.s || e.p0 !== 'adjective') return h;
  h += `<div class="note">After a verb the adjective does <b>not</b> change: <i>Der Mann ist ${esc(e.w)}.</i> Before a noun it gets an ending:</div>`;
  h += '<div class="ctrl"><div class="seg" id="adjartseg">' + ['der', 'ein', 'none'].map(x =>
    `<button data-aart="${x}" class="${state.adjArt === x ? 'active' : ''}">${x === 'none' ? 'no article' : x === 'ein' ? 'ein / kein' : 'der / dieser'}</button>`).join('') + '</div></div>';
  const A = state.adjArt === 'ein' ? 'kein' : state.adjArt;
  h += '<table class="cases adjsample"><thead><tr><th></th><th>masc.</th><th>fem.</th><th>neut.</th><th>plural</th></tr></thead><tbody>';
  for (let ci = 0; ci < 4; ci++) {
    h += `<tr><th class="c ${CCLS[ci]}">${CASES[ci]}</th>`;
    ['m', 'f', 'n', 'pl'].forEach(g => {
      const T = ART[A]; const art = (state.adjArt === 'ein' && g !== 'pl') ? ART.ein[g][ci] : T[g][ci];
      const type = g === 'pl' ? T.adjPl : T.adj;
      const end = ENDS[type][g][ci];
      h += `<td>${art ? `<span class="g-${g}">${art}</span> ` : ''}${esc(a.s)}<span class="adj-e">${end}</span> <span class="alt">${SAMPLE[g][ci]}</span></td>`;
    });
    h += '</tr>';
  }
  h += '</tbody></table>';
  return h;
}

function smallWordSection(e) {
  let h = '';
  const pr = PREPS[e.w];
  if (pr && e.p.includes('preposition')) {
    h += `<h3>Which case?</h3><div class="note"><b>${esc(e.w)}</b> – ${CASE_LONG[pr[0]]}<br><i>${esc(pr[1])}</i></div>`;
  }
  if (PRON_WORDS.has(e.w)) {
    h += '<h3>Personal pronouns</h3><table class="cases"><thead><tr><th>Nominativ</th><th>Akkusativ</th><th>Dativ</th><th>Possessive</th></tr></thead><tbody>' +
      PRONOUN_TABLE.map(r => `<tr>${r.map(x => `<td${x === e.w ? ' style="font-weight:800"' : ''}>${x}</td>`).join('')}</tr>`).join('') + '</tbody></table>';
  }
  if (['der', 'die', 'das'].includes(e.w)) h += '<h3>Definite article (the)</h3>' + artTable('der');
  if (e.w === 'ein' || e.w === 'eine') h += '<h3>Indefinite article (a / an)</h3>' + artTable('ein');
  if (e.w === 'kein') h += '<h3>kein (no / not a)</h3>' + artTable('kein');
  if (['mein', 'dein', 'unser', 'euer'].includes(e.w)) h += '<h3>Possessive (works like kein)</h3>' + artTable('mein');
  if (['dieser', 'jeder', 'welcher'].includes(e.w)) h += `<h3>${esc(e.w)} (works like der)</h3>` + artTable('dieser');
  return h;
}
function artTable(A) {
  const T = ART[A];
  return '<table class="cases"><thead><tr><th></th><th>masc.</th><th>fem.</th><th>neut.</th><th>plural</th></tr></thead><tbody>' +
    [0, 1, 2, 3].map(ci => `<tr><th class="c ${CCLS[ci]}">${CASES[ci]}</th>${['m', 'f', 'n', 'pl'].map(g => `<td class="g-${g}">${T[g][ci] || '—'}</td>`).join('')}</tr>`).join('') + '</tbody></table>';
}

function showDetail(e, push = true) {
  state.current = e;
  const d = $('#detail');
  const fav = FAV.has(e.w);
  let h = `<div class="d-head"><div><h2 class="d-word">${headHTML(e)}</h2>`;
  const pl = e.isNoun ? pluralOf(e) : '';
  h += `<div class="d-meta">#${e.r} most common${pl ? ' · plural: <b>' + esc(pl) + '</b>' : ''}${e.isNoun && e.gs[0] in GNAME ? ' · ' + e.gs.map(g => GNAME[g]).join(' / ') : ''}</div></div>`;
  h += `<div><button class="star${fav ? ' on' : ''}" id="favbtn">${fav ? '★ Saved' : '☆ Save'}</button> <button class="close" id="closebtn">✕</button></div></div>`;
  // meanings grouped
  h += '<h3>Meaning</h3><ul class="means">' + e.m.map(m => `<li><span class="pos">${esc(POSLABEL[m[0]] || m[0])}</span>${esc(m[1])}</li>`).join('') + '</ul>';
  if (e.isNoun) h += nounSection(e);
  h += smallWordSection(e);
  if (e.v) h += verbSection(e);
  if (e.a) h += adjSection(e);
  if (!e.isNoun && e.n && e.W && e.n.some(b => b.f)) {
    h += nounSection(e, `As a noun: ${e.n.map(b => GART[b.g] || '').join('/')} ${esc(e.W)}`);
  }
  if (e.ph && e.ph.length) h += '<h3>Common phrases</h3><ul class="means ph">' + e.ph.map(p => `<li><b>${esc(p[0])}</b> – ${esc(p[1])}</li>`).join('') + '</ul>';
  d.innerHTML = h;
  d.classList.add('open');
  d.scrollTop = 0;
  document.querySelectorAll('.list li.sel').forEach(li => li.classList.remove('sel'));
  const li = document.querySelector(`.list li[data-i="${e.i}"]`); if (li) li.classList.add('sel');
  if (push) history.replaceState(null, '', '#' + encodeURIComponent(e.w));
}
function rerender() { if (state.current) { const st = $('#detail').scrollTop; showDetail(state.current, false); $('#detail').scrollTop = st; } }

$('#detail').addEventListener('click', ev => {
  const vl = ev.target.closest('a.vlink'); if (vl && BYW.has(vl.dataset.w)) { state.gi = 0; showDetail(BYW.get(vl.dataset.w)); return; }
  const t = ev.target.closest('button'); if (!t) return;
  if (t.dataset.tnum) { state.tnum = t.dataset.tnum; rerender(); return; }
  if (t.id === 'favbtn') { const w = state.current.w; FAV.has(w) ? FAV.delete(w) : FAV.add(w); saveFav(); rerender(); if ($('#f-fav').checked) runSearch(); return; }
  if (t.id === 'closebtn') { $('#detail').classList.remove('open'); return; }
  if (t.dataset.art) { state.art = t.dataset.art; store.set('dw-art', state.art); rerender(); return; }
  if (t.dataset.aart) { state.adjArt = t.dataset.aart; rerender(); return; }
  if (t.dataset.gi !== undefined) { state.gi = +t.dataset.gi; rerender(); }
});
$('#detail').addEventListener('change', ev => {
  if (ev.target.id === 'adjsel') { state.adj = ev.target.value; store.set('dw-adj', state.adj); rerender(); }
  if (ev.target.id === 'tverb') { state.tverb = ev.target.value; store.set('dw-tverb', state.tverb); rerender(); }
});

/* ---------- search & list ---------- */
let results = [], shown = 0;
const PAGE = 150;
function rxEsc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
function passFilters(e) {
  const pos = $('#f-pos').value, gen = $('#f-gen').value, rank = +$('#f-rank').value;
  if (e.r > rank) return false;
  if (pos) {
    if (pos === 'small') { if (!SMALL.has(e.p0)) return false; }
    else if (pos === 'noun') { if (!e.isNoun) return false; }
    else if (e.p0 !== pos) return false;
  }
  if (gen && !e.gs.includes(gen)) return false;
  if ($('#f-fav').checked && !FAV.has(e.w)) return false;
  return true;
}
function search(qRaw) {
  let q = qRaw.trim().toLowerCase();
  if (!q) return W.filter(passFilters).map(e => ({ e }));
  let isTo = false;
  const qq = q.replace(/^(der|die|das|ein|eine|sich)\s+/, '');
  if (/^to\s+/.test(q)) isTo = true;
  const qn = fold(qq);
  const qn2 = fold(qq.replace(/ae/g, 'ä').replace(/oe/g, 'ö').replace(/ue/g, 'ü'));
  const hits = new Map();
  const add = (e, score, via) => { const o = hits.get(e.i); if (!o || score < o.score) hits.set(e.i, { e, score, via }); };
  if (!isTo) {
    for (const e of W) {
      for (const k of [e.k, e.K]) {
        if (k === qn || k === qn2) add(e, 0);
        else if (k.startsWith(qn) || k.startsWith(qn2)) add(e, 1 + (k.length - qn.length) * 0.001);
        else if (qn.length >= 3 && (k.includes(qn) || k.includes(qn2))) add(e, 4);
      }
    }
    // inflected forms (ging -> gehen)
    if (window.FORMS) {
      const f = window.FORMS[qq] ?? window.FORMS[qq.replace(/ss/g, 'ß')];
      if (f !== undefined) (Array.isArray(f) ? f : [f]).forEach(i => add(W[i], 0.5, qq));
    }
  }
  // English
  if (q.length >= 2) {
    const eq = rxEsc(q.replace(/^to\s+/, isTo ? 'to ' : ''));
    const rxStart = new RegExp('^(to |a |an |the )?' + eq + '\\b');
    const rxWord = new RegExp('(^|[^a-z])' + eq + '\\b');
    for (const e of W) {
      if (!e.en.length) continue;
      if (rxStart.test(e.en[0])) add(e, 2);
      else if (e.en.some(g => rxStart.test(g) || /(^|[,;] )/.test(g) && new RegExp('(^|[,;] )(to |a |an |the )?' + eq + '\\b').test(g))) add(e, 3);
      else if (q.length >= 3 && e.en.some(g => rxWord.test(g))) add(e, 5);
    }
  }
  return [...hits.values()].filter(h => passFilters(h.e)).sort((a, b) => a.score - b.score || a.e.r - b.e.r);
}
function liHTML(h) {
  const e = h.e;
  const pl = e.isNoun ? pluralOf(e) : '';
  const chip = POSLABEL[e.p0] || e.p0;
  return `<li data-i="${e.i}"><span class="rk">${e.r}</span><span class="hw">${headHTML(e)}${pl && pl !== 'no plural' ? `<span class="pl">${esc(pl)}</span>` : ''}${FAV.has(e.w) ? ' <span title="saved">★</span>' : ''}</span>` +
    `<span class="chip">${esc(chip)}</span>` + (h.via ? `<span class="via">“${esc(h.via)}” is a form of this word</span>` : '') +
    `<span class="gl">${esc(firstGloss(e))}</span></li>`;
}
function renderList(reset) {
  const list = $('#list');
  if (reset) { list.innerHTML = ''; shown = 0; }
  const old = $('#morebtn'); if (old) old.remove();
  const slice = results.slice(shown, shown + PAGE);
  list.insertAdjacentHTML('beforeend', slice.map(liHTML).join(''));
  shown += slice.length;
  if (shown < results.length) list.insertAdjacentHTML('beforeend', `<li id="morebtn" style="display:block;padding:0"><button class="more">Show more (${results.length - shown} left)</button></li>`);
  if (!results.length) list.innerHTML = '<li style="display:block;color:var(--mute)">No words found. Try a shorter search or a different filter.</li>';
  $('#count').textContent = results.length.toLocaleString('en') + (results.length === 1 ? ' word' : ' words');
  if (state.current) { const li = document.querySelector(`.list li[data-i="${state.current.i}"]`); if (li) li.classList.add('sel'); }
}
function runSearch() { results = search($('#q').value); renderList(true); }
let tmr;
$('#q').addEventListener('input', () => { clearTimeout(tmr); tmr = setTimeout(runSearch, 130); });
$('#q').addEventListener('keydown', ev => { if (ev.key === 'Enter' && results[0]) { showDetail(results[0].e); } });
['#f-pos', '#f-gen', '#f-rank', '#f-fav'].forEach(s => $(s).addEventListener('change', runSearch));
$('#list').addEventListener('click', ev => {
  if (ev.target.closest('.more')) { renderList(false); return; }
  const li = ev.target.closest('li[data-i]'); if (li) { state.gi = 0; showDetail(W[+li.dataset.i]); }
});
document.addEventListener('keydown', ev => {
  if (ev.key === '/' && document.activeElement !== $('#q') && $('#view-words').classList.contains('active')) { ev.preventDefault(); $('#q').focus(); }
  if (ev.key === 'Escape') $('#detail').classList.remove('open');
});

/* ---------- tabs ---------- */
$('#tabs').addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b) return;
  document.querySelectorAll('#tabs button').forEach(x => x.classList.toggle('active', x === b));
  document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + b.dataset.view));
  if (b.dataset.view === 'trainer' && !tr.cur) trNext();
  if (b.dataset.view === 'grammar') renderGrammar();
  if (b.dataset.view === 'lessons') renderLessons();
  if (b.dataset.view !== 'lessons' && location.hash.startsWith('#L:')) history.replaceState(null, '', location.pathname);
});

/* ---------- trainer ---------- */
const tr = { mode: 'gender', ok: 0, n: 0, streak: 0, cur: null, done: false };
const GENDER_RULES = [
  [/(ung|heit|keit|schaft|ion|tät|ik|ie|ei|enz|anz|ur)$/, 'f', 'Nouns ending in -ung, -heit, -keit, -schaft, -ion, -tät, -ik, -ie, -ei, -enz, -anz, -ur are (almost) always <span class="g-f">die</span>.'],
  [/(chen|lein)$/, 'n', 'Nouns ending in -chen and -lein are always <span class="g-n">das</span>.'],
  [/(ment|um|tum|nis)$/, 'n', 'Nouns ending in -ment, -um, -tum, -nis are usually <span class="g-n">das</span> (die Erlaubnis, der Irrtum are exceptions).'],
  [/(ling|ismus|or|ich|ig|ast)$/, 'm', 'Nouns ending in -ling, -ismus, -or, -ich, -ig, -ast are usually <span class="g-m">der</span>.'],
  [/^ge/, 'n', 'Many nouns starting with Ge- are <span class="g-n">das</span> (das Gespräch, das Gemüse, das Geschenk).'],
  [/e$/, 'f', 'Most nouns ending in -e are <span class="g-f">die</span> (about 90%).'],
  [/(montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|januar|februar|märz|april|mai|juni|juli|august|september|oktober|november|dezember|frühling|sommer|herbst|winter)$/, 'm', 'Days, months and seasons are <span class="g-m">der</span>.']
];
function genderTip(e, g) {
  const w = (e.W || e.w).toLowerCase();
  for (const [rx, rg, txt] of GENDER_RULES) {
    if (rx.test(w)) return rg === g ? 'Tip: ' + txt : 'Careful – exception! ' + txt;
  }
  return '';
}
function trPool() {
  const r = $('#tr-range').value;
  return W.filter(e => e.isNoun && e.n.length === 1 && 'mfn'.includes(e.n[0].g) && e.n[0].f && e.n[0].f.ns &&
    (r === 'fav' ? FAV.has(e.w) : e.r <= 30000) ).slice(0, r === 'fav' ? 100000 : +r);
}
const CASE_T = [
  [0, ['Das ist ___ {N}.', '___ {N} ist hier.'], 'Nominativ – the subject (Wer? Was?)'],
  [1, ['Ich sehe ___ {N}.', 'Ich brauche ___ {N}.', 'für ___ {N}', 'ohne ___ {N}', 'durch ___ {N}'], 'Akkusativ – direct object, or after für/ohne/durch/gegen/um'],
  [2, ['mit ___ {N}', 'aus ___ {N}', 'Wir sprechen mit ___ {N}.'], 'Dativ – after mit/aus/bei/von/zu/nach/seit'],
  [3, ['wegen ___ {N}', 'trotz ___ {N}', 'während ___ {N}'], 'Genitiv – after wegen/trotz/während, or “of”']
];
function rnd(a) { return a[Math.floor(Math.random() * a.length)]; }
function trNext() {
  const pool = trPool();
  const body = $('#tr-body');
  tr.done = false;
  if (!pool.length) { body.innerHTML = '<p>No words here yet. Save some words with ☆ first, or choose another range.</p>'; tr.cur = null; return; }
  const e = rnd(pool), b = e.n[0];
  if (tr.mode === 'gender') {
    tr.cur = { e, answer: b.g };
    body.innerHTML = `<div class="tr-word"><span class="blank">&nbsp;?&nbsp;</span> ${esc(e.W)}</div><div class="tr-mean">${esc(firstGloss(e))}</div>
      <div class="opts">${['m', 'f', 'n'].map((g, i) => `<button data-g="${g}"><span class="g-${g}">${GART[g]}</span></button>`).join('')}</div>
      <div class="fb" id="fb"></div><div class="kbd">Keys: 1 = der · 2 = die · 3 = das · Enter = next</div>`;
  } else {
    let ci = Math.floor(Math.random() * 4);
    if (Math.random() < 0.35) ci = 2; // Dativ is the hardest – practise it more
    const [, temps, why] = CASE_T[ci];
    let t = rnd(temps);
    const usePl = !!(b.f.np && Math.random() < 0.25);
    const A = usePl ? 'der' : (Math.random() < 0.55 ? 'der' : 'ein');
    const num = usePl ? 'p' : 's';
    if (usePl && ci === 0) t = rnd(['Das sind ___ {N}.', '___ {N} sind hier.']);
    const x = np(b, e, A, '', ci, num, { short: true });
    if (!x || !x.art) return trNext();
    const nounOnly = x.plain.split(' ').slice(1).join(' ');
    const opts = A === 'der' ? ['der', 'die', 'das', 'den', 'dem', 'des'] : ['ein', 'eine', 'einen', 'einem', 'einer', 'eines'];
    let sent = esc(t).replace('{N}', esc(nounOnly));
    const startCap = t.startsWith('___');
    tr.cur = { e, answer: x.art, ci, why, A, num, full: esc(t).replace('___', startCap ? capFirstHTML(x.html) : x.html).replace('{N}', '').replace(/  +/g, ' ').replace(' .', '.') };
    body.innerHTML = `<div class="tr-sent">${sent.replace('___', '<span class="blank">&nbsp;?&nbsp;</span>')}</div>
      <div class="tr-mean">${esc(e.W)} (${GNAME[b.g]}${usePl ? ', plural' : ''}) – ${esc(firstGloss(e))}</div>
      <div class="opts">${opts.map(o => `<button data-g="${o}">${o}</button>`).join('')}</div>
      <div class="fb" id="fb"></div><div class="kbd">Keys: 1–6 to answer · Enter = next</div>`;
  }
}
function trAnswer(val) {
  if (!tr.cur || tr.done) return;
  tr.done = true;
  const c = tr.cur, ok = val === c.answer;
  tr.n++; if (ok) { tr.ok++; tr.streak++; } else tr.streak = 0;
  document.querySelectorAll('#tr-body .opts button').forEach(b => {
    if (b.dataset.g === c.answer) b.classList.add('ok'); else if (b.dataset.g === val) b.classList.add('bad');
  });
  const e = c.e, b = e.n[0];
  let fb = ok ? '<b style="color:var(--n)">Richtig!</b> ' : '<b style="color:var(--f)">Not quite.</b> ';
  if (tr.mode === 'gender') {
    fb += `${artSpan(b.g)} ${esc(e.W)}${b.f.np ? ' · plural: die ' + esc(b.f.np[0]) : ''}<br><span class="alt">${genderTip(e, b.g)}</span>`;
  } else {
    fb += `${c.full.replace(/<span class="alt">.*?<\/span>/g, '')}<br><span class="alt">${c.why} · ${c.num === 'p' ? 'plural' : GNAME[b.g]} → <b>${esc(c.answer)}</b></span>`;
  }
  fb += '<br><button class="next" id="trnext">Next →</button>';
  $('#fb').innerHTML = fb;
  $('#tr-score').textContent = `${tr.ok} / ${tr.n} correct · streak ${tr.streak}`;
}
$('#tr-body').addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b) return;
  if (b.id === 'trnext') return trNext();
  if (b.dataset.g) trAnswer(b.dataset.g);
});
$('#tr-mode').addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b) return;
  tr.mode = b.dataset.mode;
  document.querySelectorAll('#tr-mode button').forEach(x => x.classList.toggle('active', x === b));
  trNext();
});
$('#tr-range').addEventListener('change', trNext);
document.addEventListener('keydown', ev => {
  if (!$('#view-trainer').classList.contains('active') || !tr.cur) return;
  if (ev.key === 'Enter' && tr.done) { trNext(); return; }
  const btns = [...document.querySelectorAll('#tr-body .opts button')];
  const k = parseInt(ev.key, 10);
  if (k >= 1 && k <= btns.length) trAnswer(btns[k - 1].dataset.g);
});

/* ---------- grammar page ---------- */
let grammarDone = false;
function renderGrammar() {
  if (grammarDone) return; grammarDone = true;
  const card = (t, h) => `<div class="card"><h2>${t}</h2>${h}</div>`;
  const endTable = (type, A) => '<table><thead><tr><th></th><th>masc.</th><th>fem.</th><th>neut.</th><th>plural</th></tr></thead><tbody>' +
    [0, 1, 2, 3].map(ci => `<tr><th class="${CCLS[ci]}">${CASES[ci]}</th>${['m', 'f', 'n', 'pl'].map(g => {
      const art = ART[A][g][ci]; const T = ART[A]; const ty = g === 'pl' ? T.adjPl : T.adj;
      return `<td>${art ? `<span class="g-${g}">${art}</span> ` : ''}-<span class="adj-e">${ENDS[ty][g][ci]}</span></td>`; }).join('')}</tr>`).join('') + '</tbody></table>';
  let h = '';
  h += card('1 · The four cases – which one do I need?', `
    <table><thead><tr><th>Case</th><th>Question</th><th>Job in the sentence</th></tr></thead><tbody>
    <tr><th class="c-n">Nominativ</th><td>Wer? Was?</td><td>the subject – who does it</td></tr>
    <tr><th class="c-a">Akkusativ</th><td>Wen? Was?</td><td>the direct object – what/who is affected</td></tr>
    <tr><th class="c-d">Dativ</th><td>Wem?</td><td>the indirect object – to/for whom</td></tr>
    <tr><th class="c-g">Genitiv</th><td>Wessen?</td><td>possession – “of”</td></tr></tbody></table>
    <p style="margin-top:10px"><span class="c-n">Der Mann</span> gibt <span class="c-d">dem Kind</span> <span class="c-a">einen Apfel</span>.<br>
    <span class="alt">The man (subject) gives the child (to whom? Dativ) an apple (what? Akkusativ).</span></p>
    <p>Das ist das Auto <span class="c-g">des Mannes</span>. <span class="alt">(the man's car)</span></p>
    <p class="alt">Prepositions also decide the case – see card 4.</p>`);
  h += card('2 · Articles: der / ein / kein', '<p><b>Definite – the</b></p>' + artTable('der') + '<p style="margin-top:12px"><b>Indefinite – a / an</b> (no plural)</p>' + artTable('ein') +
    '<p style="margin-top:12px"><b>kein</b> = no / not a – and <b>mein, dein, sein, ihr, unser, euer, Ihr</b> work the same way</p>' + artTable('kein') +
    '<p class="alt">Only masculine changes in Akkusativ: der → <b>den</b>, ein → <b>einen</b>. Dativ plural adds -n to the noun: den Kinder<b>n</b>.</p>');
  h += card('3 · Adjective endings (ein rotes Auto)', `<p>After a verb: no ending – <i>Das Auto ist rot.</i> Before a noun: always an ending.</p>
    <p><b>After der / die / das / dieser</b> (weak) – only -e or -en</p>${endTable('weak', 'der')}
    <p style="margin-top:12px"><b>After ein / kein / mein</b> (mixed) – shows the gender when the article doesn't</p>${endTable('mixed', 'kein')}
    <p style="margin-top:12px"><b>No article</b> (strong) – the adjective takes the article's ending</p>${endTable('strong', 'none')}
    <p class="alt">Examples: der rot<b>e</b> Apfel · ein rot<b>er</b> Apfel · ein rot<b>es</b> Auto · mit einem rot<b>en</b> Auto · rot<b>er</b> Wein · mit rot<b>em</b> Wein</p>
    <p class="alt">Special stems: hoch → ein hoh<b>es</b> Haus · teuer → ein teur<b>es</b> Auto · dunkel → ein dunkl<b>es</b> Zimmer</p>`);
  const prepGroup = c => Object.entries(PREPS).filter(([, v]) => v[0] === c).map(([k]) => `<b>${k}</b>`).join(', ');
  h += card('4 · Prepositions and their case', `
    <p><span class="c-a"><b>+ Akkusativ:</b></span> ${prepGroup('Akk')} <span class="alt">(“durch, für, gegen, ohne, um”)</span></p>
    <p><span class="c-d"><b>+ Dativ:</b></span> ${prepGroup('Dat')} <span class="alt">(“aus, bei, mit, nach, seit, von, zu”)</span></p>
    <p><b>Two-way (Wechselpräpositionen):</b> ${prepGroup('Wechsel')}<br>
    <span class="c-a">Wohin? (movement) → Akkusativ:</span> Ich lege das Buch auf <b>den</b> Tisch.<br>
    <span class="c-d">Wo? (position) → Dativ:</span> Das Buch liegt auf <b>dem</b> Tisch.</p>
    <p><span class="c-g"><b>+ Genitiv:</b></span> ${prepGroup('Gen')} <span class="alt">(in speech often + Dativ: wegen dem Regen)</span></p>
    <p><b>Short forms:</b> in dem = <b>im</b> · in das = <b>ins</b> · an dem = <b>am</b> · an das = <b>ans</b> · von dem = <b>vom</b> · zu dem = <b>zum</b> · zu der = <b>zur</b> · bei dem = <b>beim</b></p>`);
  h += card('5 · Personal pronouns', '<table><thead><tr><th>Nominativ</th><th>Akkusativ</th><th>Dativ</th><th>Possessive</th></tr></thead><tbody>' +
    PRONOUN_TABLE.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('') + '</tbody></table><p class="alt">Ich sehe <b>dich</b>. (Akk) · Ich helfe <b>dir</b>. (Dat) · Das ist <b>mein</b> Buch.</p>');
  h += card('6 · Guessing der / die / das', `<ul>
    <li><span class="g-f">die</span>: -ung, -heit, -keit, -schaft, -ion, -tät, -ik, -ie, -ei, -ur, most nouns in -e, female people (die Lehrerin)</li>
    <li><span class="g-n">das</span>: -chen, -lein (always!), -ment, -um, -tum, most Ge- nouns, verbs used as nouns (das Essen, das Leben)</li>
    <li><span class="g-m">der</span>: -ling, -ismus, -or, -ig, -ich, days, months, seasons, weather (der Regen), male people</li>
    <li>Compound nouns take the gender of the <b>last</b> part: das Haus + die Tür → <span class="g-f">die</span> Haustür</li>
    <li>Plural is always <span class="g-pl">die</span>.</li></ul>
    <p class="alt">Best habit: always learn the noun with its article and plural – <i>der Tisch, die Tische</i>. Practise in the Practice tab.</p>`);
  h += card('7 · Plural patterns', `<table><tbody>
    <tr><td>-e</td><td>der Tisch → die Tisch<b>e</b>, der Tag → die Tag<b>e</b></td></tr>
    <tr><td>¨-e</td><td>die Hand → die H<b>ä</b>nd<b>e</b>, der Stuhl → die St<b>ü</b>hl<b>e</b></td></tr>
    <tr><td>-(e)n</td><td>die Frau → die Frau<b>en</b>, die Lampe → die Lampe<b>n</b> (most feminine nouns)</td></tr>
    <tr><td>-er / ¨-er</td><td>das Kind → die Kind<b>er</b>, das Haus → die H<b>ä</b>us<b>er</b></td></tr>
    <tr><td>-s</td><td>das Auto → die Auto<b>s</b>, das Hotel → die Hotel<b>s</b> (foreign words)</td></tr>
    <tr><td>– / ¨</td><td>der Lehrer → die Lehrer, der Vater → die V<b>ä</b>ter</td></tr></tbody></table>
    <p class="alt">Dativ plural always ends in -n (except -s plurals): mit den Kinder<b>n</b>, in den Häuser<b>n</b>.</p>`);
  h += card('8 · n-Deklination (der Junge → den Jungen)', `<p>Some masculine nouns add <b>-(e)n</b> in every case except Nominativ singular:</p>
    <p>der Junge → den Junge<b>n</b>, dem Junge<b>n</b>, des Junge<b>n</b> · der Mensch → den Mensch<b>en</b> · der Student → dem Student<b>en</b> · der Herr → Herr<b>n</b></p>
    <p class="alt">Typical: masculine nouns in -e (der Kollege, der Kunde), -ent, -ant, -ist, -oge (der Student, der Praktikant, der Polizist, der Biologe), and der Mensch, der Herr, der Nachbar, der Bär. The case tables on each word page show it automatically.</p>`);
  h += card('9 · Verbs with Dativ', `<p>These verbs take a <b>Dativ</b> object (not Akkusativ!):</p>
    <p>${Object.keys(DAT_VERBS).filter(k => !k.endsWith('_') && DAT_VERBS[k] && !['gehen', 'stehen', 'erlauben', 'befehlen'].includes(k)).slice(0, 30).map(k => `<b>${k}</b>`).join(', ')}</p>
    <p class="alt">Ich helfe <b>dir</b>. · Das gefällt <b>mir</b>. · Ich danke <b>Ihnen</b>. · Das gehört <b>meinem</b> Bruder.</p>
    <p><b>Dativ + Akkusativ</b> (give someone something): ${Object.keys(DAT_AKK).slice(0, 22).map(k => `<b>${k}</b>`).join(', ')}</p>
    <p class="alt">Ich gebe <span class="c-d">dem Kind</span> <span class="c-a">einen Apfel</span>. – the person is Dativ, the thing is Akkusativ.</p>`);
  h += card('10 · Perfekt: haben or sein?', `<p>Most verbs use <b>haben</b>: Ich <b>habe</b> gegessen.</p>
    <p>Use <b>sein</b> for: movement from A to B (gehen, fahren, fliegen, kommen, laufen), change of state (werden, sterben, aufwachen, einschlafen, wachsen), and <b>sein, bleiben, passieren</b>.</p>
    <p class="alt">Ich <b>bin</b> nach Berlin gefahren. · Er <b>ist</b> eingeschlafen. · Was <b>ist</b> passiert? – Every verb page shows the right helper verb.</p>
    <p><b>Word order:</b> the conjugated verb is in position 2: <i>Heute <b>gehe</b> ich ins Kino.</i> In Perfekt the participle goes to the end: <i>Ich <b>habe</b> heute Deutsch <b>gelernt</b>.</i></p>`);
  $('#grammar').innerHTML = h;
}


/* ---------- lessons ---------- */
const LES = window.LESSONS || [];
const LV_INFO = { A1: 'Beginner – the basics', A2: 'Elementary – everyday situations', B1: 'Intermediate – independent use', B2: 'Upper intermediate – fluent and detailed', C1: 'Advanced – formal and precise' };
let lesDone = new Set(store.get('dw-les-done', []));
let lesCur = store.get('dw-les-cur', LES[0] && LES[0].id);
function lesNav() {
  let h = '', lv = '';
  LES.forEach((l, i) => {
    if (l.lv !== lv) {
      lv = l.lv;
      const all = LES.filter(x => x.lv === lv), d = all.filter(x => lesDone.has(x.id)).length;
      h += `<h5><span><span class="lvl lvl-${lv}">${lv}</span></span><span class="prog">${d}/${all.length} done</span></h5><p class="lvl-intro">${LV_INFO[lv] || ''}</p>`;
    }
    h += `<a data-les="${l.id}" class="${l.id === lesCur ? 'cur' : ''}"><span class="ck">${lesDone.has(l.id) ? '✓' : ''}</span><span class="num">${i + 1}</span><span>${l.t}</span></a>`;
  });
  $('#les-nav').innerHTML = h;
}
function lesShow(id, scroll = true) {
  const i = Math.max(0, LES.findIndex(l => l.id === id));
  const l = LES[i]; if (!l) return;
  lesCur = l.id; store.set('dw-les-cur', lesCur);
  let h = `<div><span class="lvl lvl-${l.lv}">${l.lv}</span> <span class="alt">Lesson ${i + 1} of ${LES.length}</span></div>`;
  h += `<h2>${l.t}</h2><p class="en">${l.en}</p><div class="goal"><b>Goal:</b> ${l.goal}</div>${l.body}`;
  h += `<div class="quiz"><h4>Check yourself</h4>` + l.q.map((q, qi) =>
    `<div class="qq" data-qi="${qi}"><div class="qt">${qi + 1}. ${q[0]}</div><div class="qo">${q[1].map((o, oi) => `<button data-oi="${oi}">${o}</button>`).join('')}</div><div class="why"></div></div>`).join('') +
    `<p class="qscore" id="qscore"></p></div>`;
  h += `<div class="les-foot">${i > 0 ? `<button data-go="${LES[i - 1].id}">← ${LES[i - 1].t}</button>` : '<span></span>'}` +
    `<button class="${lesDone.has(l.id) ? '' : 'primary'}" id="lesdone">${lesDone.has(l.id) ? '✓ Done' : 'Mark as done'}</button>` +
    `${i < LES.length - 1 ? `<button data-go="${LES[i + 1].id}">${LES[i + 1].t} →</button>` : '<span></span>'}</div>`;
  $('#les-main').innerHTML = h;
  lesNav();
  history.replaceState(null, '', '#L:' + l.id);
  if (scroll) window.scrollTo({ top: 0 });
}
function renderLessons() { if (!LES.length) { $('#les-main').innerHTML = '<p>No lessons loaded.</p>'; return; } lesShow(lesCur, false); }
$('#les-nav').addEventListener('click', ev => { const a = ev.target.closest('a[data-les]'); if (a) lesShow(a.dataset.les); });
$('#les-main').addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b) return;
  if (b.dataset.go) return lesShow(b.dataset.go);
  if (b.id === 'lesdone') { lesDone.has(lesCur) ? lesDone.delete(lesCur) : lesDone.add(lesCur); store.set('dw-les-done', [...lesDone]); return lesShow(lesCur, false); }
  const qq = b.closest('.qq'); if (!qq || qq.dataset.done) return;
  const l = LES.find(x => x.id === lesCur), q = l.q[+qq.dataset.qi];
  qq.dataset.done = 1;
  const ok = +b.dataset.oi === q[2];
  qq.dataset.ok = ok ? 1 : 0;
  qq.querySelectorAll('button').forEach((x, oi) => { if (oi === q[2]) x.classList.add('ok'); else if (x === b) x.classList.add('bad'); });
  qq.querySelector('.why').innerHTML = (ok ? '<b style="color:var(--n)">Richtig!</b> ' : '<b style="color:var(--f)">Not quite.</b> ') + q[3];
  const all = [...document.querySelectorAll('#les-main .qq')], done = all.filter(x => x.dataset.done);
  if (done.length === all.length) {
    const right = all.filter(x => x.dataset.ok === '1').length;
    $('#qscore').innerHTML = `You got ${right} of ${all.length} right. ` + (right >= all.length - 1 ? 'Sehr gut! 🎉' : 'Read the lesson again and try once more tomorrow.');
    if (right >= all.length - 1 && !lesDone.has(lesCur)) { lesDone.add(lesCur); store.set('dw-les-done', [...lesDone]); lesNav(); const d = $('#lesdone'); if (d) { d.textContent = '✓ Done'; d.classList.remove('primary'); } }
  }
});

/* ---------- init ---------- */
runSearch();
function switchView(v) { const b = document.querySelector(`#tabs button[data-view="${v}"]`); if (b) b.click(); }
function openHash() {
  if (location.hash.startsWith('#L:')) { lesCur = decodeURIComponent(location.hash.slice(3)); switchView('lessons'); return; }
  const w = decodeURIComponent(location.hash.slice(1));
  if (w && BYW.has(w)) showDetail(BYW.get(w), false);
}
openHash();
// lazy-load the inflected-forms index (for searching "ging", "Häuser" …)
const s = document.createElement('script'); s.src = 'data/forms.js?v=3'; s.async = true;
s.onload = () => { if ($('#q').value.trim()) runSearch(); };
document.body.appendChild(s);
})();
