/* Lessons – helpers + level A1 */
window.LESSONS = window.LESSONS || [];
window.LH = (function () {
  const X = (...pairs) => '<ul class="exs">' + pairs.map(p => `<li><span class="de">${p[0]}</span><span class="tr">${p[1] || ''}</span></li>`).join('') + '</ul>';
  const T = (head, rows) => '<table class="lt"><thead><tr>' + head.map(h => `<th>${h}</th>`).join('') + '</tr></thead><tbody>' +
    rows.map(r => '<tr>' + r.map(c => `<td>${c}</td>`).join('') + '</tr>').join('') + '</tbody></table>';
  const TIP = h => `<div class="tip"><b>Tip:</b> ${h}</div>`;
  const WARN = h => `<div class="warn"><b>Common mistake:</b> ${h}</div>`;
  const H = h => `<h4>${h}</h4>`;
  const m = s => `<span class="g-m">${s}</span>`, f = s => `<span class="g-f">${s}</span>`, n = s => `<span class="g-n">${s}</span>`, p = s => `<span class="g-pl">${s}</span>`;
  const A = s => `<span class="c-a">${s}</span>`, D = s => `<span class="c-d">${s}</span>`, G = s => `<span class="c-g">${s}</span>`, N = s => `<span class="c-n">${s}</span>`;
  return { X, T, TIP, WARN, H, m, f, n, p, A, D, G, N };
})();

