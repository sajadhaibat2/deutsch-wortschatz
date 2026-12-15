/* Lessons – level A2 */
(function () {
const { X, T, TIP, WARN, H, m, f, n, p, A, D, N } = window.LH;
const L = (o) => window.LESSONS.push(o);

L({ id: 'a2-perfekt-haben', lv: 'A2', t: 'Perfekt mit haben', en: 'Talking about the past (1)',
goal: 'Form the Perfekt – the normal past tense in spoken German.',
body: `
<p>Perfekt = <b>haben</b> (or sein) in position 2 + <b>Partizip II</b> at the end.</p>
${X(['Ich <b>habe</b> gestern Pizza <b>gegessen</b>.', 'I ate pizza yesterday.'], ['<b>Hast</b> du die Hausaufgaben <b>gemacht</b>?', 'Did you do the homework?'])}
${H('How to build the Partizip II')}
${T(['Type', 'Rule', 'Examples'], [
  ['regular verbs', '<b>ge</b> + stem + <b>t</b>', 'machen → gemacht, kaufen → gekauft, lernen → gelernt'],
  ['stem in -t/-d', '<b>ge</b> + stem + <b>et</b>', 'arbeiten → gearbeitet, warten → gewartet'],
  ['irregular verbs', '<b>ge</b> + (changed) stem + <b>en</b>', 'essen → gegessen, trinken → getrunken, schreiben → geschrieben, sehen → gesehen, nehmen → genommen'],
  ['mixed verbs', 'ge + changed stem + t', 'denken → gedacht, bringen → gebracht, kennen → gekannt, wissen → gewusst'],
  ['separable verbs', 'prefix + <b>ge</b> + …', 'einkaufen → ein<b>ge</b>kauft, anrufen → an<b>ge</b>rufen, aufstehen → auf<b>ge</b>standen'],
  ['inseparable (be-, ver-, er- …) and -ieren', '<b>no ge-</b>', 'besuchen → besucht, verstehen → verstanden, telefonieren → telefoniert, studieren → studiert']])}
${X(['Wir haben zwei Stunden gewartet.', 'We waited for two hours.'], ['Sie hat mich gestern angerufen.', 'She called me yesterday.'], ['Ich habe das nicht verstanden.', 'I didn’t understand that.'], ['Er hat in Kairo studiert.', 'He studied in Cairo.'])}
${TIP('Irregular participles must be learned – each verb page in the word list shows the Partizip II.')}
${WARN('<i>Ich habe gekauft ein Auto</i> ✗ → the participle goes to the <b>end</b>: <i>Ich habe ein Auto gekauft</i> ✓')}`,
q: [
  ['Ich habe gestern Fußball ___. (spielen)', ['gespielt', 'gespielen', 'spielt'], 0, 'Regular: ge-spiel-t.'],
  ['Hast du schon ___? (frühstücken)', ['gefrühstückt', 'frühstückt', 'gefrühstücken'], 0, 'frühstücken is regular: gefrühstückt.'],
  ['Wir haben das Museum ___. (besuchen)', ['gebesucht', 'besucht', 'besuchen'], 1, 'be- verbs have no ge-.'],
  ['Er hat mich nicht ___. (anrufen)', ['angeruft', 'geanrufen', 'angerufen'], 2, 'Separable + irregular: an-ge-rufen.'],
  ['Sie hat einen Brief ___. (schreiben)', ['geschreibt', 'geschrieben', 'schrieb'], 1, 'Irregular: geschrieben.']] });

L({ id: 'a2-perfekt-sein', lv: 'A2', t: 'Perfekt mit sein', en: 'Talking about the past (2): sein or haben?',
goal: 'Know which verbs take sein in the Perfekt.',
body: `
<p>Most verbs use <b>haben</b>. These use <b>sein</b>:</p>
${T(['Group', 'Verbs'], [
  ['movement from A to B (without a direct object)', 'gehen, kommen, fahren, fliegen, laufen, rennen, reisen, schwimmen, steigen, umziehen, aussteigen, ankommen'],
  ['change of state', 'werden, aufwachen, einschlafen, sterben, wachsen, aufstehen, passieren, geschehen'],
  ['exceptions', '<b>sein, bleiben</b>']])}
${T(['', 'gehen', 'sein', 'bleiben'], [['ich', 'bin gegangen', 'bin gewesen', 'bin geblieben'], ['du', 'bist gegangen', 'bist gewesen', 'bist geblieben'], ['er/sie/es', 'ist gegangen', 'ist gewesen', 'ist geblieben'], ['wir', 'sind gegangen', 'sind gewesen', 'sind geblieben']])}
${X(['Ich <b>bin</b> nach Berlin <b>gefahren</b>.', 'I went to Berlin.'], ['Wann <b>bist</b> du <b>aufgestanden</b>?', 'When did you get up?'], ['Was <b>ist</b> <b>passiert</b>?', 'What happened?'], ['Wir <b>sind</b> zu Hause <b>geblieben</b>.', 'We stayed at home.'], ['Er <b>ist</b> Arzt <b>geworden</b>.', 'He became a doctor.'])}
${TIP('With a direct object, “fahren” takes haben: <i>Ich <b>habe</b> das Auto in die Garage gefahren.</i> But: <i>Ich <b>bin</b> nach Hause gefahren.</i>')}
${WARN('Not every movement verb takes sein: <i>Ich <b>habe</b> getanzt</i> (no A→B). And sitzen, stehen, liegen take haben in standard German.')}`,
q: [
  ['Wir ___ gestern ins Kino gegangen.', ['haben', 'sind', 'waren'], 1, 'gehen → sein.'],
  ['Ich ___ heute um 6 aufgestanden.', ['habe', 'bin', 'hat'], 1, 'aufstehen = change of state → sein.'],
  ['Er ___ zwei Stunden gearbeitet.', ['ist', 'hat', 'war'], 1, 'arbeiten → haben.'],
  ['Wo ___ du so lange gewesen?', ['hast', 'bist', 'warst'], 1, 'sein → ist/bist gewesen.'],
  ['Mein Opa ___ letztes Jahr gestorben.', ['hat', 'ist', 'wurde'], 1, 'sterben → sein.']] });

L({ id: 'a2-praeteritum-kurz', lv: 'A2', t: 'Präteritum: war, hatte, konnte', en: 'Simple past of sein, haben and modal verbs',
goal: 'Use the short past forms that Germans use even when speaking.',
body: `
<p>With <b>sein, haben</b> and the <b>modal verbs</b> Germans normally use the Präteritum, not the Perfekt – also in speech.</p>
${T(['', 'sein', 'haben', 'können', 'müssen', 'wollen', 'dürfen', 'sollen'], [
  ['ich', 'war', 'hatte', 'konnte', 'musste', 'wollte', 'durfte', 'sollte'], ['du', 'warst', 'hattest', 'konntest', 'musstest', 'wolltest', 'durftest', 'solltest'],
  ['er/sie/es', 'war', 'hatte', 'konnte', 'musste', 'wollte', 'durfte', 'sollte'], ['wir', 'waren', 'hatten', 'konnten', 'mussten', 'wollten', 'durften', 'sollten'],
  ['ihr', 'wart', 'hattet', 'konntet', 'musstet', 'wolltet', 'durftet', 'solltet']])}
<p>Modal verbs lose the umlaut in the past. <b>möchten</b> has no past – use <b>wollte</b>.</p>
${X(['Gestern <b>war</b> ich krank.', 'Yesterday I was ill.'], ['Wir <b>hatten</b> keine Zeit.', 'We had no time.'], ['Ich <b>musste</b> lange warten.', 'I had to wait a long time.'], ['Als Kind <b>konnte</b> er nicht schwimmen.', 'As a child he couldn’t swim.'], ['Ich <b>wollte</b> dich anrufen.', 'I wanted to call you.'])}
${TIP('Spoken German: <b>Perfekt</b> for most verbs + <b>Präteritum</b> for sein, haben, modals (and often: es gab, ich wusste, ich dachte).')}`,
q: [
  ['Letzte Woche ___ ich in Paris. (sein)', ['bin', 'war', 'wäre'], 1, 'sein → war.'],
  ['Wir ___ keine Lust. (haben)', ['hatten', 'haben gehabt', 'hätten'], 0, 'haben → hatten.'],
  ['Ich ___ gestern nicht kommen. (können)', ['könnte', 'konnte', 'kann'], 1, 'Past of können: konnte (no umlaut!). könnte = could (Konjunktiv).'],
  ['Du ___ doch den Arzt anrufen! (sollen)', ['solltest', 'sollst', 'solle'], 0, 'du solltest.'],
  ['Er ___ eigentlich Kaffee. (möchten, past)', ['möchtete', 'wollte', 'mochte'], 1, 'möchten has no past → wollte.']] });

L({ id: 'a2-wechsel', lv: 'A2', t: 'Wechselpräpositionen', en: 'Two-way prepositions: Wo? or Wohin?',
goal: 'Choose Akkusativ or Dativ after in, an, auf …',
body: `
<p>Nine prepositions can take <b>Akkusativ or Dativ</b>: <b>an, auf, hinter, in, neben, über, unter, vor, zwischen</b>.</p>
${T(['Question', 'Meaning', 'Case', 'Example'], [
  ['<b>Wohin?</b>', 'movement to a new place', A('Akkusativ'), 'Ich lege das Buch auf <b>den</b> Tisch.'],
  ['<b>Wo?</b>', 'position, no change of place', D('Dativ'), 'Das Buch liegt auf <b>dem</b> Tisch.']])}
${H('Verb pairs')}
${T(['Wohin? (action, + Akk)', 'Wo? (state, + Dat)'], [
  ['stellen – put (upright)', 'stehen – stand'], ['legen – put (lying)', 'liegen – lie'], ['setzen – sit (someone) down', 'sitzen – sit'], ['hängen (hängte) – hang up', 'hängen (hing) – be hanging'], ['gehen / fahren in …', 'sein / wohnen / arbeiten in …']])}
${X(['Ich stelle die Flasche in <b>den</b> Kühlschrank. → Die Flasche steht im Kühlschrank.', 'I put the bottle in the fridge. → It is in the fridge.'], ['Wir gehen ins Kino. → Wir sind im Kino.', 'We go to the cinema. → We are at the cinema.'], ['Er hängt das Bild an <b>die</b> Wand. → Das Bild hängt an <b>der</b> Wand.', 'He hangs the picture on the wall. → It hangs on the wall.'], ['Setz dich neben <b>mich</b>! → Du sitzt neben <b>mir</b>.', 'Sit next to me! → You are sitting next to me.'])}
${TIP('in + dem = im · in + das = ins · an + dem = am · an + das = ans')}
${WARN('Movement <b>inside</b> one place is Dativ: <i>Wir laufen im Park.</i> (we run around in the park) vs. <i>Wir laufen in den Park.</i> (we run into the park).')}`,
q: [
  ['Ich hänge die Jacke an ___ Haken. (der Haken)', ['den', 'dem', 'der'], 0, 'Wohin? → Akkusativ: an den Haken.'],
  ['Die Jacke hängt an ___ Haken.', ['den', 'dem', 'der'], 1, 'Wo? → Dativ: an dem (am) Haken.'],
  ['Die Kinder spielen ___ Garten.', ['in den', 'im', 'ins'], 1, 'Position → Dativ: im Garten.'],
  ['Stell die Vase auf ___ Tisch!', ['den', 'dem', 'der'], 0, 'stellen = action → Akkusativ.'],
  ['Das Handy liegt unter ___ Bett. (das Bett)', ['das', 'dem', 'den'], 1, 'liegen = position → Dativ: unter dem Bett.']] });

L({ id: 'a2-reflexiv', lv: 'A2', t: 'Reflexive Verben', en: 'Reflexive verbs: sich freuen, sich waschen',
goal: 'Use the reflexive pronoun, in Akkusativ and Dativ.',
body: `
${T(['', 'Akkusativ (sich freuen)', 'Dativ (sich die Hände waschen)'], [
  ['ich', 'ich freue <b>mich</b>', 'ich wasche <b>mir</b> die Hände'], ['du', 'du freust <b>dich</b>', 'du wäschst <b>dir</b> die Hände'], ['er/sie/es', 'er freut <b>sich</b>', 'er wäscht <b>sich</b> die Hände'],
  ['wir', 'wir freuen <b>uns</b>', 'wir waschen <b>uns</b> die Hände'], ['ihr', 'ihr freut <b>euch</b>', 'ihr wascht <b>euch</b> die Hände'], ['sie/Sie', 'sie freuen <b>sich</b>', 'sie waschen <b>sich</b> die Hände']])}
<p>Use the <b>Dativ</b> form (mir, dir) when the sentence <b>already has an Akkusativ object</b> – often body parts or clothes:
<i>Ich putze <b>mir</b> die Zähne. Ich ziehe <b>mir</b> eine Jacke an.</i></p>
<p>Common reflexive verbs: sich freuen (auf/über), sich ärgern, sich interessieren für, sich treffen, sich setzen, sich beeilen, sich ausruhen, sich erinnern an, sich entschuldigen, sich fühlen, sich anziehen, sich vorstellen, sich bedanken, sich verlieben, sich kümmern um.</p>
${X(['Ich interessiere <b>mich</b> für Musik.', 'I am interested in music.'], ['Beeil <b>dich</b>!', 'Hurry up!'], ['Wir treffen <b>uns</b> um acht.', 'We are meeting at eight.'], ['Ich habe <b>mich</b> erkältet.', 'I have caught a cold.'], ['Kannst du <b>dir</b> das vorstellen?', 'Can you imagine that?'])}
${TIP('Perfekt of reflexive verbs always uses haben: <i>Ich habe mich gefreut.</i>')}`,
q: [
  ['Ich freue ___ auf das Wochenende.', ['mir', 'mich', 'sich'], 1, 'No other Akkusativ object → mich.'],
  ['Du musst ___ die Hände waschen.', ['dich', 'dir', 'sich'], 1, 'die Hände is already Akkusativ → dir.'],
  ['Er interessiert ___ für Politik.', ['ihn', 'sich', 'ihm'], 1, 'er/sie/es → sich.'],
  ['Wir haben ___ im Park getroffen.', ['uns', 'sich', 'euch'], 0, 'wir → uns.'],
  ['Zieh ___ eine Jacke an, es ist kalt!', ['dich', 'dir', 'sich'], 1, 'eine Jacke is the Akkusativ object → dir.']] });

L({ id: 'a2-adjektiv', lv: 'A2', t: 'Adjektivdeklination', en: 'Adjective endings: der rote / ein roter / roter',
goal: 'Put the right ending on an adjective before a noun.',
body: `
<p>After a verb, adjectives have <b>no ending</b>: <i>Das Auto ist <b>rot</b>.</i> Before a noun they <b>always</b> have one: <i>das rot<b>e</b> Auto</i>.</p>
${H('1. After der / die / das (and dieser, jeder, welcher)')}
${T(['', 'masc.', 'fem.', 'neut.', 'plural'], [['Nom', 'der rot<b>e</b> Wein', 'die rot<b>e</b> Rose', 'das rot<b>e</b> Auto', 'die rot<b>en</b> Autos'], ['Akk', 'den rot<b>en</b> Wein', 'die rot<b>e</b> Rose', 'das rot<b>e</b> Auto', 'die rot<b>en</b> Autos'], ['Dat', 'dem rot<b>en</b> Wein', 'der rot<b>en</b> Rose', 'dem rot<b>en</b> Auto', 'den rot<b>en</b> Autos'], ['Gen', 'des rot<b>en</b> Weins', 'der rot<b>en</b> Rose', 'des rot<b>en</b> Autos', 'der rot<b>en</b> Autos']])}
<p>→ Only <b>-e</b> (5 places) or <b>-en</b> (everything else).</p>
${H('2. After ein / kein / mein')}
${T(['', 'masc.', 'fem.', 'neut.', 'plural (keine)'], [['Nom', 'ein rot<b>er</b> Wein', 'eine rot<b>e</b> Rose', 'ein rot<b>es</b> Auto', 'keine rot<b>en</b> Autos'], ['Akk', 'einen rot<b>en</b> Wein', 'eine rot<b>e</b> Rose', 'ein rot<b>es</b> Auto', 'keine rot<b>en</b> Autos'], ['Dat', 'einem rot<b>en</b> Wein', 'einer rot<b>en</b> Rose', 'einem rot<b>en</b> Auto', 'keinen rot<b>en</b> Autos']])}
<p>→ Where “ein” doesn’t show the gender (ein = masc. or neut.), the adjective shows it: ein rot<b>er</b> (m), ein rot<b>es</b> (n).</p>
${H('3. No article')}
${T(['', 'masc.', 'fem.', 'neut.', 'plural'], [['Nom', 'rot<b>er</b> Wein', 'frisch<b>e</b> Milch', 'kalt<b>es</b> Wasser', 'rot<b>e</b> Autos'], ['Akk', 'rot<b>en</b> Wein', 'frisch<b>e</b> Milch', 'kalt<b>es</b> Wasser', 'rot<b>e</b> Autos'], ['Dat', 'rot<b>em</b> Wein', 'frisch<b>er</b> Milch', 'kalt<b>em</b> Wasser', 'rot<b>en</b> Autos']])}
<p>→ The adjective takes the ending of the missing article (de<b>r</b> → rot<b>er</b>, de<b>m</b> → rot<b>em</b>).</p>
${X(['Ich suche eine günstig<b>e</b> Wohnung.', 'I am looking for a cheap flat.'], ['Er hat einen neu<b>en</b> Job.', 'He has a new job.'], ['Mit dem neu<b>en</b> Handy bin ich zufrieden.', 'I am happy with the new phone.'], ['Ich trinke gern heiß<b>en</b> Tee.', 'I like drinking hot tea.'])}
${TIP('In the word list, open any noun and choose an adjective from the menu: the site shows all forms with ein, der, kein or no article.')}
${WARN('Special stems: hoch → ein hoh<b>es</b> Haus · teuer → ein teur<b>es</b> Auto · dunkel → ein dunkl<b>es</b> Zimmer. Colours like lila, rosa, orange get no ending in standard German.')}`,
q: [
  ['Das ist ein ___ Haus. (schön)', ['schöne', 'schönes', 'schönen'], 1, 'ein + neuter Nominativ → -es.'],
  ['Ich kaufe den ___ Pullover. (blau)', ['blaue', 'blauen', 'blauer'], 1, 'den … → -en.'],
  ['Wir wohnen in einer ___ Stadt. (klein)', ['kleine', 'kleinen', 'kleiner'], 1, 'Dativ after einer → -en.'],
  ['Ich trinke ___ Kaffee. (schwarz, no article)', ['schwarze', 'schwarzen', 'schwarzer'], 1, 'Akk masc. without article: den → schwarzen.'],
  ['Die ___ Kinder spielen. (klein)', ['kleine', 'kleinen', 'kleiner'], 1, 'Plural after die → -en.']] });

L({ id: 'a2-komparativ', lv: 'A2', t: 'Komparativ und Superlativ', en: 'Comparing: bigger, the biggest',
goal: 'Compare things with als and wie.',
body: `
${T(['Positiv', 'Komparativ', 'Superlativ'], [['schnell', 'schnell<b>er</b>', 'am schnell<b>sten</b>'], ['alt', '<b>ä</b>lt<b>er</b>', 'am <b>ä</b>lt<b>esten</b>'], ['groß', 'gr<b>ö</b>ß<b>er</b>', 'am gr<b>ö</b>ß<b>ten</b>'], ['jung', 'j<b>ü</b>ng<b>er</b>', 'am j<b>ü</b>ng<b>sten</b>'], ['teuer', 'teur<b>er</b>', 'am teuer<b>sten</b>']])}
${T(['Irregular', 'Komparativ', 'Superlativ'], [['gut', 'besser', 'am besten'], ['viel', 'mehr', 'am meisten'], ['gern', 'lieber', 'am liebsten'], ['hoch', 'höher', 'am höchsten'], ['nah', 'näher', 'am nächsten']])}
<p>Many short adjectives get an umlaut: alt, arm, groß, jung, kalt, klug, kurz, lang, warm, stark, gesund. Adjectives ending in -t, -d, -s, -ß, -z add <b>-esten</b>: am ältesten, am kürzesten.</p>
${H('als and wie')}
${X(['Berlin ist größer <b>als</b> München.', 'Berlin is bigger than Munich. (different → als)'], ['Mein Bruder ist so groß <b>wie</b> ich.', 'My brother is as tall as me. (same → so … wie)'], ['Ich trinke lieber Tee als Kaffee.', 'I prefer tea to coffee.'], ['Am liebsten esse ich Reis.', 'I like rice best.'])}
<p>Before a noun the comparative and superlative get normal adjective endings: <i>ein schneller<b>es</b> Auto, der schnellst<b>e</b> Zug, die besten Freunde</i>.</p>
${WARN('<i>besser wie</i> ✗ (colloquial) → <i>besser <b>als</b></i> ✓ · <i>mehr besser</i> ✗ → just <i>besser</i>.')}`,
q: [
  ['Im Sommer ist es ___ als im Winter. (warm)', ['warmer', 'wärmer', 'am wärmsten'], 1, 'warm → wärmer.'],
  ['Anna ist so alt ___ Tom.', ['als', 'wie', 'wenn'], 1, 'Equal → so … wie.'],
  ['Pizza esse ich ___ als Pasta. (gern)', ['gerner', 'lieber', 'mehr gern'], 1, 'gern → lieber.'],
  ['Das ist der ___ Tag des Jahres. (kurz)', ['kürzeste', 'kurzeste', 'kürzester'], 0, 'der + superlative + e: der kürzeste Tag.'],
  ['Wer läuft ___? (schnell, superlative)', ['am schnellsten', 'am schneller', 'schnellste'], 0, 'After a verb: am …sten.']] });

L({ id: 'a2-konjunktionen', lv: 'A2', t: 'Hauptsätze verbinden', en: 'Connecting main clauses: und, aber, denn, deshalb, trotzdem',
goal: 'Join two sentences without changing – or with changing – the word order.',
body: `
${H('Position 0: the word order does NOT change')}
<p><b>und, aber, oder, denn, sondern</b> (remember: <b>ADUSO</b>):</p>
${X(['Ich bin müde, <b>aber</b> ich lerne noch.', 'I am tired, but I am still studying.'], ['Er bleibt zu Hause, <b>denn</b> er ist krank.', 'He stays at home because he is ill.'], ['Das ist nicht rot, <b>sondern</b> orange.', 'That is not red but orange (correction after nicht/kein).'])}
${H('Position 1: the verb comes right after the connector')}
<p><b>deshalb / deswegen / darum</b> (therefore), <b>trotzdem</b> (nevertheless), <b>dann / danach</b> (then), <b>außerdem</b> (also), <b>sonst</b> (otherwise), <b>also</b> (so):</p>
${X(['Es regnet, <b>deshalb nehme</b> ich den Bus.', 'It is raining, so I take the bus.'], ['Ich bin müde, <b>trotzdem gehe</b> ich zur Party.', 'I am tired, but I still go to the party.'], ['Zuerst frühstücke ich, <b>dann dusche</b> ich.', 'First I have breakfast, then I shower.'], ['Beeil dich, <b>sonst verpassen</b> wir den Zug!', 'Hurry, otherwise we will miss the train!'])}
${T(['Position 0', 'Position 1', 'Position 2', 'rest'], [['denn', 'ich', '<b>bin</b>', 'krank.'], ['', 'deshalb', '<b>bleibe</b>', 'ich zu Hause.']])}
${WARN('<i>denn</i> and <i>weil</i> both mean “because”, but <b>weil</b> sends the verb to the end (next lesson): <i>…, weil ich krank <b>bin</b>.</i>')}`,
q: [
  ['Ich habe Hunger, ___ ich esse jetzt.', ['deshalb', 'und', 'trotzdem'], 1, '“und” keeps normal order: ich esse. (deshalb would need: deshalb esse ich.)'],
  ['Es ist kalt, deshalb ___ eine Jacke.', ['ich ziehe', 'ziehe ich', 'ich anziehe'], 1, 'After deshalb: verb first.'],
  ['Er ist nicht Lehrer, ___ Arzt.', ['aber', 'sondern', 'oder'], 1, 'Correction after nicht → sondern.'],
  ['Ich komme nicht, ___ ich habe keine Zeit.', ['denn', 'deshalb', 'trotzdem'], 0, 'denn + normal order = because.'],
  ['Das Wetter ist schlecht. ___ gehen wir spazieren.', ['Aber', 'Trotzdem', 'Denn'], 1, 'Trotzdem + verb: Trotzdem gehen wir …']] });

L({ id: 'a2-nebensatz', lv: 'A2', t: 'Nebensätze: weil, dass, wenn, ob', en: 'Subordinate clauses – the verb goes to the end',
goal: 'Build subordinate clauses with the verb at the end.',
body: `
<p>After <b>weil</b> (because), <b>dass</b> (that), <b>wenn</b> (if/when), <b>ob</b> (whether), <b>obwohl</b> (although) and question words in indirect questions, the conjugated verb goes to the <b>end</b>.</p>
${X(['Ich lerne Deutsch, weil ich in Deutschland <b>arbeite</b>.', 'I learn German because I work in Germany.'], ['Ich glaube, dass er recht <b>hat</b>.', 'I think that he is right.'], ['Wenn du Zeit <b>hast</b>, ruf mich an.', 'If you have time, call me.'], ['Weißt du, ob der Laden heute offen <b>ist</b>?', 'Do you know whether the shop is open today?'], ['Kannst du mir sagen, wo der Bahnhof <b>ist</b>?', 'Can you tell me where the station is?'], ['Er geht zur Arbeit, obwohl er krank <b>ist</b>.', 'He goes to work although he is ill.'])}
${H('Special cases at the end')}
${T(['Type', 'Example'], [['separable verb – together', '…, weil ich um 6 Uhr <b>aufstehe</b>.'], ['modal verb – last', '…, weil ich heute <b>arbeiten muss</b>.'], ['Perfekt – helper last', '…, weil ich lange <b>gearbeitet habe</b>.']])}
${H('Nebensatz first → main clause starts with the verb')}
${X(['<b>Wenn</b> es regnet, <b>bleibe</b> ich zu Hause.', 'If it rains, I stay at home.'], ['<b>Weil</b> ich krank war, <b>konnte</b> ich nicht kommen.', 'Because I was ill, I couldn’t come.'])}
<p>The whole subordinate clause counts as position 1 – so the verb of the main clause comes next (position 2).</p>
${TIP('Always put a comma before weil, dass, wenn, ob, obwohl.')}
${WARN('In speech you hear “weil ich bin müde” – but in exams and writing: <i>weil ich müde <b>bin</b></i>.')}`,
q: [
  ['Ich bleibe zu Hause, weil ich krank ___.', ['bin', 'ist', 'sein'], 0, 'weil → verb at the end: … krank bin.'],
  ['Choose the correct sentence:', ['Ich weiß, dass er kommt morgen.', 'Ich weiß, dass er morgen kommt.', 'Ich weiß, dass kommt er morgen.'], 1, 'Verb at the end.'],
  ['Wenn ich Zeit habe, ___ ich dich.', ['ich besuche', 'besuche', 'besuche ich'], 2, 'Nebensatz first → verb, then subject.'],
  ['Weißt du, ___ sie verheiratet ist?', ['dass', 'ob', 'wenn'], 1, 'Yes/no question in indirect form → ob.'],
  ['…, weil ich heute früh ___.', ['aufstehen muss', 'muss aufstehen', 'aufstehe muss'], 0, 'Modal verb goes last: aufstehen muss.']] });

L({ id: 'a2-zeit-adverbien', lv: 'A2', t: 'Zeitangaben und Häufigkeit', en: 'Time expressions and how often',
goal: 'Talk about when and how often something happens.',
body: `
${T(['How often?', 'Meaning'], [['immer', 'always'], ['fast immer / meistens', 'almost always / mostly'], ['oft / häufig', 'often'], ['manchmal', 'sometimes'], ['selten', 'rarely'], ['nie', 'never'],
  ['jeden Tag / jede Woche / jedes Jahr', 'every day / week / year (Akkusativ!)'], ['montags, abends, morgens', 'on Mondays, in the evenings, in the mornings']])}
${T(['When?', 'Examples'], [['heute, morgen, übermorgen', 'today, tomorrow, the day after tomorrow'], ['gestern, vorgestern', 'yesterday, the day before yesterday'], ['heute Morgen, morgen früh, gestern Abend', 'this morning, tomorrow morning, last night'],
  ['letzte Woche, nächstes Jahr', 'last week, next year (Akkusativ, no preposition)'], ['vor einer Stunde / in einer Stunde', 'an hour ago / in an hour'], ['bald, später, sofort, gleich', 'soon, later, immediately, in a moment']])}
${X(['Ich gehe <b>zweimal pro Woche</b> ins Fitnessstudio.', 'I go to the gym twice a week.'], ['<b>Nächsten Monat</b> ziehen wir um.', 'Next month we are moving.'], ['Ich habe ihn <b>vor drei Tagen</b> gesehen.', 'I saw him three days ago.'], ['Sie kommt <b>nie</b> pünktlich.', 'She is never on time.'])}
${TIP('Word order in the middle of a sentence: time before place – <i>Ich fahre <b>morgen</b> <b>nach Berlin</b>.</i>')}
${WARN('<i>morgen</i> = tomorrow, <i>der Morgen</i> = the morning. “Tomorrow morning” = <i>morgen früh</i>.')}`,
q: [
  ['Ich habe ___ Woche Urlaub. (next)', ['nächste', 'nächsten', 'in nächster'], 0, 'Akkusativ without preposition: nächste Woche (feminine).'],
  ['Er war ___ zwei Jahren in Spanien. (ago)', ['seit', 'vor', 'in'], 1, 'vor + Dativ = ago.'],
  ['Wir treffen uns ___ Abend. (tomorrow evening)', ['morgen', 'am morgen', 'morgens'], 0, 'morgen Abend.'],
  ['Ich trinke ___ Kaffee – nur Tee.', ['manchmal', 'nie', 'oft'], 1, 'nie = never.'],
  ['Ich fahre ___ Monat nach Hause. (every)', ['jeden', 'jede', 'jedes'], 0, 'der Monat → jeden Monat (Akk).']] });
})();
