/* Lessons – level B1 */
(function () {
const { X, T, TIP, WARN, H, m, f, n, p, A, D, G, N } = window.LH;
const L = (o) => window.LESSONS.push(o);

L({ id: 'b1-praeteritum', lv: 'B1', t: 'Präteritum', en: 'The simple past for telling stories',
goal: 'Form and recognise the Präteritum of regular and irregular verbs.',
body: `
<p>The Präteritum is the past tense of <b>written</b> German: stories, news, reports. In speech Germans mostly use the Perfekt.</p>
${T(['', 'regular: machen', 'irregular: gehen', 'irregular: kommen', 'mixed: denken'], [
  ['ich', 'mach<b>te</b>', 'ging', 'kam', 'dach<b>te</b>'], ['du', 'mach<b>test</b>', 'ging<b>st</b>', 'kam<b>st</b>', 'dach<b>test</b>'], ['er/sie/es', 'mach<b>te</b>', 'ging', 'kam', 'dach<b>te</b>'],
  ['wir', 'mach<b>ten</b>', 'ging<b>en</b>', 'kam<b>en</b>', 'dach<b>ten</b>'], ['ihr', 'mach<b>tet</b>', 'ging<b>t</b>', 'kam<b>t</b>', 'dach<b>tet</b>'], ['sie/Sie', 'mach<b>ten</b>', 'ging<b>en</b>', 'kam<b>en</b>', 'dach<b>ten</b>']])}
<p><b>Regular</b>: stem + <b>-te</b> (stems in -t/-d: arbeit<b>e</b>te, red<b>e</b>te). <b>Irregular</b>: new stem, ich/er have <b>no ending</b>. <b>Mixed</b>: new stem + -te (bringen → brachte, kennen → kannte, wissen → wusste, nennen → nannte).</p>
${T(['Infinitiv', 'Präteritum', 'Partizip II'], [['sein', 'war', 'gewesen'], ['haben', 'hatte', 'gehabt'], ['werden', 'wurde', 'geworden'], ['geben', 'gab', 'gegeben'], ['sehen', 'sah', 'gesehen'], ['finden', 'fand', 'gefunden'],
  ['nehmen', 'nahm', 'genommen'], ['fahren', 'fuhr', 'gefahren'], ['schreiben', 'schrieb', 'geschrieben'], ['bleiben', 'blieb', 'geblieben'], ['stehen', 'stand', 'gestanden'], ['sitzen', 'saß', 'gesessen'], ['lesen', 'las', 'gelesen'], ['sprechen', 'sprach', 'gesprochen']])}
${X(['Es <b>war</b> einmal ein König.', 'Once upon a time there was a king.'], ['Sie <b>stand</b> auf und <b>ging</b> zum Fenster.', 'She got up and went to the window.'], ['Wir <b>wohnten</b> damals in Leipzig.', 'At that time we lived in Leipzig.'], ['Er <b>rief</b> sofort die Polizei <b>an</b>.', 'He called the police immediately.'])}
${TIP('Separable verbs split in the Präteritum too: <i>Der Zug <b>kam</b> pünktlich <b>an</b>.</i>')}`,
q: [
  ['Gestern ___ ich lange. (arbeiten)', ['arbeitete', 'arbeitet', 'arbeitte'], 0, 'Stem in -t → -ete.'],
  ['Er ___ mir einen Brief. (schreiben)', ['schreibte', 'schrieb', 'schriebte'], 1, 'Irregular: schrieb.'],
  ['Wir ___ den ganzen Tag im Bett. (bleiben)', ['bliebten', 'blieben', 'bleibten'], 1, 'Irregular stem blieb + en.'],
  ['Ich ___ nicht, dass du hier bist. (wissen)', ['wisste', 'wusste', 'weißte'], 1, 'Mixed verb: wusste.'],
  ['Der Film ___ um 20 Uhr ___. (anfangen)', ['fing / an', 'anfing / –', 'fangte / an'], 0, 'fangen → fing; separable: fing … an.']] });

L({ id: 'b1-plusquam', lv: 'B1', t: 'Plusquamperfekt & Temporalsätze', en: 'Past perfect and als / wenn / nachdem / bevor / während',
goal: 'Show which past action came first and use the time conjunctions correctly.',
body: `
<p><b>Plusquamperfekt</b> = <b>hatte / war</b> + Partizip II. It describes something that happened <b>before</b> another past event.</p>
${X(['Als ich ankam, <b>war</b> der Zug schon <b>abgefahren</b>.', 'When I arrived, the train had already left.'], ['Ich <b>hatte</b> das Buch schon <b>gelesen</b>.', 'I had already read the book.'])}
${H('Time conjunctions (verb at the end)')}
${T(['Conjunction', 'Use', 'Example'], [
  ['<b>als</b>', 'one single event in the past', 'Als ich ein Kind war, wohnten wir in Bonn.'],
  ['<b>wenn</b>', 'repeated in the past (= whenever) / present / future', 'Wenn ich Oma besuchte, backte sie Kuchen. Wenn ich fertig bin, rufe ich dich an.'],
  ['<b>nachdem</b>', 'after – with tense shift: nachdem-clause one step further back', 'Nachdem ich gegessen hatte, ging ich spazieren. / Nachdem ich gegessen habe, gehe ich spazieren.'],
  ['<b>bevor</b>', 'before', 'Bevor du gehst, mach das Licht aus.'],
  ['<b>während</b>', 'while (at the same time)', 'Während ich koche, hört er Musik.'],
  ['<b>seit(dem)</b>', 'since (still true)', 'Seitdem ich Sport mache, fühle ich mich besser.'],
  ['<b>bis</b>', 'until', 'Ich warte, bis du kommst.'],
  ['<b>sobald</b>', 'as soon as', 'Sobald ich etwas weiß, melde ich mich.']])}
${WARN('<i>Wenn ich gestern nach Hause kam …</i> ✗ – one event in the past is always <b>als</b>: <i>Als ich gestern nach Hause kam …</i> ✓')}
${TIP('Tense pairs with nachdem: Plusquamperfekt → Präteritum/Perfekt; Perfekt → Präsens.')}`,
q: [
  ['___ ich 18 war, machte ich den Führerschein.', ['Wenn', 'Als', 'Wann'], 1, 'Single event in the past → als.'],
  ['___ es regnete, blieben wir immer zu Hause.', ['Als', 'Wenn', 'Nachdem'], 1, 'Repeated (immer) → wenn.'],
  ['Nachdem er die Prüfung ___, feierte er.', ['bestand', 'bestanden hatte', 'besteht'], 1, 'nachdem → Plusquamperfekt before the Präteritum.'],
  ['___ du schlafen gehst, putz dir die Zähne!', ['Bevor', 'Nachdem', 'Seitdem'], 0, 'bevor = before.'],
  ['Ich warte hier, ___ du zurückkommst.', ['bis', 'als', 'während'], 0, 'bis = until.']] });

L({ id: 'b1-futur', lv: 'B1', t: 'Futur I und die drei werden', en: 'The future tense and the three uses of werden',
goal: 'Talk about the future and know the three meanings of werden.',
body: `
<p><b>Futur I</b> = werden + infinitive at the end. Very often Germans just use the <b>present tense + a time word</b>: <i>Morgen fahre ich nach Hause.</i></p>
${T(['', 'werden'], [['ich', 'werde'], ['du', 'wirst'], ['er/sie/es', 'wird'], ['wir', 'werden'], ['ihr', 'werdet'], ['sie/Sie', 'werden']])}
${H('Futur I is used for')}
${X(['Ich <b>werde</b> nächstes Jahr in Rente <b>gehen</b>.', 'Plans / predictions: I will retire next year.'], ['Es <b>wird</b> morgen <b>regnen</b>.', 'Forecast: It will rain tomorrow.'], ['Ich <b>werde</b> das nie wieder <b>machen</b>!', 'Promises / decisions: I will never do that again!'], ['Er <b>wird</b> wohl krank <b>sein</b>.', 'Assumptions about now: He is probably ill.'])}
${H('The three werden')}
${T(['Type', 'Structure', 'Example'], [
  ['Vollverb (become)', 'werden + noun/adjective', 'Er <b>wird</b> Lehrer. Es <b>wird</b> kalt.'],
  ['Futur', 'werden + Infinitiv', 'Er <b>wird</b> morgen <b>kommen</b>.'],
  ['Passiv', 'werden + Partizip II', 'Das Haus <b>wird</b> <b>gebaut</b>.']])}
${WARN('<i>Ich will morgen kommen</i> = I <b>want</b> to come tomorrow – not “I will”. The future is <b>werden</b>.')}`,
q: [
  ['Morgen ___ es schneien.', ['will', 'wird', 'werdet'], 1, 'Forecast → wird + Infinitiv.'],
  ['Du ___ das schaffen, da bin ich sicher.', ['wirst', 'wird', 'willst'], 0, 'du wirst.'],
  ['“Er wird Arzt.” – which werden?', ['Futur', 'Vollverb (become)', 'Passiv'], 1, 'werden + noun = become.'],
  ['“Die Brücke wird repariert.” – which werden?', ['Futur', 'Vollverb', 'Passiv'], 2, 'werden + Partizip II = Passiv.'],
  ['Sie geht nicht ans Telefon. Sie ___ wohl schlafen.', ['wird', 'will', 'wurde'], 0, 'Assumption: wird wohl …']] });

L({ id: 'b1-konj2', lv: 'B1', t: 'Konjunktiv II (Gegenwart)', en: 'Would, could: wishes, polite requests, unreal conditions',
goal: 'Use würde, hätte, wäre, könnte for wishes, advice and “if” sentences.',
body: `
${T(['', 'würde + Inf.', 'sein', 'haben', 'können', 'müssen', 'sollen'], [
  ['ich', 'würde gehen', 'wäre', 'hätte', 'könnte', 'müsste', 'sollte'], ['du', 'würdest gehen', 'wärst', 'hättest', 'könntest', 'müsstest', 'solltest'],
  ['er/sie/es', 'würde gehen', 'wäre', 'hätte', 'könnte', 'müsste', 'sollte'], ['wir', 'würden gehen', 'wären', 'hätten', 'könnten', 'müssten', 'sollten']])}
<p>For most verbs use <b>würde + infinitive</b>. Use the special forms for sein, haben and modal verbs (and in writing for a few others: ginge, käme, wüsste, gäbe).</p>
${H('Uses')}
${X(['<b>Könnten</b> Sie mir bitte helfen?', 'Polite request: Could you help me, please?'], ['Ich <b>hätte</b> gern einen Kaffee.', 'Ordering: I would like a coffee.'], ['Du <b>solltest</b> mehr schlafen.', 'Advice: You should sleep more.'], ['An deiner Stelle <b>würde</b> ich das Angebot <b>annehmen</b>.', 'Advice: If I were you, I would accept the offer.'], ['Ich <b>wäre</b> jetzt gern am Strand.', 'Wish: I wish I were at the beach now.'], ['Wenn ich doch mehr Zeit <b>hätte</b>!', 'Wish: If only I had more time!'])}
${H('Unreal conditions (now)')}
${X(['Wenn ich reich <b>wäre</b>, <b>würde</b> ich um die Welt <b>reisen</b>.', 'If I were rich, I would travel around the world.'], ['Wenn du früher <b>aufstehen würdest</b>, <b>wärst</b> du nicht immer zu spät.', 'If you got up earlier, you wouldn’t always be late.'])}
${WARN('<i>Wenn ich würde Zeit haben …</i> ✗ → <i>Wenn ich Zeit <b>hätte</b> …</i> ✓ (use hätte/wäre, not würde haben/sein).')}`,
q: [
  ['___ Sie mir das Salz geben? (polite)', ['Können', 'Könnten', 'Konnten'], 1, 'Polite request: Könnten Sie …?'],
  ['Wenn ich Zeit ___, würde ich mitkommen.', ['habe', 'hätte', 'hatte'], 1, 'Unreal → hätte.'],
  ['Ich ___ gern Ärztin. (sein)', ['wäre', 'war', 'würde'], 0, 'Wish with sein → wäre.'],
  ['Du ___ zum Arzt gehen. (advice)', ['solltest', 'sollst', 'solltet'], 0, 'Advice: du solltest.'],
  ['Wenn es nicht regnen ___, gingen wir spazieren.', ['würde', 'wird', 'wäre'], 0, 'würde + Infinitiv in the wenn-clause.']] });

L({ id: 'b1-relativ', lv: 'B1', t: 'Relativsätze', en: 'Relative clauses: der Mann, der … / die Frau, der …',
goal: 'Describe people and things with relative clauses.',
body: `
<p>A relative clause gives more information about a noun. The verb goes to the <b>end</b>. The relative pronoun takes its <b>gender/number from the noun</b> and its <b>case from its job in the relative clause</b>.</p>
${T(['', 'masc.', 'fem.', 'neut.', 'plural'], [['Nominativ', 'der', 'die', 'das', 'die'], ['Akkusativ', A('den'), 'die', 'das', 'die'], ['Dativ', D('dem'), D('der'), D('dem'), D('<b>denen</b>')], ['Genitiv', '<b>dessen</b>', '<b>deren</b>', '<b>dessen</b>', '<b>deren</b>']])}
${X(['Das ist der Mann, <b>der</b> neben mir wohnt.', 'Nom – he lives next to me.'], ['Das ist der Mann, <b>den</b> ich gestern gesehen habe.', 'Akk – I saw him.'], ['Das ist der Mann, <b>dem</b> ich geholfen habe.', 'Dat – I helped him (helfen + Dat).'], ['Die Kinder, <b>denen</b> ich Deutsch beibringe, sind toll.', 'Dat plural.'], ['Das ist die Frau, <b>deren</b> Sohn in meiner Klasse ist.', 'Gen – her son.'])}
${H('With prepositions')}
${X(['Der Freund, <b>mit dem</b> ich in Urlaub fahre, heißt Ali.', 'The friend I am going on holiday with …'], ['Die Stadt, <b>in der</b> ich wohne, ist klein.', 'The town I live in is small.'], ['Das Thema, <b>für das</b> ich mich interessiere, …', 'The topic I am interested in …'])}
<p><b>wo</b> can replace “in dem / in der” for places: <i>die Stadt, wo ich wohne</i>. <b>was</b> is used after alles, etwas, nichts, das and superlatives: <i>Das ist alles, <b>was</b> ich weiß. Das Beste, <b>was</b> du tun kannst …</i></p>
${WARN('The preposition always comes <b>before</b> the relative pronoun: <i>die Frau, mit der ich spreche</i> (not “die Frau, der ich mit spreche”).')}`,
q: [
  ['Der Film, ___ wir gesehen haben, war lang.', ['der', 'den', 'dem'], 1, 'sehen + Akk, masculine → den.'],
  ['Die Frau, ___ ich geholfen habe, ist meine Nachbarin.', ['die', 'der', 'den'], 1, 'helfen + Dat, feminine → der.'],
  ['Die Leute, mit ___ ich arbeite, sind nett.', ['die', 'denen', 'deren'], 1, 'mit + Dat plural → denen.'],
  ['Der Mann, ___ Auto kaputt ist, wartet auf den Bus.', ['der', 'dessen', 'deren'], 1, 'Genitiv masculine → dessen.'],
  ['Das ist alles, ___ ich habe.', ['das', 'was', 'wo'], 1, 'After alles → was.']] });

L({ id: 'b1-passiv', lv: 'B1', t: 'Passiv (Präsens und Präteritum)', en: 'The passive voice',
goal: 'Say what is done, without (or with) saying who does it.',
body: `
<p>Passiv = <b>werden</b> + <b>Partizip II</b>. The focus is on the <b>action</b>, not on the person.</p>
${T(['Tense', 'Structure', 'Example'], [['Präsens', 'wird + Partizip II', 'Das Auto <b>wird</b> <b>repariert</b>.'], ['Präteritum', 'wurde + Partizip II', 'Das Auto <b>wurde</b> <b>repariert</b>.'], ['with modal verb', 'modal + Partizip II + werden', 'Das Auto <b>muss</b> <b>repariert werden</b>.']])}
${H('Active → passive')}
${X(['Aktiv: Der Mechaniker repariert <b>das Auto</b>.', 'The mechanic repairs the car.'], ['Passiv: <b>Das Auto</b> wird (vom Mechaniker) repariert.', 'The car is (being) repaired (by the mechanic).'])}
<p>The <b>Akkusativ object</b> becomes the subject. The doer is added with <b>von + Dativ</b> (person) or <b>durch</b> (cause/means) – but usually left out.</p>
${X(['In Deutschland <b>wird</b> viel Brot <b>gegessen</b>.', 'A lot of bread is eaten in Germany.'], ['Das Rathaus <b>wurde</b> 1890 <b>gebaut</b>.', 'The town hall was built in 1890.'], ['Die Rechnung <b>muss</b> bis Freitag <b>bezahlt werden</b>.', 'The bill must be paid by Friday.'], ['Hier <b>wird</b> nicht <b>geraucht</b>!', 'No smoking here! (passive without subject)'])}
${TIP('Instructions and recipes often use the passive: <i>Die Zwiebeln werden geschnitten.</i>')}`,
q: [
  ['Der Brief ___ morgen geschickt.', ['wird', 'ist', 'hat'], 0, 'Passiv Präsens: wird + Partizip II.'],
  ['Die Fenster ___ gestern geputzt.', ['werden', 'wurden', 'wurde'], 1, 'Plural, Präteritum → wurden.'],
  ['Das Formular muss ___.', ['ausgefüllt werden', 'werden ausgefüllt', 'ausgefüllt wird'], 0, 'Modal + Partizip II + werden.'],
  ['Amerika wurde 1492 ___ Kolumbus entdeckt.', ['durch', 'von', 'mit'], 1, 'Person → von.'],
  ['Active → passive: “Man baut hier ein Haus.”', ['Hier wird ein Haus gebaut.', 'Hier wurde ein Haus bauen.', 'Hier ist ein Haus gebaut.'], 0, 'Präsens passive: wird gebaut.']] });

L({ id: 'b1-infinitiv-zu', lv: 'B1', t: 'Infinitiv mit zu, um … zu, damit', en: 'Infinitive clauses and purpose',
goal: 'Use zu + infinitive and express purpose with um … zu / damit.',
body: `
<p>Many verbs and expressions are followed by <b>zu + infinitive</b> at the end:</p>
${X(['Ich <b>versuche</b>, pünktlich <b>zu</b> sein.', 'I try to be on time.'], ['Er hat <b>vergessen</b>, mich an<b>zu</b>rufen.', 'He forgot to call me. (separable: an-zu-rufen)'], ['<b>Es ist wichtig</b>, viel Wasser <b>zu</b> trinken.', 'It is important to drink a lot of water.'], ['Hast du <b>Lust</b>, ins Kino <b>zu</b> gehen?', 'Do you feel like going to the cinema?'])}
<p>Typical: anfangen, aufhören, beginnen, versuchen, vergessen, vorhaben, hoffen, planen, sich freuen, Zeit/Lust/Angst haben, es ist schön/wichtig/schwer.</p>
<p><b>No zu</b> after modal verbs, werden, lassen, and gehen/sehen/hören/bleiben + infinitive: <i>Ich gehe einkaufen. Ich höre ihn singen.</i></p>
${H('Purpose: um … zu or damit')}
${T(['', 'when', 'Example'], [['<b>um … zu</b>', 'same subject in both parts', 'Ich lerne Deutsch, <b>um</b> in Deutschland <b>zu</b> arbeiten.'], ['<b>damit</b>', 'different subjects (also possible with same subject)', 'Ich spreche langsam, <b>damit</b> du mich <b>verstehst</b>.']])}
${H('ohne … zu, (an)statt … zu')}
${X(['Er ging, <b>ohne</b> sich <b>zu</b> verabschieden.', 'He left without saying goodbye.'], ['<b>Statt</b> zu lernen, sieht er fern.', 'Instead of studying, he watches TV.'])}
${WARN('<i>Ich lerne Deutsch für arbeiten</i> ✗ → <i>Ich lerne Deutsch, <b>um</b> zu arbeiten</i> ✓')}`,
q: [
  ['Ich habe keine Zeit, das Buch ___.', ['lesen', 'zu lesen', 'zum lesen'], 1, 'Zeit haben + zu + Infinitiv.'],
  ['Vergiss nicht, die Tür ___!', ['zuzumachen', 'zu zumachen', 'zumachen zu'], 0, 'Separable: zu goes between prefix and verb → zuzumachen.'],
  ['Ich spare Geld, ___ ich ein Auto kaufen kann.', ['um', 'damit', 'ohne'], 1, 'Different structure (subject + verb at end) → damit.'],
  ['Sie fährt nach Berlin, ___ ihre Freundin zu besuchen.', ['um', 'damit', 'statt'], 0, 'Same subject + zu → um … zu.'],
  ['Ich muss morgen früh ___.', ['aufstehen', 'aufzustehen', 'zu aufstehen'], 0, 'No zu after modal verbs.']] });

L({ id: 'b1-genitiv', lv: 'B1', t: 'Der Genitiv', en: 'The genitive case: des Mannes, der Frau',
goal: 'Express possession with the Genitiv and use Genitiv prepositions.',
body: `
${T(['', 'masc.', 'fem.', 'neut.', 'plural'], [['Genitiv', G('des / eines') + ' Mann<b>es</b>', G('der / einer') + ' Frau', G('des / eines') + ' Kind<b>es</b>', G('der') + ' Kinder']])}
<p>Masculine and neuter nouns add <b>-s</b> or <b>-es</b> (one syllable or ending in s/ß/z: -es): des Vaters, des Autos, des Hauses, des Tages.</p>
${X(['Das ist das Auto <b>meines Vaters</b>.', 'That is my father’s car.'], ['Der Anfang <b>des Films</b> war langweilig.', 'The beginning of the film was boring.'], ['Die Wohnung <b>der Familie</b> ist groß.', 'The family’s flat is big.'], ['<b>Annas</b> Handy ist neu.', 'Anna’s phone is new (names: just -s, no apostrophe).'])}
<p>In speech, <b>von + Dativ</b> often replaces the Genitiv: <i>das Auto von meinem Vater</i>.</p>
${H('Prepositions with Genitiv')}
${T(['Preposition', 'Example'], [['wegen (because of)', 'wegen des schlechten Wetters'], ['trotz (despite)', 'trotz des Regens'], ['während (during)', 'während der Arbeit'], ['(an)statt (instead of)', 'statt eines Briefes'], ['innerhalb / außerhalb', 'innerhalb einer Woche, außerhalb der Stadt']])}
${TIP('Adjectives after des/der in the Genitiv always end in -en: <i>wegen des schlecht<b>en</b> Wetters</i>.')}`,
q: [
  ['Das ist das Haus ___ Eltern.', ['meiner', 'meinen', 'meines'], 0, 'Genitiv plural → meiner.'],
  ['Wegen ___ Staus kamen wir zu spät.', ['dem', 'des', 'der'], 1, 'der Stau → wegen des Staus.'],
  ['Das Ende ___ Geschichte war traurig.', ['des', 'der', 'dem'], 1, 'die Geschichte → der Geschichte.'],
  ['Ich habe die Tasche ___ vergessen. (Maria)', ['Maria’s', 'Marias', 'von Marias'], 1, 'Names: Marias, without apostrophe.'],
  ['___ des Urlaubs habe ich viel gelesen.', ['Während', 'Trotz', 'Wegen'], 0, 'während = during.']] });

L({ id: 'b1-verb-praep', lv: 'B1', t: 'Verben mit Präpositionen, da- und wo-Wörter', en: 'Verbs with fixed prepositions: warten auf, sich freuen über',
goal: 'Learn verbs together with their preposition and use darauf / worauf.',
body: `
<p>Many verbs need a fixed preposition – and the preposition decides the case. Learn them as a unit.</p>
${T(['Verb + preposition', 'Case', 'Example'], [
  ['warten auf', 'Akk', 'Ich warte auf den Bus.'], ['sich freuen auf (future)', 'Akk', 'Ich freue mich auf den Urlaub.'], ['sich freuen über (now/past)', 'Akk', 'Ich freue mich über das Geschenk.'],
  ['denken an', 'Akk', 'Ich denke oft an dich.'], ['sich interessieren für', 'Akk', 'Er interessiert sich für Fußball.'], ['sich kümmern um', 'Akk', 'Sie kümmert sich um die Kinder.'],
  ['sich ärgern über', 'Akk', 'Ich ärgere mich über den Lärm.'], ['bitten um', 'Akk', 'Darf ich um Ruhe bitten?'], ['sprechen über / mit', 'Akk / Dat', 'Wir sprechen über das Problem. Ich spreche mit dem Chef.'],
  ['Angst haben vor', 'Dat', 'Ich habe Angst vor Hunden.'], ['träumen von', 'Dat', 'Sie träumt von einem Haus am Meer.'], ['teilnehmen an', 'Dat', 'Ich nehme an dem Kurs teil.'],
  ['abhängen von', 'Dat', 'Das hängt vom Wetter ab.'], ['sich beschäftigen mit', 'Dat', 'Ich beschäftige mich mit Geschichte.'], ['fragen nach', 'Dat', 'Er fragt nach dem Weg.'], ['sich verabschieden von', 'Dat', 'Wir verabschieden uns von den Gästen.']])}
${H('Things: da- / wo- · People: preposition + pronoun')}
${T(['', 'thing', 'person'], [['statement', 'Ich warte <b>darauf</b>.', 'Ich warte <b>auf ihn</b>.'], ['question', '<b>Worauf</b> wartest du?', '<b>Auf wen</b> wartest du?']])}
<p>Before a vowel add <b>r</b>: da<b>r</b>an, da<b>r</b>über, wo<b>r</b>auf, wo<b>r</b>an. (damit, davon, dafür have no r.)</p>
${X(['Ich freue mich <b>darauf</b>, dich zu sehen.', 'da-word pointing to a zu-clause.'], ['Ich habe nicht <b>daran</b> gedacht, dass heute Sonntag ist.', 'da-word pointing to a dass-clause.'])}
${WARN('<i>Ich warte für den Bus</i> ✗ (English “wait for”) → <i>Ich warte <b>auf</b> den Bus</i> ✓')}`,
q: [
  ['Ich interessiere mich ___ Kunst.', ['an', 'für', 'über'], 1, 'sich interessieren für.'],
  ['Wir freuen uns ___ die Ferien nächste Woche.', ['auf', 'über', 'für'], 0, 'Future → sich freuen auf.'],
  ['___ denkst du? – An meine Prüfung.', ['Woran', 'Wodran', 'An was'], 0, 'Thing → wo(r)- + an = woran.'],
  ['Hast du Angst ___ der Prüfung?', ['für', 'vor', 'von'], 1, 'Angst haben vor + Dat.'],
  ['Wartest du auf Peter? – Ja, ich warte ___.', ['darauf', 'auf ihn', 'worauf'], 1, 'Person → auf ihn.']] });

L({ id: 'b1-ndekl', lv: 'B1', t: 'n-Deklination', en: 'Weak masculine nouns: der Junge – den Jungen',
goal: 'Recognise the nouns that add -n / -en in every case except the Nominativ.',
body: `
${T(['', 'der Junge', 'der Mensch', 'der Student', 'der Herr'], [['Nom', 'der Junge', 'der Mensch', 'der Student', 'der Herr'], ['Akk', 'den Junge<b>n</b>', 'den Mensch<b>en</b>', 'den Student<b>en</b>', 'den Herr<b>n</b>'], ['Dat', 'dem Junge<b>n</b>', 'dem Mensch<b>en</b>', 'dem Student<b>en</b>', 'dem Herr<b>n</b>'], ['Gen', 'des Junge<b>n</b>', 'des Mensch<b>en</b>', 'des Student<b>en</b>', 'des Herr<b>n</b>'], ['Plural', 'die Junge<b>n</b>', 'die Mensch<b>en</b>', 'die Student<b>en</b>', 'die Herr<b>en</b>']])}
${H('Which nouns?')}
<ul><li>masculine nouns in <b>-e</b> for people and animals: der Kollege, der Kunde, der Name*, der Löwe, der Affe, der Neffe</li>
<li>foreign masculine nouns in <b>-ent, -ant, -ist, -oge, -at, -et</b>: der Student, der Praktikant, der Polizist, der Biologe, der Soldat, der Planet</li>
<li>some others: der Mensch, der Herr, der Nachbar, der Bauer, der Bär, der Held, der Prinz</li></ul>
<p>* der Name, der Gedanke, der Glaube, der Buchstabe have Genitiv <b>-ns</b>: des Namens.</p>
${X(['Ich kenne den Kolleg<b>en</b> nicht.', 'I don’t know the colleague.'], ['Ich habe mit dem Nachbar<b>n</b> gesprochen.', 'I talked to the neighbour.'], ['Sehr geehrter Herr Müller → Ich schreibe Herr<b>n</b> Müller.', 'Dear Mr Müller → I am writing to Mr Müller.'])}
${TIP('Every noun page in the word list shows a note “n-Deklination” if the noun is one of these.')}`,
q: [
  ['Kennst du den neuen ___? (Kollege)', ['Kollege', 'Kollegen', 'Kolleges'], 1, 'n-Deklination: den Kollegen.'],
  ['Ich habe einen ___ gefragt. (Polizist)', ['Polizist', 'Polizisten', 'Polizists'], 1, '-ist nouns: den Polizisten.'],
  ['Der Brief ist für ___ Schmidt. (Herr)', ['Herr', 'Herrn', 'Herren'], 1, 'für + Akk: Herrn Schmidt.'],
  ['Wie ist der Name des ___? (Kunde)', ['Kunde', 'Kunden', 'Kundes'], 1, 'Genitiv: des Kunden.'],
  ['Which noun is NOT n-Deklination?', ['der Student', 'der Lehrer', 'der Junge'], 1, 'der Lehrer is a normal noun: den Lehrer.']] });

L({ id: 'b1-lassen', lv: 'B1', t: 'lassen', en: 'lassen: let, leave, have something done',
goal: 'Use lassen in its three main meanings.',
body: `
${T(['', 'lassen'], [['ich', 'lasse'], ['du', 'lässt'], ['er/sie/es', 'lässt'], ['wir', 'lassen'], ['Präteritum', 'ließ'], ['Perfekt', 'hat gelassen / hat … machen lassen']])}
${T(['Meaning', 'Example'], [
  ['have something done (by someone else)', 'Ich <b>lasse</b> mein Auto <b>reparieren</b>. – I am having my car repaired.'],
  ['let / allow', '<b>Lass</b> mich bitte <b>schlafen</b>! – Let me sleep, please!'],
  ['leave (something somewhere)', 'Ich habe den Schlüssel zu Hause <b>gelassen</b>. – I left the key at home.'],
  ['stop doing', '<b>Lass</b> das! – Stop that!'],
  ['sich lassen = can be done', 'Das Fenster <b>lässt sich</b> nicht öffnen. – The window cannot be opened.']])}
${H('Perfekt with a second verb: double infinitive')}
${X(['Ich <b>habe</b> mir die Haare <b>schneiden lassen</b>.', 'I had my hair cut.'], ['Sie <b>hat</b> uns lange <b>warten lassen</b>.', 'She kept us waiting for a long time.'])}
${TIP('The same double infinitive happens with modal verbs in the Perfekt: <i>Ich habe nicht kommen können.</i>')}`,
q: [
  ['Ich ___ meine Wohnung streichen. (have it painted)', ['lasse', 'lässt', 'lass'], 0, 'ich lasse.'],
  ['Er ___ sein Handy im Büro. (left it)', ['ließ', 'lasste', 'lässt'], 0, 'Präteritum: ließ.'],
  ['Ich habe mein Auto ___.', ['reparieren gelassen', 'reparieren lassen', 'gelassen reparieren'], 1, 'Double infinitive: reparieren lassen.'],
  ['Das Problem ___ leicht lösen. (can be solved)', ['lässt sich', 'lasst sich', 'lässt es'], 0, 'sich lassen = can be done.'],
  ['___ mich in Ruhe! (du)', ['Lässt', 'Lass', 'Lasse'], 1, 'Imperativ: Lass!']] });
})();