(function () {
const { X, T, TIP, WARN, H, m, f, n, p, A, D, N } = window.LH;
const L = (o) => window.LESSONS.push(o);

L({ id: 'a1-artikel', lv: 'A1', t: 'Der bestimmte Artikel', en: 'The definite article: der, die, das',
goal: 'Know the three genders, use der / die / das, and learn every noun the right way.',
body: `
<p>Every German noun has a <b>grammatical gender</b>: masculine, feminine or neuter. The word for “the” changes with it.
Nouns are always written with a <b>capital letter</b>.</p>
${T(['Gender', 'Article', 'Examples'], [
  ['masculine', m('der'), 'der Mann, der Tisch, der Hund, der Tag'],
  ['feminine', f('die'), 'die Frau, die Lampe, die Stadt, die Zeitung'],
  ['neuter', n('das'), 'das Kind, das Buch, das Haus, das Auto'],
  ['plural (all genders)', p('die'), 'die Männer, die Frauen, die Kinder']])}
<p>The gender is <b>grammatical</b>, not always logical: ${n('das')} Mädchen (the girl) is neuter, ${m('der')} Löffel (spoon) is masculine,
${f('die')} Gabel (fork) is feminine and ${n('das')} Messer (knife) is neuter.</p>
${H('Rules that help')}
${T(['Usually …', 'Endings / groups', 'Examples'], [
  [f('die'), '-ung, -heit, -keit, -schaft, -ion, -tät, -ie, -ei, -ik, most nouns in -e', 'die Wohnung, die Freiheit, die Information, die Lampe'],
  [n('das'), '-chen, -lein (always!), -ment, -um, most Ge- nouns, verbs as nouns', 'das Mädchen, das Dokument, das Museum, das Essen'],
  [m('der'), '-er (people/tools), -ling, -ismus, -or; days, months, seasons', 'der Lehrer, der Montag, der Mai, der Sommer']])}
<p><b>Compound nouns</b> take the gender of the <b>last</b> part:
das Haus + ${f('die')} Tür = ${f('die')} Haustür · die Kinder + ${m('der')} Garten = ${m('der')} Kindergarten.</p>
${X(['Der Kaffee ist heiß.', 'The coffee is hot.'], ['Die Wohnung ist groß.', 'The flat is big.'], ['Das Buch ist gut.', 'The book is good.'], ['Die Kinder spielen.', 'The children are playing.'])}
${TIP('Never learn just “Tisch”. Always learn <b>der Tisch, die Tische</b> – article + noun + plural. Use the Practice tab every day for 5 minutes.')}
${WARN('Using the English logic: “das Mädchen” is a girl, but the word is neuter – so you also say <i>Das Mädchen ist klein. <b>Es</b> ist sechs.</i>')}`,
q: [
  ['___ Zeitung liegt auf dem Tisch.', ['Der', 'Die', 'Das'], 1, '-ung is always feminine: die Zeitung.'],
  ['___ Mädchen heißt Lara.', ['Der', 'Die', 'Das'], 2, '-chen is always neuter: das Mädchen.'],
  ['___ Montag ist mein Lieblingstag.', ['Der', 'Die', 'Das'], 0, 'Days of the week are masculine.'],
  ['___ Bücher sind neu.', ['Der', 'Die', 'Das'], 1, 'The plural article is always die.'],
  ['Haus + Tür → ___ Haustür', ['der', 'die', 'das'], 1, 'Compounds take the gender of the last part: die Tür → die Haustür.']] });

L({ id: 'a1-ein-kein', lv: 'A1', t: 'Ein, kein und nicht', en: 'The indefinite article and negation',
goal: 'Say “a / an”, “no / not a” and know when to use kein and when nicht.',
body: `
${T(['', 'masculine', 'feminine', 'neuter', 'plural'], [
  ['a / an', m('ein') + ' Tisch', f('eine') + ' Lampe', n('ein') + ' Buch', '– (Tische)'],
  ['no / not a', m('kein') + ' Tisch', f('keine') + ' Lampe', n('kein') + ' Buch', p('keine') + ' Tische']])}
<p><b>ein</b> has no plural: <i>Ich habe ein Kind</i> → <i>Ich habe Kinder</i>.</p>
${H('kein or nicht?')}
<p><b>kein</b> negates a noun that would have <i>ein</i> or <b>no article</b>:</p>
${X(['Das ist ein Hund. → Das ist <b>kein</b> Hund.', 'That is not a dog.'], ['Ich habe Zeit. → Ich habe <b>keine</b> Zeit.', 'I have no time.'], ['Wir haben Kinder. → Wir haben <b>keine</b> Kinder.', 'We have no children.'])}
<p><b>nicht</b> negates everything else: verbs, adjectives, adverbs, names and nouns with <i>der/die/das</i> or <i>mein</i>:</p>
${X(['Ich komme <b>nicht</b>.', 'I am not coming.'], ['Das Essen ist <b>nicht</b> gut.', 'The food is not good.'], ['Das ist <b>nicht</b> mein Auto.', 'That is not my car.'], ['Ich kenne den Mann <b>nicht</b>.', 'I don’t know the man.'])}
${TIP('<b>nicht</b> usually goes to the end of the sentence, but <b>before</b> adjectives, places and the second part of the verb: <i>Ich wohne nicht in Berlin. Ich habe das nicht gesagt.</i>')}
${WARN('<i>Ich habe nicht ein Auto.</i> ✗ → <i>Ich habe <b>kein</b> Auto.</i> ✓')}`,
q: [
  ['Das ist ___ Lampe. (a)', ['ein', 'eine', 'einen'], 1, 'Lampe is feminine: eine Lampe.'],
  ['Das ist ___ Katze, das ist ein Hund!', ['nicht', 'kein', 'keine'], 2, 'Katze is feminine and would have “eine” → keine.'],
  ['Ich spreche ___ Französisch.', ['kein', 'nicht', 'keine'], 0, 'Languages have no article → kein Französisch (nicht is also heard, but kein is standard).'],
  ['Das Wetter ist heute ___ schön.', ['nicht', 'kein', 'keine'], 0, 'Adjectives are negated with nicht.'],
  ['Wir haben ___ Kinder.', ['nicht', 'kein', 'keine'], 2, 'Plural without article → keine.']] });

L({ id: 'a1-pronomen', lv: 'A1', t: 'Personalpronomen, sein und haben', en: 'Personal pronouns and the two most important verbs',
goal: 'Use ich, du, er … and conjugate sein (to be) and haben (to have).',
body: `
${T(['Person', 'Pronoun', 'sein', 'haben'], [
  ['I', 'ich', 'bin', 'habe'], ['you (friend, family)', 'du', 'bist', 'hast'], ['he / she / it', 'er / sie / es', 'ist', 'hat'],
  ['we', 'wir', 'sind', 'haben'], ['you (several friends)', 'ihr', 'seid', 'habt'], ['they / you (formal)', 'sie / Sie', 'sind', 'haben']])}
<p><b>du</b> is for friends, family, children and in many workplaces. <b>Sie</b> (always capital S) is polite: strangers, officials, your doctor.</p>
<p><b>er / sie / es</b> also replace things – by their grammatical gender:</p>
${X(['Der Tisch ist alt. → <b>Er</b> ist alt.', 'It (the table) is old.'], ['Die Lampe ist neu. → <b>Sie</b> ist neu.', 'It (the lamp) is new.'], ['Das Auto ist teuer. → <b>Es</b> ist teuer.', 'It (the car) is expensive.'])}
${X(['Ich bin müde.', 'I am tired.'], ['Bist du Student?', 'Are you a student?'], ['Wir haben Hunger.', 'We are hungry. (literally: we have hunger)'], ['Hast du Zeit?', 'Do you have time?'], ['Sind Sie Frau Schmidt?', 'Are you Mrs Schmidt?'])}
${TIP('German uses <b>haben</b> where English uses “to be”: Hunger haben (be hungry), Durst haben (be thirsty), Angst haben (be afraid), recht haben (be right).')}
${WARN('<i>Ich bin 25 Jahre.</i> is fine, but never <i>Ich habe 25 Jahre</i> ✗. Say: <i>Ich bin 25 (Jahre alt).</i>')}`,
q: [
  ['Wir ___ aus Syrien.', ['sind', 'seid', 'sein'], 0, 'wir sind.'],
  ['___ du heute Zeit?', ['Hat', 'Hast', 'Habt'], 1, 'du hast.'],
  ['Die Wohnung ist schön. ___ ist hell.', ['Er', 'Sie', 'Es'], 1, 'die Wohnung → sie.'],
  ['Ihr ___ sehr nett.', ['sind', 'seid', 'ist'], 1, 'ihr seid.'],
  ['Ich ___ Durst.', ['bin', 'habe', 'hat'], 1, 'Durst haben = to be thirsty.']] });

L({ id: 'a1-praesens', lv: 'A1', t: 'Präsens: regelmäßige Verben', en: 'Present tense of regular verbs',
goal: 'Conjugate any regular verb in the present tense.',
body: `
<p>Take the infinitive, remove <b>-en</b> (or -n) → you get the <b>stem</b>: lern-en, wohn-en, mach-en. Then add the ending:</p>
${T(['', 'ending', 'lernen', 'arbeiten (stem in -t/-d)', 'heißen (stem in -s/-ß/-z)'], [
  ['ich', '-e', 'lerne', 'arbeite', 'heiße'], ['du', '-st', 'lernst', 'arbeit<b>e</b>st', 'heißt'], ['er/sie/es', '-t', 'lernt', 'arbeit<b>e</b>t', 'heißt'],
  ['wir', '-en', 'lernen', 'arbeiten', 'heißen'], ['ihr', '-t', 'lernt', 'arbeit<b>e</b>t', 'heißt'], ['sie/Sie', '-en', 'lernen', 'arbeiten', 'heißen']])}
<p>The German present tense covers English “I learn”, “I am learning” and often the future: <i>Morgen fahre ich nach Hamburg.</i></p>
${X(['Ich wohne in Köln.', 'I live in Cologne.'], ['Was machst du?', 'What are you doing?'], ['Sie arbeitet bei Siemens.', 'She works at Siemens.'], ['Wir lernen seit drei Monaten Deutsch.', 'We have been learning German for three months.'], ['Wie heißt du?', 'What is your name?'])}
${TIP('Verbs ending in -eln/-ern: ich sammle, wir sammeln, sie sammeln · ich wandere, wir wandern.')}
${WARN('<i>seit</i> + present tense: <i>Ich wohne seit zwei Jahren hier.</i> (not “Ich habe … gewohnt” like English “I have lived”).')}`,
q: [
  ['Du ___ sehr schnell. (lernen)', ['lernst', 'lernt', 'lerne'], 0, 'du → -st: du lernst.'],
  ['Er ___ in einem Café. (arbeiten)', ['arbeitt', 'arbeitet', 'arbeiten'], 1, 'Stem ends in -t → add -e-: arbeitet.'],
  ['Wie ___ ihr? (heißen)', ['heißt', 'heißst', 'heißen'], 0, 'ihr → -t: ihr heißt.'],
  ['Wir ___ in Berlin. (wohnen)', ['wohnt', 'wohnen', 'wohne'], 1, 'wir → -en.'],
  ['Ich ___ seit 2023 in Deutschland.', ['wohne', 'habe gewohnt', 'wohnte'], 0, 'seit + Präsens for something still true now.']] });

L({ id: 'a1-unregelmaessig', lv: 'A1', t: 'Präsens: Verben mit Vokalwechsel', en: 'Present tense with vowel change',
goal: 'Know the verbs that change their vowel in the du- and er-form.',
body: `
<p>Many common verbs change the vowel <b>only in du and er/sie/es</b>. All other forms are regular.</p>
${T(['', 'e → i', 'e → ie', 'a → ä', 'au → äu'], [
  ['', 'sprechen', 'sehen', 'fahren', 'laufen'],
  ['ich', 'spreche', 'sehe', 'fahre', 'laufe'], ['du', 'spr<b>i</b>chst', 's<b>ie</b>hst', 'f<b>ä</b>hrst', 'l<b>äu</b>fst'], ['er/sie/es', 'spr<b>i</b>cht', 's<b>ie</b>ht', 'f<b>ä</b>hrt', 'l<b>äu</b>ft'],
  ['wir', 'sprechen', 'sehen', 'fahren', 'laufen'], ['ihr', 'sprecht', 'seht', 'fahrt', 'lauft']])}
<p><b>More verbs:</b> e→i: essen (isst), geben (gibt), helfen (hilft), nehmen (n<b>imm</b>t), treffen (trifft), vergessen (vergisst) ·
e→ie: lesen (liest), empfehlen (empfiehlt) · a→ä: schlafen (schläft), tragen (trägt), waschen (wäscht), fallen (fällt), lassen (lässt).</p>
${H('Completely irregular')}
${T(['', 'wissen (know a fact)', 'werden (become)', 'mögen (like)'], [
  ['ich', 'weiß', 'werde', 'mag'], ['du', 'weißt', 'wirst', 'magst'], ['er/sie/es', 'weiß', 'wird', 'mag'], ['wir', 'wissen', 'werden', 'mögen'], ['ihr', 'wisst', 'werdet', 'mögt']])}
${X(['Sprichst du Englisch?', 'Do you speak English?'], ['Er isst kein Fleisch.', 'He doesn’t eat meat.'], ['Sie fährt mit dem Bus.', 'She goes by bus.'], ['Was nimmst du?', 'What are you having?'], ['Ich weiß es nicht.', 'I don’t know.'])}
${TIP('The online word list shows every verb’s full conjugation – just search for it.')}`,
q: [
  ['Er ___ jeden Tag die Zeitung. (lesen)', ['lest', 'liest', 'lesst'], 1, 'e → ie: er liest.'],
  ['___ du mir? (helfen)', ['Helfst', 'Hilfst', 'Hilfest'], 1, 'e → i: du hilfst.'],
  ['Das Kind ___ schon. (schlafen)', ['schlaft', 'schläft', 'schlafet'], 1, 'a → ä: es schläft.'],
  ['Wir ___ nach Berlin. (fahren)', ['fahren', 'fähren', 'fährt'], 0, 'The change only happens in du and er/sie/es.'],
  ['Ich ___ nicht, wo er wohnt. (wissen)', ['wisse', 'weiß', 'weißt'], 1, 'ich weiß (no ending).']] });

L({ id: 'a1-satzbau', lv: 'A1', t: 'Satzbau: Das Verb auf Position 2', en: 'Word order and questions',
goal: 'Build correct statements and questions.',
body: `
<p>The golden rule: in a normal sentence the conjugated verb is always in <b>position 2</b>. Position 1 can be the subject or something else – then the subject comes right after the verb.</p>
${T(['Position 1', 'Position 2 (verb)', 'rest'], [
  ['Ich', '<b>lerne</b>', 'heute Deutsch.'], ['Heute', '<b>lerne</b>', 'ich Deutsch.'], ['Deutsch', '<b>lerne</b>', 'ich heute.'], ['Am Wochenende', '<b>fahren</b>', 'wir nach München.']])}
${H('W-questions: question word + verb + subject')}
<p>wer (who) · was (what) · wo (where) · wohin (where to) · woher (where from) · wann (when) · wie (how) · warum (why) · wie viel (how much) · welcher (which)</p>
${X(['Wo <b>wohnst</b> du?', 'Where do you live?'], ['Woher <b>kommen</b> Sie?', 'Where are you from?'], ['Wann <b>beginnt</b> der Kurs?', 'When does the course start?'], ['Wie viel <b>kostet</b> das?', 'How much is that?'])}
${H('Yes/no questions: the verb comes first')}
${X(['<b>Kommst</b> du mit?', 'Are you coming along?'], ['<b>Hast</b> du Kinder?', 'Do you have children?'], ['<b>Ist</b> das Ihr Auto?', 'Is that your car?'])}
<p>Answer a <b>negative</b> question with <b>doch</b> if you mean yes: <i>Kommst du nicht? – Doch, ich komme!</i></p>
${WARN('<i>Heute ich lerne Deutsch</i> ✗ – after “Heute” the verb must come next: <i>Heute <b>lerne</b> ich Deutsch</i> ✓.')}`,
q: [
  ['Choose the correct sentence:', ['Morgen ich habe Zeit.', 'Morgen habe ich Zeit.', 'Morgen ich Zeit habe.'], 1, 'Verb in position 2, subject after it.'],
  ['___ kommst du? – Aus Marokko.', ['Wo', 'Wohin', 'Woher'], 2, 'woher = where from.'],
  ['___ gehst du? – Ins Kino.', ['Wo', 'Wohin', 'Woher'], 1, 'wohin = where to (movement).'],
  ['Hast du keinen Hunger? – ___, ich habe Hunger!', ['Ja', 'Doch', 'Nein'], 1, 'Doch contradicts a negative question.'],
  ['Choose the correct question:', ['Du sprichst Deutsch?', 'Sprichst du Deutsch?', 'Sprichst Deutsch du?'], 1, 'Yes/no question: verb first, then subject.']] });

L({ id: 'a1-akkusativ', lv: 'A1', t: 'Der Akkusativ', en: 'The accusative case – the direct object',
goal: 'Recognise the direct object and change the article correctly.',
body: `
<p>The <b>Nominativ</b> is the subject (who does something). The <b>Akkusativ</b> is the direct object (who/what is affected). Question: <b>Wen? Was?</b></p>
${X([N('Der Mann') + ' kauft ' + A('einen Apfel') + '.', 'The man buys an apple.'], [N('Ich') + ' sehe ' + A('den Hund') + '.', 'I see the dog.'])}
<p>Good news: <b>only masculine changes</b>!</p>
${T(['', 'masculine', 'feminine', 'neuter', 'plural'], [
  ['Nominativ', 'der / ein / kein', 'die / eine / keine', 'das / ein / kein', 'die / – / keine'],
  ['Akkusativ', A('<b>den / einen / keinen</b>'), 'die / eine / keine', 'das / ein / kein', 'die / – / keine']])}
${H('Pronouns in the Akkusativ')}
${T(['ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'sie / Sie'], [['mich', 'dich', 'ihn', 'sie', 'es', 'uns', 'euch', 'sie / Sie']])}
<p>Typical Akkusativ verbs: haben, brauchen, kaufen, sehen, suchen, finden, essen, trinken, nehmen, möchten, besuchen, kennen, lieben, fragen – and <b>es gibt</b> (there is): <i>Es gibt einen Park.</i></p>
${X(['Ich brauche einen Stift.', 'I need a pen.'], ['Hast du den Schlüssel?', 'Do you have the key?'], ['Wir besuchen dich morgen.', 'We’ll visit you tomorrow.'], ['Kennst du ihn?', 'Do you know him?'], ['Hier gibt es keinen Supermarkt.', 'There is no supermarket here.'])}
${WARN('After <b>sein</b> and <b>werden</b> there is no Akkusativ: <i>Das ist <b>ein</b> Tisch</i> (not einen). <i>Er ist <b>der</b> Chef.</i>')}`,
q: [
  ['Ich kaufe ___ Computer. (m)', ['ein', 'einen', 'einem'], 1, 'Masculine Akkusativ: einen.'],
  ['Siehst du ___ Frau dort? (f)', ['die', 'den', 'der'], 0, 'Feminine does not change: die.'],
  ['Das ist ___ Bruder.', ['mein', 'meinen', 'meinem'], 0, 'After sein: Nominativ.'],
  ['Ich liebe ___. (du)', ['du', 'dich', 'dir'], 1, 'Akkusativ of du: dich.'],
  ['Es gibt hier ___ Bahnhof. (m)', ['kein', 'keinen', 'keine'], 1, 'es gibt + Akkusativ: keinen Bahnhof.']] });

L({ id: 'a1-possessiv', lv: 'A1', t: 'Possessivartikel', en: 'My, your, his … – possessive articles',
goal: 'Say whose something is, with the right ending.',
body: `
${T(['Person', 'possessive', 'example'], [['ich', 'mein', 'mein Vater'], ['du', 'dein', 'deine Mutter'], ['er / es', 'sein', 'sein Auto'], ['sie (she)', 'ihr', 'ihr Sohn'],
  ['wir', 'unser', 'unsere Wohnung'], ['ihr', 'euer', 'eure Kinder'], ['sie (they)', 'ihr', 'ihr Haus'], ['Sie (formal)', 'Ihr', 'Ihr Name']])}
<p>The possessive takes the <b>same endings as ein / kein</b> – the ending depends on the <b>noun that follows</b>, not on the owner:</p>
${T(['', 'masculine', 'feminine', 'neuter', 'plural'], [
  ['Nominativ', 'mein Bruder', 'mein<b>e</b> Schwester', 'mein Kind', 'mein<b>e</b> Eltern'],
  ['Akkusativ', A('mein<b>en</b> Bruder'), 'mein<b>e</b> Schwester', 'mein Kind', 'mein<b>e</b> Eltern'],
  ['Dativ', D('mein<b>em</b> Bruder'), D('mein<b>er</b> Schwester'), D('mein<b>em</b> Kind'), D('mein<b>en</b> Eltern')]])}
${X(['Das ist meine Frau.', 'This is my wife.'], ['Wo ist dein Handy?', 'Where is your phone?'], ['Anna besucht ihren Vater.', 'Anna visits her father.'], ['Tom besucht seinen Vater.', 'Tom visits his father.'], ['Wie ist Ihre Telefonnummer?', 'What is your phone number? (formal)'])}
${TIP('<b>euer</b> loses its e when there is an ending: eure Kinder, euren Lehrer, eurem Haus.')}
${WARN('<i>sein</i> or <i>ihr</i> depends on the <b>owner</b>: Anna → <b>ihr</b> Auto, Tom → <b>sein</b> Auto. The ending depends on the <b>thing</b>.')}`,
q: [
  ['Maria ruft ___ Mutter an.', ['seine', 'ihre', 'ihren'], 1, 'Owner Maria → ihr; Mutter is feminine (Akk) → ihre.'],
  ['Hast du ___ Schlüssel gesehen? (m, your)', ['dein', 'deinen', 'deine'], 1, 'Masculine Akkusativ → deinen.'],
  ['Wir besuchen ___ Großeltern. (our)', ['unser', 'unsere', 'unseren'], 1, 'Plural Akkusativ → unsere.'],
  ['Kinder, wo sind ___ Jacken? (your)', ['eure', 'euere', 'euer'], 0, 'euer + e → eure.'],
  ['Herr Weber, ist das ___ Tasche?', ['Ihre', 'ihre', 'deine'], 0, 'Formal Sie → Ihre with capital I.']] });

L({ id: 'a1-plural', lv: 'A1', t: 'Der Plural', en: 'Plural forms of nouns',
goal: 'Know the main plural patterns and the -n in the Dativ plural.',
body: `
<p>German has several plural endings. Learn the plural with every noun – but these patterns help:</p>
${T(['Ending', 'Typical for', 'Examples'], [
  ['-e (often with ¨)', 'many masculine, one-syllable nouns', 'der Tag → die Tage, der Stuhl → die Stühle'],
  ['-(e)n', 'almost all feminine nouns', 'die Frau → die Frauen, die Lampe → die Lampen'],
  ['-er (with ¨ if possible)', 'many neuter one-syllable nouns', 'das Kind → die Kinder, das Buch → die Bücher'],
  ['– (sometimes ¨)', 'masculine/neuter in -er, -el, -en, -chen', 'der Lehrer → die Lehrer, der Vater → die Väter, das Mädchen → die Mädchen'],
  ['-s', 'foreign words, words ending in a vowel', 'das Auto → die Autos, das Handy → die Handys']])}
<p><b>-in</b> words double the n: die Lehrerin → die Lehrerin<b>nen</b>.</p>
<p>In the <b>Dativ plural</b> the noun always gets <b>-n</b> (unless it already ends in -n or -s): mit den Kinder<b>n</b>, in den Häuser<b>n</b>, mit den Autos.</p>
${X(['Ich habe zwei Brüder und drei Schwestern.', 'I have two brothers and three sisters.'], ['Die Häuser hier sind sehr alt.', 'The houses here are very old.'], ['Er spielt mit den Kindern.', 'He plays with the children.'])}
${WARN('The plural article is always <b>die</b> – even for masculine nouns: der Mann → <b>die</b> Männer.')}`,
q: [
  ['die Zeitung → zwei ___', ['Zeitunge', 'Zeitungen', 'Zeitungs'], 1, 'Feminine → -en.'],
  ['das Kind → die ___', ['Kinds', 'Kinde', 'Kinder'], 2, 'das Kind, die Kinder.'],
  ['der Lehrer → die ___', ['Lehrer', 'Lehrern', 'Lehrers'], 0, '-er nouns: no ending.'],
  ['Ich helfe den ___. (die Kinder)', ['Kinder', 'Kindern', 'Kinders'], 1, 'Dativ plural adds -n.'],
  ['die Freundin → die ___', ['Freundins', 'Freundinen', 'Freundinnen'], 2, '-in → -innen.']] });

L({ id: 'a1-modal', lv: 'A1', t: 'Modalverben', en: 'Modal verbs: können, müssen, wollen …',
goal: 'Use modal verbs and put the second verb at the end.',
body: `
${T(['', 'können<br><small>can</small>', 'müssen<br><small>must / have to</small>', 'wollen<br><small>want</small>', 'dürfen<br><small>may / be allowed</small>', 'sollen<br><small>should</small>', 'möchten<br><small>would like</small>'], [
  ['ich', 'kann', 'muss', 'will', 'darf', 'soll', 'möchte'], ['du', 'kannst', 'musst', 'willst', 'darfst', 'sollst', 'möchtest'],
  ['er/sie/es', 'kann', 'muss', 'will', 'darf', 'soll', 'möchte'], ['wir', 'können', 'müssen', 'wollen', 'dürfen', 'sollen', 'möchten'],
  ['ihr', 'könnt', 'müsst', 'wollt', 'dürft', 'sollt', 'möchtet']])}
<p>Note: ich and er/sie/es have <b>no ending</b> and the same form.</p>
${H('The sentence bracket (Satzklammer)')}
<p>The modal verb is in position 2, the second verb goes to the <b>end</b> as an infinitive:</p>
${X(['Ich <b>kann</b> gut <b>schwimmen</b>.', 'I can swim well.'], ['Du <b>musst</b> morgen früh <b>aufstehen</b>.', 'You have to get up early tomorrow.'], ['Hier <b>darf</b> man nicht <b>rauchen</b>.', 'You are not allowed to smoke here.'], ['<b>Möchten</b> Sie etwas <b>trinken</b>?', 'Would you like something to drink?'])}
${WARN('<b>nicht müssen</b> = don’t have to · <b>nicht dürfen</b> = must not! <i>Du musst nicht kommen</i> (it’s optional) – <i>Du darfst nicht kommen</i> (it’s forbidden).')}
${TIP('<b>mögen</b> is used with a noun: <i>Ich mag Pizza.</i> <b>möchten</b> is the polite “I would like”: <i>Ich möchte eine Pizza.</i>')}`,
q: [
  ['Er ___ heute nicht kommen. (können)', ['kannt', 'kann', 'könnt'], 1, 'er kann – no ending.'],
  ['Choose the correct sentence:', ['Ich muss lernen heute.', 'Ich muss heute lernen.', 'Ich lernen muss heute.'], 1, 'The infinitive goes to the end.'],
  ['Morgen ist Sonntag. Du ___ nicht arbeiten.', ['musst', 'darfst', 'willst'], 0, 'nicht müssen = you don’t have to.'],
  ['Im Krankenhaus ___ man nicht laut sein.', ['muss', 'darf', 'möchte'], 1, 'nicht dürfen = not allowed.'],
  ['___ ihr mitkommen? (wollen)', ['Wollt', 'Willt', 'Wollen'], 0, 'ihr wollt.']] });

L({ id: 'a1-trennbar', lv: 'A1', t: 'Trennbare Verben', en: 'Separable verbs: aufstehen, einkaufen, anrufen',
goal: 'Split separable verbs correctly.',
body: `
<p>Many verbs have a prefix that <b>separates</b> and goes to the end of the sentence:</p>
${X(['auf|stehen: Ich <b>stehe</b> um 7 Uhr <b>auf</b>.', 'I get up at 7.'], ['ein|kaufen: Wir <b>kaufen</b> am Samstag <b>ein</b>.', 'We go shopping on Saturday.'], ['an|rufen: <b>Rufst</b> du mich später <b>an</b>?', 'Will you call me later?'], ['fern|sehen: Er <b>sieht</b> jeden Abend <b>fern</b>.', 'He watches TV every evening.'])}
<p><b>Separable prefixes</b> (stressed): ab, an, auf, aus, bei, ein, fest, fort, her, hin, los, mit, nach, vor, weg, weiter, zu, zurück, zusammen, fern.</p>
<p><b>Inseparable prefixes</b> (never separate, not stressed): be-, emp-, ent-, er-, ge-, miss-, ver-, zer- → <i>Ich <b>besuche</b> dich. Ich <b>verstehe</b> das.</i></p>
${H('With a modal verb or in a subordinate clause: together at the end')}
${X(['Ich muss morgen früh <b>aufstehen</b>.', 'I have to get up early tomorrow.'], ['…, weil ich morgen früh <b>aufstehe</b>.', '… because I get up early tomorrow.'])}
${T(['Verb', 'Meaning', 'Example'], [['abholen', 'pick up', 'Ich hole dich ab.'], ['anfangen', 'begin', 'Der Kurs fängt um 9 an.'], ['aufhören', 'stop', 'Hör auf!'], ['aussteigen', 'get off', 'Wir steigen hier aus.'], ['einladen', 'invite', 'Sie lädt uns ein.'], ['mitbringen', 'bring along', 'Was bringst du mit?'], ['zumachen', 'close', 'Mach bitte die Tür zu!']])}
${WARN('<i>Ich aufstehe um 7.</i> ✗ → <i>Ich stehe um 7 auf.</i> ✓')}`,
q: [
  ['Der Film ___ um 20 Uhr ___. (anfangen)', ['anfängt / –', 'fängt / an', 'fangt / an'], 1, 'Der Film fängt um 20 Uhr an.'],
  ['Choose the correct sentence:', ['Ich verstehe das nicht.', 'Ich stehe das nicht ver.', 'Ich verstehe nicht das ver.'], 0, 'ver- is inseparable.'],
  ['Kannst du mich vom Bahnhof ___?', ['holen ab', 'abholen', 'abzuholen'], 1, 'After a modal verb: infinitive together at the end.'],
  ['Wir ___ in Köln ___. (umsteigen)', ['steigen / um', 'umsteigen / –', 'steigt / um'], 0, 'wir steigen … um.'],
  ['___ bitte das Fenster ___! (zumachen, du)', ['Mach / zu', 'Zumach / –', 'Machst / zu'], 0, 'Imperativ: Mach das Fenster zu!']] });

L({ id: 'a1-imperativ', lv: 'A1', t: 'Der Imperativ', en: 'Giving instructions and requests',
goal: 'Form the imperative for du, ihr and Sie.',
body: `
${T(['', 'kommen', 'nehmen', 'fahren', 'aufstehen', 'sein'], [
  ['du', 'Komm!', 'Nimm!', 'Fahr!', 'Steh auf!', 'Sei!'], ['ihr', 'Kommt!', 'Nehmt!', 'Fahrt!', 'Steht auf!', 'Seid!'], ['Sie', 'Kommen Sie!', 'Nehmen Sie!', 'Fahren Sie!', 'Stehen Sie auf!', 'Seien Sie!']])}
<p><b>du-form</b>: take the du-form of the present and remove <b>-st</b> and “du”: du kommst → Komm! The <b>e→i</b> change stays (nimm, gib, lies, iss), but the <b>a→ä</b> change disappears (fahr, schlaf).</p>
<p>Stems in -t/-d keep an -e: <i>Arbeite! Warte!</i></p>
${X(['Komm bitte her!', 'Please come here!'], ['Gib mir mal das Salz!', 'Pass me the salt!'], ['Sei leise!', 'Be quiet!'], ['Macht eure Hausaufgaben!', 'Do your homework! (to several kids)'], ['Rufen Sie mich bitte an.', 'Please call me. (formal)'])}
${TIP('Make it softer with <b>bitte</b>, <b>mal</b> or <b>doch</b>: <i>Komm doch mal vorbei!</i> – Even more polite: <i>Könnten Sie mir bitte helfen?</i>')}`,
q: [
  ['(du, lesen) ___ den Text!', ['Lese', 'Lies', 'Liest'], 1, 'e→ie stays: Lies!'],
  ['(du, fahren) ___ langsam!', ['Fähr', 'Fahr', 'Fährst'], 1, 'a→ä disappears: Fahr!'],
  ['(Sie, warten) ___ bitte hier!', ['Warte Sie', 'Warten Sie', 'Wartet'], 1, 'Sie-form = infinitive + Sie.'],
  ['(ihr, sein) ___ bitte pünktlich!', ['Seid', 'Sind', 'Seiet'], 0, 'ihr → Seid!'],
  ['(du, mitkommen) ___!', ['Mitkomm', 'Komm mit', 'Kommst mit'], 1, 'Separable: Komm mit!']] });

L({ id: 'a1-dativ', lv: 'A1', t: 'Der Dativ', en: 'The dative case – the indirect object',
goal: 'Use dem / der / den and mir / dir … correctly.',
body: `
<p>The <b>Dativ</b> answers <b>Wem?</b> (to/for whom). It is usually the person who receives something.</p>
${X([N('Ich') + ' gebe ' + D('dem Kind') + ' ' + A('einen Apfel') + '.', 'I give the child an apple.'], [N('Sie') + ' schreibt ' + D('ihrer Mutter') + ' ' + A('eine Karte') + '.', 'She writes her mother a card.'])}
${T(['', 'masculine', 'feminine', 'neuter', 'plural'], [
  ['Nominativ', 'der / ein', 'die / eine', 'das / ein', 'die / –'],
  ['Akkusativ', 'den / einen', 'die / eine', 'das / ein', 'die / –'],
  ['Dativ', D('<b>dem / einem</b>'), D('<b>der / einer</b>'), D('<b>dem / einem</b>'), D('<b>den</b> … + n')]])}
${H('Pronouns')}
${T(['', 'ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'sie / Sie'], [['Akk', 'mich', 'dich', 'ihn', 'sie', 'es', 'uns', 'euch', 'sie / Sie'], ['Dat', D('mir'), D('dir'), D('ihm'), D('ihr'), D('ihm'), D('uns'), D('euch'), D('ihnen / Ihnen')]])}
${H('Verbs that always take the Dativ')}
<p>helfen, danken, gefallen, gehören, schmecken, passen, antworten, gratulieren, glauben (a person), fehlen, wehtun, leidtun:</p>
${X(['Kannst du <b>mir</b> helfen?', 'Can you help me?'], ['Das Kleid gefällt <b>mir</b>.', 'I like the dress.'], ['Wem gehört das Fahrrad?', 'Whose bike is this?'], ['Wie geht es <b>dir</b>? – <b>Mir</b> geht es gut.', 'How are you? – I’m fine.'], ['Es tut <b>mir</b> leid.', 'I’m sorry.'])}
${TIP('Word order with two objects: Dativ noun before Akkusativ noun (<i>Ich gebe dem Kind den Ball</i>), but an Akkusativ <b>pronoun</b> comes first (<i>Ich gebe <b>ihn</b> dem Kind</i> / <i>Ich gebe <b>ihn ihm</b></i>).')}
${WARN('<i>Ich helfe dich</i> ✗ → <i>Ich helfe <b>dir</b></i> ✓ – helfen always takes the Dativ.')}`,
q: [
  ['Ich schenke ___ Mutter Blumen. (meine)', ['meine', 'meiner', 'meinem'], 1, 'Feminine Dativ: meiner.'],
  ['Das Auto gehört ___ Lehrer.', ['den', 'dem', 'der'], 1, 'Masculine Dativ: dem.'],
  ['Wie gefällt ___ die Wohnung? (du)', ['dich', 'dir', 'du'], 1, 'gefallen + Dativ: dir.'],
  ['Wir danken ___. (sie, plural)', ['sie', 'ihr', 'ihnen'], 2, 'Dativ of sie (they): ihnen.'],
  ['Er spielt mit den ___. (die Kinder)', ['Kinder', 'Kindern', 'Kindes'], 1, 'Dativ plural: -n.']] });

L({ id: 'a1-praepositionen', lv: 'A1', t: 'Präpositionen: Zeit und Ort', en: 'Prepositions with Akkusativ and Dativ, time and place',
goal: 'Know the prepositions that always take Akkusativ or Dativ, and say when and where.',
body: `
${T(['Always + Akkusativ', 'Always + Dativ'], [
  [A('durch, für, gegen, ohne, um') + '<br><small>(+ bis, entlang)</small>', D('aus, bei, mit, nach, seit, von, zu') + '<br><small>(+ gegenüber, außer, ab)</small>']])}
${X(['Das Geschenk ist <b>für dich</b>.', 'The present is for you.'], ['Wir gehen <b>durch den</b> Park.', 'We walk through the park.'], ['Ich fahre <b>mit dem</b> Bus.', 'I go by bus.'], ['Sie kommt <b>aus der</b> Türkei.', 'She comes from Turkey.'], ['Ich wohne <b>bei meinen</b> Eltern.', 'I live with my parents.'])}
${H('Short forms')}
<p>zu dem = <b>zum</b> · zu der = <b>zur</b> · von dem = <b>vom</b> · bei dem = <b>beim</b> · in dem = <b>im</b> · an dem = <b>am</b> · in das = <b>ins</b></p>
${H('Time')}
${T(['', 'Example'], [['<b>um</b> + time of day', 'um 8 Uhr, um Mitternacht'], ['<b>am</b> + day / part of day / date', 'am Montag, am Morgen, am 3. Mai, am Wochenende'],
  ['<b>im</b> + month / season / year', 'im Juli, im Winter, im Jahr 2020 (or just: 2020)'], ['<b>vor</b> + Dativ = ago', 'vor zwei Jahren, vor einer Woche'],
  ['<b>seit</b> + Dativ = since / for (still true)', 'seit einem Monat, seit 2022'], ['<b>in</b> + Dativ = in (future)', 'in einer Stunde, in drei Tagen'], ['<b>von … bis</b>', 'von 9 bis 17 Uhr']])}
${H('Where to? – nach, zu, in')}
${T(['', 'Example'], [['<b>nach</b> + cities and most countries', 'nach Berlin, nach Spanien, nach Hause (home)'], ['<b>in</b> + countries with article', 'in die Türkei, in die Schweiz, in die USA'],
  ['<b>zu</b> + people, shops, institutions', 'zum Arzt, zur Arbeit, zu meiner Oma'], ['<b>in</b> + buildings you go into', 'ins Kino, in die Schule, ins Büro']])}
<p>Where? <b>zu Hause</b> (at home) · <b>bei</b> + person (bei Anna, beim Arzt) · <b>in</b> + Dativ (in Berlin, in der Schule).</p>
${WARN('<i>Ich gehe nach Hause</i> (going home) but <i>Ich bin zu Hause</i> (at home).')}`,
q: [
  ['Der Kurs beginnt ___ 9 Uhr.', ['am', 'um', 'im'], 1, 'Clock time → um.'],
  ['Ich habe ___ Montag frei.', ['am', 'um', 'im'], 0, 'Days → am.'],
  ['Wir fahren ___ Österreich.', ['in', 'nach', 'zu'], 1, 'Countries without article → nach.'],
  ['Ich gehe heute ___ Arzt.', ['zum', 'nach', 'beim'], 0, 'zu + people/doctor: zum Arzt.'],
  ['Ich wohne ___ drei Jahren in Hamburg.', ['vor', 'seit', 'in'], 1, 'Still true now → seit.'],
  ['Das ist ein Geschenk ___ meinen Bruder.', ['mit', 'für', 'von'], 1, 'für + Akkusativ: für meinen Bruder.']] });
})();
