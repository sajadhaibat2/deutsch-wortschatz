/* Lessons – levels B2 and C1 */
(function () {
const { X, T, TIP, WARN, H, m, f, n, p, A, D, G, N } = window.LH;
const L = (o) => window.LESSONS.push(o);

/* ---------------- B2 ---------------- */
L({ id: 'b2-passiv2', lv: 'B2', t: 'Passiv: Perfekt, Zustandspassiv, Ersatzformen', en: 'More passive: worden, sein-passive and alternatives',
goal: 'Use the passive in all tenses and replace it with other structures.',
body: `
${T(['Tense', 'Example'], [['Präsens', 'Die Straße <b>wird</b> gebaut.'], ['Präteritum', 'Die Straße <b>wurde</b> gebaut.'], ['Perfekt', 'Die Straße <b>ist</b> gebaut <b>worden</b>.'], ['Plusquamperfekt', 'Die Straße <b>war</b> gebaut <b>worden</b>.'], ['Futur', 'Die Straße <b>wird</b> gebaut <b>werden</b>.'], ['with modal (Präsens / Präteritum)', 'Die Straße <b>muss / musste</b> gebaut <b>werden</b>.']])}
<p>In the passive Perfekt the participle of werden is <b>worden</b> (not geworden).</p>
${H('Zustandspassiv (state): sein + Partizip II')}
${X(['Die Tür <b>wird</b> geschlossen.', 'Vorgang (process): someone is closing the door.'], ['Die Tür <b>ist</b> geschlossen.', 'Zustand (result): the door is closed.'], ['Der Tisch <b>ist</b> schon <b>reserviert</b>.', 'The table is already reserved.'])}
${H('Alternatives to the passive (Passiversatz)')}
${T(['Structure', 'Meaning', 'Example'], [
  ['man + active', 'neutral', '<b>Man</b> repariert das Auto. = Das Auto wird repariert.'],
  ['sein + zu + Infinitiv', 'must / can be done', 'Der Antrag <b>ist</b> bis Montag ab<b>zu</b>geben. = muss abgegeben werden.'],
  ['sich lassen + Infinitiv', 'can be done', 'Das Problem <b>lässt sich</b> lösen. = kann gelöst werden.'],
  ['Adjektiv auf -bar / -lich', 'can be done', 'Das ist <b>machbar</b> / <b>unverständlich</b>. = kann (nicht) gemacht / verstanden werden.']])}
${WARN('<i>Das Haus ist 1900 gebaut geworden</i> ✗ → <i>… gebaut <b>worden</b></i> ✓')}`,
q: [
  ['Der Dieb ist gestern verhaftet ___.', ['geworden', 'worden', 'werden'], 1, 'Passive Perfekt: worden.'],
  ['Das Geschäft ist heute geschlossen. – This is …', ['Vorgangspassiv', 'Zustandspassiv', 'Aktiv'], 1, 'sein + Partizip II = state.'],
  ['Die Aufgabe ist bis morgen ___. (must be done)', ['zu erledigen', 'erledigt werden', 'erledigen'], 0, 'sein + zu + Infinitiv.'],
  ['Das Fenster lässt sich nicht ___.', ['öffnen', 'zu öffnen', 'geöffnet'], 0, 'sich lassen + Infinitiv (no zu).'],
  ['Man kann diesen Text nicht lesen. = Der Text ist …', ['unlesbar', 'unlesend', 'ungelesen'], 0, '-bar = can be done; un-…-bar = cannot be done.']] });

L({ id: 'b2-konj2-verg', lv: 'B2', t: 'Konjunktiv II der Vergangenheit', en: 'Would have, could have: unreal past',
goal: 'Talk about things that did not happen in the past – regrets and reproaches.',
body: `
<p>Form: <b>hätte / wäre</b> + Partizip II (same choice of haben/sein as in the Perfekt).</p>
${X(['Wenn ich das <b>gewusst hätte</b>, <b>wäre</b> ich früher <b>gekommen</b>.', 'If I had known that, I would have come earlier.'], ['Ich <b>hätte</b> gern mit dir <b>gesprochen</b>.', 'I would have liked to talk to you.'], ['Fast <b>wäre</b> ich <b>gefallen</b>.', 'I almost fell.'])}
${H('With modal verbs: hätte + Infinitiv + Modal-Infinitiv')}
${X(['Du <b>hättest</b> mich <b>anrufen sollen</b>.', 'You should have called me. (reproach)'], ['Wir <b>hätten</b> den Zug <b>nehmen können</b>.', 'We could have taken the train.'], ['Das <b>hätte</b> nicht <b>passieren dürfen</b>.', 'That should never have happened.'])}
${H('als ob / als wenn / als')}
${X(['Er tut so, <b>als ob</b> er nichts <b>gehört hätte</b>.', 'He acts as if he hadn’t heard anything.'], ['Sie sieht aus, <b>als wäre</b> sie krank.', 'She looks as if she were ill. (als + verb directly)'])}
${H('Wishes and conditions without wenn')}
${X(['<b>Hätte</b> ich doch mehr <b>gelernt</b>!', 'If only I had studied more!'], ['<b>Wäre</b> er pünktlich <b>gewesen</b>, hätten wir den Film gesehen.', 'Had he been on time, we would have seen the film.'])}
${WARN('In a subordinate clause the double infinitive comes last and “hätte” goes before it: <i>…, obwohl ich hätte bleiben können.</i>')}`,
q: [
  ['Wenn du gefragt ___, hätte ich dir geholfen.', ['hättest', 'wärst', 'würdest'], 0, 'fragen → haben → hättest gefragt.'],
  ['Wenn wir früher losgefahren ___, wären wir pünktlich gewesen.', ['hätten', 'wären', 'würden'], 1, 'losfahren → sein → wären losgefahren.'],
  ['Du hättest mir das sagen ___!', ['gesollt', 'sollen', 'sollst'], 1, 'Double infinitive: sagen sollen.'],
  ['Er redet, als ob er alles ___.', ['wüsste', 'weiß', 'wisse'], 0, 'als ob + Konjunktiv II: wüsste.'],
  ['___ ich das nur früher gewusst!', ['Hätte', 'Habe', 'Hatte'], 0, 'Unreal wish: Hätte ich …!']] });

L({ id: 'b2-konj1', lv: 'B2', t: 'Konjunktiv I und indirekte Rede', en: 'Reported speech: Er sagt, er sei krank',
goal: 'Report what other people said – as in newspapers and formal texts.',
body: `
<p>Konjunktiv I = infinitive stem + endings. In practice it is used mostly in the <b>3rd person singular</b>:</p>
${T(['Infinitiv', 'er/sie/es (Konj. I)', 'Indikativ'], [['sein', '<b>sei</b>', 'ist'], ['haben', '<b>habe</b>', 'hat'], ['werden', '<b>werde</b>', 'wird'], ['können', '<b>könne</b>', 'kann'], ['müssen', '<b>müsse</b>', 'muss'], ['kommen', '<b>komme</b>', 'kommt'], ['wissen', '<b>wisse</b>', 'weiß']])}
<p><b>sein</b> has full forms: ich sei, du sei(e)st, er sei, wir seien, ihr seiet, sie seien.</p>
${H('Rules')}
<ul><li>If Konjunktiv I = Indikativ (e.g. <i>sie haben</i>), use <b>Konjunktiv II</b>: <i>Sie sagen, sie <b>hätten</b> keine Zeit.</i></li>
<li>Past: <b>sei / habe + Partizip II</b>: <i>Er sagt, er <b>sei</b> gestern krank <b>gewesen</b>.</i></li>
<li>Future: <b>werde + Infinitiv</b>: <i>Sie sagt, sie <b>werde</b> morgen kommen.</i></li>
<li>Questions: <b>ob</b> / question word: <i>Er fragt, <b>ob</b> ich Zeit <b>habe</b>. Sie fragt, <b>wann</b> der Zug <b>komme</b>.</i></li>
<li>Commands: <b>sollen / mögen</b>: <i>Der Arzt sagt, ich <b>solle</b> mehr schlafen.</i></li>
<li>Pronouns change: „Ich bin müde“ → Er sagt, <b>er</b> sei müde.</li></ul>
${X(['Der Minister erklärte, die Lage <b>sei</b> unter Kontrolle.', 'The minister said the situation was under control.'], ['Laut Polizei <b>sei</b> der Fahrer zu schnell <b>gefahren</b>.', 'According to the police the driver was driving too fast. (fahren → sein: sei gefahren)'], ['Sie behauptet, sie <b>habe</b> nichts davon <b>gewusst</b>.', 'She claims she knew nothing about it.'])}
${TIP('In everyday speech people use Indikativ or Konjunktiv II: <i>Er sagt, er ist krank / er wäre krank.</i> Konjunktiv I is typical of news, reports and academic texts.')}`,
q: [
  ['Er sagt, er ___ keine Zeit. (haben)', ['habe', 'hat', 'hätten'], 0, 'Konjunktiv I: er habe.'],
  ['Sie sagen, sie ___ keine Zeit. (haben)', ['haben', 'hätten', 'habe'], 1, 'sie haben = Indikativ → use Konjunktiv II: hätten.'],
  ['Die Zeitung schreibt, der Präsident ___ krank.', ['ist', 'sei', 'wäre gewesen'], 1, 'sein → sei.'],
  ['Er fragt, ___ ich morgen komme.', ['dass', 'ob', 'wenn'], 1, 'Indirect yes/no question → ob.'],
  ['„Ruf mich an!“ → Sie sagt, ich ___ sie anrufen.', ['soll(e)', 'muss', 'werde'], 0, 'Commands → sollen: ich solle.']] });

L({ id: 'b2-konnektoren2', lv: 'B2', t: 'Zweiteilige Konnektoren', en: 'Two-part connectors: sowohl … als auch, je … desto',
goal: 'Link ideas elegantly with two-part connectors.',
body: `
${T(['Connector', 'Meaning', 'Example'], [
  ['sowohl … als auch', 'both … and', 'Sie spricht <b>sowohl</b> Arabisch <b>als auch</b> Deutsch.'],
  ['nicht nur … sondern auch', 'not only … but also', 'Er ist <b>nicht nur</b> klug, <b>sondern auch</b> fleißig.'],
  ['weder … noch', 'neither … nor', 'Ich trinke <b>weder</b> Kaffee <b>noch</b> Tee.'],
  ['entweder … oder', 'either … or', '<b>Entweder</b> du kommst mit, <b>oder</b> du bleibst hier.'],
  ['zwar … aber', 'admittedly … but', 'Die Wohnung ist <b>zwar</b> klein, <b>aber</b> sehr gemütlich.'],
  ['einerseits … andererseits', 'on the one hand … on the other', '<b>Einerseits</b> verdient er gut, <b>andererseits</b> hat er kaum Freizeit.'],
  ['je … desto / umso', 'the … the', '<b>Je</b> mehr ich lerne, <b>desto</b> besser <b>verstehe</b> ich.'],
  ['bald … bald', 'sometimes … sometimes', '<b>Bald</b> regnet es, <b>bald</b> scheint die Sonne.']])}
${H('Word order with je … desto')}
<p><b>je</b> + comparative + … + verb at the end, <b>desto</b> + comparative + verb + subject:</p>
${X(['<b>Je</b> früher wir losfahren, <b>desto</b> weniger Stau <b>haben</b> wir.', 'The earlier we leave, the less traffic we will have.'], ['<b>Je</b> älter er <b>wird</b>, <b>umso</b> ruhiger <b>wird</b> er.', 'The older he gets, the calmer he becomes.'])}
${WARN('With weder … noch you do not add nicht/kein: <i>Ich habe weder Zeit noch Geld.</i> (not “weder keine Zeit”).')}`,
q: [
  ['Ich habe ___ Hunger noch Durst.', ['weder', 'entweder', 'sowohl'], 0, 'weder … noch = neither … nor.'],
  ['Je länger ich warte, ___ nervöser werde ich.', ['als', 'desto', 'so'], 1, 'je … desto.'],
  ['Er spricht sowohl Englisch ___ Spanisch.', ['als auch', 'sondern auch', 'noch'], 0, 'sowohl … als auch.'],
  ['Das Hotel war ___ teuer, aber das Essen war super.', ['zwar', 'weder', 'je'], 0, 'zwar … aber.'],
  ['Je mehr du übst, desto besser ___.', ['du sprichst', 'sprichst du', 'du sprechen'], 1, 'After desto + comparative: verb before subject.']] });

L({ id: 'b2-partizip', lv: 'B2', t: 'Partizipien als Adjektive', en: 'Participles as adjectives: das schlafende Kind, das reparierte Auto',
goal: 'Use Partizip I and Partizip II in front of nouns.',
body: `
${T(['', 'Form', 'Meaning', 'Example'], [
  ['Partizip I', 'Infinitiv + <b>d</b>', 'active, happening now', 'das schlafen<b>d</b>e Kind (= das Kind, das schläft)'],
  ['Partizip II', 'normal participle', 'passive or completed', 'das reparier<b>t</b>e Auto (= das Auto, das repariert wurde)']])}
<p>Before a noun both get <b>normal adjective endings</b>.</p>
${X(['Vorsicht vor dem <b>bellenden</b> Hund!', 'Beware of the barking dog!'], ['Wir suchen eine <b>passende</b> Lösung.', 'We are looking for a suitable solution.'], ['Ich esse gern <b>gekochte</b> Eier.', 'I like boiled eggs.'], ['Die <b>gestohlenen</b> Bilder wurden gefunden.', 'The stolen paintings were found.'], ['Die <b>gefallenen</b> Blätter liegen auf dem Weg.', 'The fallen leaves are on the path. (Partizip II of sein-verbs = completed)'])}
<p>Participles can also be adverbs: <i><b>Lachend</b> kam sie ins Zimmer.</i> (She came into the room laughing.)</p>
<p>And nouns: der/die Reisende (traveller), der/die Angestellte (employee), die Verletzten (the injured) – declined like adjectives.</p>
${TIP('Many common adjectives are participles: spannend, überzeugend, entscheidend, ausgezeichnet, verheiratet, bekannt, geöffnet.')}`,
q: [
  ['das Wasser, das kocht → das ___ Wasser', ['gekochte', 'kochende', 'kochte'], 1, 'Happening now → Partizip I: kochende.'],
  ['der Brief, der geschrieben wurde → der ___ Brief', ['geschriebene', 'schreibende', 'geschrieben'], 0, 'Passive/completed → Partizip II + ending.'],
  ['Wir hörten ein ___ Kind. (weinen)', ['weinendes', 'geweintes', 'weinende'], 0, 'ein + neuter Nom → -es: ein weinendes Kind.'],
  ['Die ___ Preise machen allen Sorgen. (steigen)', ['gestiegene', 'steigenden', 'steigende'], 1, 'die + plural → -en: steigenden.'],
  ['Viele ___ warteten am Bahnhof. (reisen, as noun)', ['Reisende', 'Reisenden', 'Gereisten'], 0, 'No article, plural → Reisende.']] });

L({ id: 'b2-modal-subj', lv: 'B2', t: 'Modalverben der Vermutung', en: 'Modal verbs for guesses and claims',
goal: 'Express how sure you are – and report claims – with modal verbs.',
body: `
${T(['Modal', 'Certainty', 'Example', 'Meaning'], [
  ['muss', '~ 90 %', 'Er <b>muss</b> krank sein.', 'He must be ill (I’m almost sure).'],
  ['dürfte', '~ 75 %', 'Das <b>dürfte</b> etwa 50 Euro kosten.', 'That probably costs about 50 euros.'],
  ['wird (wohl)', '~ 75 %', 'Sie <b>wird</b> (wohl) im Büro sein.', 'She is probably in the office.'],
  ['kann / könnte', '~ 50 %', 'Das <b>könnte</b> stimmen.', 'That could be true.'],
  ['kann nicht', '~ 0 %', 'Das <b>kann</b> nicht sein!', 'That can’t be!']])}
${H('Claims: sollen and wollen')}
${X(['Er <b>soll</b> sehr reich sein.', 'He is said to be very rich. (other people say so)'], ['Sie <b>will</b> die Chefin kennen.', 'She claims to know the boss. (she says so herself)'])}
${H('About the past: modal + Partizip II + haben/sein')}
${X(['Er <b>muss</b> den Bus <b>verpasst haben</b>.', 'He must have missed the bus.'], ['Sie <b>könnte</b> schon <b>gegangen sein</b>.', 'She might already have left.'], ['Der Täter <b>soll</b> über die Grenze <b>geflohen sein</b>.', 'The offender is said to have fled across the border.'])}
${WARN('<i>Er soll krank sein</i> does not mean “he should be ill” – it means “people say he is ill”.')}`,
q: [
  ['Das Licht ist an. Er ___ zu Hause sein. (almost sure)', ['muss', 'soll', 'will'], 0, 'High certainty → muss.'],
  ['Man sagt, der Film ___ sehr gut sein.', ['will', 'soll', 'darf'], 1, 'Report of others → soll.'],
  ['Er behauptet, er ___ alles allein gemacht haben.', ['soll', 'will', 'muss'], 1, 'Claim about himself → will.'],
  ['Sie ist nicht da. Sie ___ den Termin vergessen haben.', ['könnte', 'sollte', 'wollte'], 0, 'Possibility in the past → könnte … vergessen haben.'],
  ['Es ___ ungefähr acht Uhr sein. (probably)', ['dürfte', 'darf', 'durfte'], 0, 'dürfte = probably.']] });

L({ id: 'b2-nominal', lv: 'B2', t: 'Nominalisierung', en: 'Verbal style → nominal style',
goal: 'Turn clauses into noun phrases – the style of formal German.',
body: `
<p>Formal and academic German often uses <b>nouns instead of verbs</b>. A subordinate clause becomes a prepositional phrase.</p>
${T(['Clause (verbal style)', 'Noun phrase (nominal style)'], [
  ['<b>weil</b> es stark regnete', '<b>wegen</b> des starken Regens'],
  ['<b>obwohl</b> er krank war', '<b>trotz</b> seiner Krankheit'],
  ['<b>als</b> wir ankamen', '<b>bei</b> unserer Ankunft'],
  ['<b>wenn</b> man den Vertrag kündigt', '<b>bei</b> Kündigung des Vertrags'],
  ['<b>bevor</b> die Prüfung beginnt', '<b>vor</b> Beginn der Prüfung'],
  ['<b>nachdem</b> er das Studium beendet hatte', '<b>nach</b> Beendigung seines Studiums'],
  ['<b>während</b> sie studierte', '<b>während</b> ihres Studiums'],
  ['<b>um</b> Kosten <b>zu</b> sparen', '<b>zur</b> Einsparung von Kosten'],
  ['<b>indem</b> man Sport treibt', '<b>durch</b> Sport']])}
${H('Typical noun formations')}
${T(['Verb', 'Noun'], [['entscheiden', 'die Entscheidung'], ['ankommen', 'die Ankunft'], ['abfahren', 'die Abfahrt'], ['beginnen', 'der Beginn'], ['steigen', 'der Anstieg'], ['sinken', 'der Rückgang / die Senkung'], ['verbessern', 'die Verbesserung'], ['untersuchen', 'die Untersuchung'], ['lösen', 'die Lösung'], ['wachsen', 'das Wachstum'], ['essen', 'das Essen (infinitive as noun)']])}
<p>The subject or object of the verb becomes a <b>Genitiv</b> or a possessive: <i>Die Preise steigen.</i> → <i>der Anstieg <b>der Preise</b></i>; <i>Man repariert die Brücke.</i> → <i>die Reparatur <b>der Brücke</b></i>.</p>
${TIP('Use nominal style in formal letters, reports and the B2/C1 exams – but don’t overdo it in speech.')}`,
q: [
  ['weil das Wetter schlecht war → ___ des schlechten Wetters', ['trotz', 'wegen', 'bei'], 1, 'weil → wegen.'],
  ['obwohl es regnete → ___ des Regens', ['trotz', 'wegen', 'während'], 0, 'obwohl → trotz.'],
  ['als er ankam → bei seiner ___', ['Ankommen', 'Ankunft', 'Ankommung'], 1, 'ankommen → die Ankunft.'],
  ['bevor der Film beginnt → ___ Beginn des Films', ['vor', 'nach', 'bei'], 0, 'bevor → vor.'],
  ['Die Arbeitslosigkeit sinkt. → der ___ der Arbeitslosigkeit', ['Rückgang', 'Sinken', 'Senkung'], 0, 'Something decreasing by itself → der Rückgang (das Sinken is also possible; Senkung = active lowering).']] });

L({ id: 'b2-konnektoren', lv: 'B2', t: 'Konnektoren: Grund, Folge, Gegensatz, Bedingung', en: 'Connectors for cause, result, contrast and condition',
goal: 'Use a wide range of connectors – and their word order.',
body: `
${T(['Meaning', 'Subordinating (verb at end)', 'Adverb (verb next)', 'Preposition'], [
  ['cause', 'weil, da', 'deshalb, deswegen, daher, darum', 'wegen + Gen, aufgrund + Gen'],
  ['result', 'sodass / so …, dass', 'folglich, also, infolgedessen', 'infolge + Gen'],
  ['contrast / concession', 'obwohl, obgleich, wenngleich, auch wenn', 'trotzdem, dennoch, dabei', 'trotz + Gen'],
  ['opposition', 'während (whereas), wohingegen', 'jedoch, dagegen, hingegen', 'im Gegensatz zu + Dat'],
  ['condition', 'wenn, falls, sofern, vorausgesetzt (, dass)', 'sonst, andernfalls', 'bei + Dat, im Falle + Gen'],
  ['exception', 'es sei denn', '–', 'außer + Dat'],
  ['means / manner', 'indem, dadurch, dass', 'so, dadurch', 'durch + Akk, mittels + Gen']])}
${X(['<b>Da</b> der Zug Verspätung hatte, kam ich zu spät.', 'Since the train was late, I was late.'], ['Er hatte viel gelernt, <b>sodass</b> er die Prüfung bestand.', 'He had studied a lot, so he passed the exam.'], ['Er war so müde, <b>dass</b> er sofort einschlief.', 'He was so tired that he fell asleep immediately.'], ['<b>Falls</b> du Fragen hast, melde dich.', 'In case you have questions, get in touch.'], ['Wir gehen spazieren, <b>es sei denn</b>, es regnet.', 'We’ll go for a walk unless it rains.'], ['Man lernt eine Sprache am besten, <b>indem</b> man sie spricht.', 'You learn a language best by speaking it.'], ['Mein Bruder ist ruhig, <b>während</b> ich sehr laut bin.', 'My brother is quiet, whereas I am very loud.'])}
${WARN('<i>jedoch</i> can stand in position 1 (verb next) <b>or</b> inside the sentence: <i>Jedoch kam er nicht. / Er kam jedoch nicht.</i>')}`,
q: [
  ['Ich komme mit, ___ ich muss früh gehen.', ['obwohl', 'aber', 'trotzdem'], 1, 'Normal order (ich muss) → aber.'],
  ['Er hat sich beeilt, ___ hat er den Zug verpasst.', ['trotzdem', 'obwohl', 'sodass'], 0, 'Verb directly after → adverb trotzdem.'],
  ['Wir fahren morgen, ___ das Wetter ist schlecht.', ['es sei denn', 'falls nicht', 'sonst'], 0, 'es sei denn + normal order = unless.'],
  ['Er sparte Geld, ___ er auf Taxis verzichtete.', ['indem', 'sodass', 'damit'], 0, 'Means/manner → indem.'],
  ['___ du Hilfe brauchst, ruf mich an.', ['Falls', 'Sodass', 'Indem'], 0, 'Condition → falls.']] });

/* ---------------- C1 ---------------- */
L({ id: 'c1-partizipattr', lv: 'C1', t: 'Erweiterte Partizipialattribute', en: 'Extended participle phrases before nouns',
goal: 'Read and build the long noun phrases typical of newspapers and academic German.',
body: `
<p>A whole relative clause can be packed <b>between the article and the noun</b>. Everything that belongs to the participle goes in front of it.</p>
${T(['Relative clause', 'Extended participle phrase'], [
  ['das Museum, <b>das</b> von vielen Touristen besucht <b>wird</b>', 'das <b>von vielen Touristen besuchte</b> Museum'],
  ['die Preise, <b>die</b> seit Jahren <b>steigen</b>', 'die <b>seit Jahren steigenden</b> Preise'],
  ['der Zug, <b>der</b> pünktlich in Berlin angekommen <b>ist</b>', 'der <b>pünktlich in Berlin angekommene</b> Zug'],
  ['die Frage, <b>die</b> gelöst werden <b>muss</b>', 'die <b>zu lösende</b> Frage'],
  ['ein Problem, <b>das</b> man nicht unterschätzen <b>darf</b>', 'ein <b>nicht zu unterschätzendes</b> Problem']])}
${H('How to read them')}
<ol><li>Find the article (<b>die</b> …) and the noun that belongs to it (… <b>Preise</b>).</li><li>The word just before the noun is the participle (<b>steigenden</b>).</li><li>Everything in between describes it: seit Jahren.</li><li>Rebuild it as a relative clause: die Preise, die seit Jahren steigen.</li></ol>
${H('zu + Partizip I = must / can be done')}
${X(['die <b>zu erledigenden</b> Aufgaben', 'the tasks that must be done'], ['ein kaum <b>zu glaubender</b> Zufall', 'a hardly believable coincidence'])}
${X(['Die <b>im letzten Jahr deutlich gestiegenen</b> Mieten belasten viele Familien.', 'Rents, which rose sharply last year, are a burden for many families.'], ['Der <b>von der Regierung vorgelegte</b> Plan wurde kritisiert.', 'The plan presented by the government was criticised.'])}
${TIP('In your own writing, use these sparingly – one per sentence is plenty.')}`,
q: [
  ['das Kind, das im Garten spielt → das ___ Kind', ['im Garten spielende', 'im Garten gespielte', 'spielende im Garten'], 0, 'Active, now → Partizip I, everything before it.'],
  ['der Vertrag, der gestern unterschrieben wurde → der ___ Vertrag', ['gestern unterschreibende', 'gestern unterschriebene', 'unterschriebene gestern'], 1, 'Passive → Partizip II.'],
  ['die Arbeit, die abgegeben werden muss → die ___ Arbeit', ['abgegebene', 'abzugebende', 'abgebende'], 1, 'must be done → zu + Partizip I: abzugebende.'],
  ['„die seit Jahren sinkenden Zahlen“ means …', ['the numbers that sank years ago', 'the numbers that have been falling for years', 'the numbers that must fall'], 1, 'sinkend = falling (ongoing), seit Jahren = for years.'],
  ['ein ___ Ergebnis (das man nicht erwarten konnte)', ['nicht zu erwartendes', 'nicht erwartendes', 'nicht zu erwartetes'], 0, 'zu + Partizip I + ending: nicht zu erwartendes.']] });

L({ id: 'c1-nvv', lv: 'C1', t: 'Nomen-Verb-Verbindungen', en: 'Fixed noun–verb combinations (Funktionsverbgefüge)',
goal: 'Use the fixed expressions of formal German correctly.',
body: `
<p>In formal German, a simple verb is often replaced by a <b>noun + a “light” verb</b>. The meaning is in the noun. These combinations are fixed – learn them as phrases.</p>
${T(['Expression', 'Simple verb', 'Example'], [
  ['eine Entscheidung treffen', 'entscheiden', 'Wir müssen bald eine Entscheidung treffen.'], ['in Frage stellen', 'bezweifeln', 'Er stellt die Ergebnisse in Frage.'],
  ['zur Verfügung stehen / stellen', 'verfügbar sein / bereitstellen', 'Das Zimmer steht Ihnen ab 14 Uhr zur Verfügung.'], ['Kritik üben an', 'kritisieren', 'Die Opposition übte scharfe Kritik an dem Gesetz.'],
  ['in Kraft treten', 'gültig werden', 'Das Gesetz tritt im Januar in Kraft.'], ['zum Ausdruck bringen', 'ausdrücken', 'Sie brachte ihre Dankbarkeit zum Ausdruck.'],
  ['eine Rolle spielen', 'wichtig sein', 'Geld spielt keine Rolle.'], ['Rücksicht nehmen auf', 'berücksichtigen', 'Bitte nehmen Sie Rücksicht auf die Nachbarn.'],
  ['in Anspruch nehmen', 'nutzen / brauchen', 'Das nimmt viel Zeit in Anspruch.'], ['in Betracht ziehen', 'erwägen', 'Wir ziehen alle Möglichkeiten in Betracht.'],
  ['unter Druck setzen', 'drängen', 'Lass dich nicht unter Druck setzen!'], ['zur Sprache bringen', 'ansprechen', 'Ich möchte ein Problem zur Sprache bringen.'],
  ['Bescheid geben / sagen', 'informieren', 'Gib mir bitte Bescheid, wenn du ankommst.'], ['Abschied nehmen von', 'sich verabschieden', 'Wir nahmen Abschied von unserem Lehrer.'],
  ['in Gang setzen / kommen', 'starten / beginnen', 'Die Verhandlungen sind endlich in Gang gekommen.'], ['zur Kenntnis nehmen', 'bemerken / akzeptieren', 'Ich habe Ihre Beschwerde zur Kenntnis genommen.'],
  ['Maßnahmen ergreifen', 'handeln', 'Die Stadt ergreift Maßnahmen gegen den Lärm.'], ['einen Antrag stellen', 'beantragen', 'Ich habe einen Antrag auf Elterngeld gestellt.']])}
${WARN('The verb cannot be swapped: <i>eine Entscheidung machen</i> ✗ → <i>eine Entscheidung <b>treffen</b></i> ✓ · <i>eine Frage stellen</i> (not “fragen machen”).')}`,
q: [
  ['Wir müssen eine Entscheidung ___.', ['machen', 'treffen', 'geben'], 1, 'eine Entscheidung treffen.'],
  ['Das neue Gesetz tritt am 1. Mai in ___.', ['Kraft', 'Gang', 'Frage'], 0, 'in Kraft treten.'],
  ['Bitte geben Sie mir ___, ob Sie kommen.', ['Bescheid', 'Auskunft', 'Antwort'], 0, 'Bescheid geben.'],
  ['Das Projekt nimmt viel Zeit in ___.', ['Betracht', 'Anspruch', 'Kauf'], 1, 'in Anspruch nehmen.'],
  ['Der Raum steht allen Mitarbeitern zur ___.', ['Verfügung', 'Sprache', 'Kenntnis'], 0, 'zur Verfügung stehen.']] });

L({ id: 'c1-partikeln', lv: 'C1', t: 'Modalpartikeln', en: 'Small words with big effects: doch, ja, mal, halt, eben, wohl',
goal: 'Understand and use the particles that make spoken German sound natural.',
body: `
<p>Modal particles have no direct translation. They show the speaker’s <b>attitude</b>. They stand in the middle of the sentence and are never stressed.</p>
${T(['Particle', 'Effect', 'Example', 'Feeling'], [
  ['doch', 'contradiction / reminder / urging', 'Das weißt du <b>doch</b>! · Komm <b>doch</b> mit!', 'you know that! / come on, join us!'],
  ['ja', 'shared knowledge / surprise', 'Das ist <b>ja</b> toll! · Du kennst ihn <b>ja</b>.', 'wow! / as you know'],
  ['mal', 'softens requests', 'Kannst du <b>mal</b> kommen? · Hör <b>mal</b>!', 'casual, friendly'],
  ['halt / eben', 'resignation – it can’t be changed', 'Das ist <b>halt</b> so. · Dann nehmen wir <b>eben</b> den Bus.', 'that’s just how it is'],
  ['wohl', 'assumption', 'Er ist <b>wohl</b> krank.', 'probably'],
  ['denn', 'interest in questions', 'Was machst du <b>denn</b> hier?', 'so, what … ?'],
  ['eigentlich', 'changing topic / actually', 'Wie heißt du <b>eigentlich</b>?', 'by the way'],
  ['schon', 'reassurance / concession', 'Das wird <b>schon</b> klappen. · Das stimmt <b>schon</b>, aber …', 'don’t worry / true, but'],
  ['bloß / nur', 'warning / urgent wish', 'Mach das <b>bloß</b> nicht! · Wenn er <b>nur</b> anrufen würde!', 'don’t you dare / if only'],
  ['ruhig', 'permission', 'Du kannst <b>ruhig</b> bleiben.', 'feel free']])}
${X(['Setz dich <b>doch</b>!', 'Do sit down! (friendly)'], ['Wo warst du <b>denn</b> so lange?', 'Where on earth were you so long?'], ['Das habe ich dir <b>doch</b> gesagt!', 'I told you so!'], ['Das kann <b>ja</b> jeder sagen.', 'Anyone could say that.'])}
${TIP('A combination is common: <i>Komm doch mal vorbei!</i> (Why don’t you drop by sometime!)')}`,
q: [
  ['Wer bist du ___? (interested question)', ['denn', 'halt', 'ja'], 0, 'denn in questions.'],
  ['Der Bus ist weg. Dann gehen wir ___ zu Fuß.', ['eben', 'denn', 'ja'], 0, 'Resignation → eben/halt.'],
  ['Das ___ ein schönes Auto! (surprise)', ['ist ja', 'ist denn', 'ist mal'], 0, 'Surprise → ja.'],
  ['Kannst du mir ___ helfen? (casual request)', ['mal', 'ja', 'wohl'], 0, 'mal softens requests.'],
  ['Keine Sorge, das wird ___ klappen.', ['schon', 'bloß', 'denn'], 0, 'Reassurance → schon.']] });

L({ id: 'c1-mittelfeld', lv: 'C1', t: 'Satzstellung im Mittelfeld', en: 'Word order in the middle of the sentence',
goal: 'Place objects, adverbs and nicht in the right order.',
body: `
<p>The <b>Mittelfeld</b> is everything between the verb in position 2 and the end of the sentence. These tendencies apply:</p>
${H('1. Pronouns before nouns – and Akk pronoun before Dat pronoun')}
${X(['Ich gebe <b>dem Kind den Ball</b>.', 'noun Dat + noun Akk'], ['Ich gebe <b>ihn dem Kind</b>.', 'pronoun before noun'], ['Ich gebe <b>ihn ihm</b>.', 'Akk pronoun before Dat pronoun'], ['Gestern hat <b>ihn</b> der Lehrer gelobt.', 'a pronoun object can even come before the subject noun'])}
${H('2. Adverbs: te – ka – mo – lo')}
<p><b>Te</b>mporal (when) – <b>Ka</b>usal (why) – <b>Mo</b>dal (how) – <b>Lo</b>kal (where):</p>
${X(['Ich fahre <b>morgen</b> <b>wegen eines Termins</b> <b>mit dem Zug</b> <b>nach Köln</b>.', 'I am going to Cologne by train tomorrow because of an appointment.'])}
<p>Information that is <b>new or important</b> tends to move to the right (end); known information goes to the left.</p>
${H('3. Where does nicht go?')}
${T(['nicht negates …', 'position', 'Example'], [['the whole sentence', 'as far right as possible, before the 2nd verb part, adjectives, places, prepositional objects', 'Ich habe ihn <b>nicht</b> gesehen. Ich warte <b>nicht</b> auf dich.'], ['one part only (contrast)', 'directly before that part', 'Ich habe <b>nicht ihn</b> gesehen, sondern seinen Bruder.']])}
${H('4. Nachfeld (after the final verb)')}
<p>Comparisons and long phrases can go after the end of the bracket: <i>Er ist größer geworden <b>als sein Vater</b>. Ich habe ihn angerufen <b>wegen der Party am Samstag</b>.</i></p>`,
q: [
  ['Choose the best order:', ['Ich schenke meiner Mutter es.', 'Ich schenke es meiner Mutter.', 'Ich schenke meiner Mutter das es.'], 1, 'Pronoun before noun.'],
  ['Choose the best order:', ['Gib mir ihn!', 'Gib ihn mir!', 'Gib ihm mich!'], 1, 'Akk pronoun before Dat pronoun: Gib ihn mir!'],
  ['TeKaMoLo: Wir fahren ___', ['mit dem Auto morgen nach Wien', 'morgen mit dem Auto nach Wien', 'nach Wien morgen mit dem Auto'], 1, 'Time – manner – place.'],
  ['“I didn’t call him.” →', ['Ich habe ihn nicht angerufen.', 'Ich habe nicht ihn angerufen.', 'Ich nicht habe ihn angerufen.'], 0, 'Sentence negation: nicht before the participle.'],
  ['Choose the correct sentence:', ['Ich interessiere mich nicht für Sport.', 'Ich interessiere mich für Sport nicht.', 'Ich nicht interessiere mich für Sport.'], 0, 'nicht goes before the prepositional object: nicht für Sport.']] });

L({ id: 'c1-konditional', lv: 'C1', t: 'Bedingungen ohne „wenn“ und das Wort „es“', en: 'Conditions without wenn – and the uses of es',
goal: 'Use elegant conditional forms and the different functions of es.',
body: `
${H('Conditions without wenn: the verb moves to position 1')}
${X(['<b>Hast</b> du Zeit, (dann) komm vorbei.', '= Wenn du Zeit hast, …'], ['<b>Sollten</b> Sie Fragen haben, wenden Sie sich an uns.', 'Should you have any questions, please contact us. (very common in letters)'], ['<b>Hätte</b> ich das gewusst, wäre ich gekommen.', 'Had I known that, I would have come.'], ['<b>Wäre</b> das Wetter besser, könnten wir grillen.', 'If the weather were better, we could have a barbecue.'])}
<p>More formal condition words: <b>vorausgesetzt (, dass)</b> (provided that), <b>angenommen (, dass)</b> (assuming), <b>gesetzt den Fall (, dass)</b>, <b>im Falle</b> + Gen, <b>sofern</b>, <b>es sei denn</b>.</p>
${X(['<b>Vorausgesetzt</b>, das Wetter spielt mit, findet das Fest draußen statt.', 'Provided the weather cooperates, the party will be outside.'], ['<b>Im Falle</b> eines Feuers benutzen Sie bitte die Treppe.', 'In case of fire please use the stairs.'])}
${H('The functions of es')}
${T(['Function', 'Example', 'Note'], [
  ['real pronoun', 'Das Kind schläft. <b>Es</b> ist müde.', 'replaces a neuter noun'],
  ['impersonal subject', '<b>Es</b> regnet. <b>Es</b> gibt … <b>Es</b> geht mir gut.', 'never disappears'],
  ['placeholder in position 1', '<b>Es</b> kamen viele Gäste. → Viele Gäste kamen.', 'disappears when something else is in position 1; the verb agrees with the real subject'],
  ['pointing to a clause', '<b>Es</b> ist wichtig, dass du kommst. → Dass du kommst, ist wichtig.', 'often disappears when the clause comes first'],
  ['with some verbs', 'Ich finde <b>es</b> schön, dass … · Ich habe <b>es</b> eilig.', 'fixed']])}
${WARN('With the placeholder es, the verb agrees with the real subject: <i>Es <b>kamen</b> viele Leute</i> (plural), not “es kam viele Leute”.')}`,
q: [
  ['___ Sie Interesse haben, rufen Sie uns an. (formal, without wenn)', ['Sollten', 'Sollen', 'Wenn sollten'], 0, 'Sollten Sie … = Should you …'],
  ['___ ich mehr Geld, würde ich ein Haus kaufen.', ['Hätte', 'Habe', 'Wenn hätte'], 0, 'Verb first = wenn-clause: Hätte ich mehr Geld …'],
  ['Es ___ viele Menschen zur Demonstration.', ['kam', 'kamen', 'kommt'], 1, 'Placeholder es: verb agrees with “viele Menschen” → kamen.'],
  ['Heute ___ zum Glück nicht. (regnen)', ['regnet', 'regnet es', 'es regnet'], 1, 'Impersonal es never disappears: Heute regnet es.'],
  ['___ eines Notfalls rufen Sie 112.', ['Im Falle', 'Falls', 'Wenn'], 0, 'im Falle + Genitiv.']] });

L({ id: 'c1-gen-praep', lv: 'C1', t: 'Formelle Präpositionen', en: 'Formal prepositions for written German',
goal: 'Use the prepositions of official and academic texts.',
body: `
${T(['Preposition', 'Case', 'Meaning', 'Example'], [
  ['angesichts', 'Gen', 'in view of', 'Angesichts der hohen Kosten wurde das Projekt gestoppt.'],
  ['hinsichtlich / bezüglich', 'Gen', 'regarding', 'Bezüglich Ihrer Anfrage teilen wir Ihnen mit, …'],
  ['aufgrund', 'Gen', 'due to', 'Aufgrund eines technischen Problems fällt der Zug aus.'],
  ['infolge', 'Gen', 'as a result of', 'Infolge des Sturms fiel der Strom aus.'],
  ['mangels', 'Gen', 'for lack of', 'Mangels Beweisen wurde er freigesprochen.'],
  ['anlässlich', 'Gen', 'on the occasion of', 'Anlässlich seines Geburtstags gab es ein Fest.'],
  ['ungeachtet', 'Gen', 'regardless of', 'Ungeachtet der Kritik hielt er an dem Plan fest.'],
  ['zugunsten / zuungunsten', 'Gen', 'in favour of / to the disadvantage of', 'Das Gericht entschied zugunsten des Klägers.'],
  ['mithilfe / anhand', 'Gen', 'with the help of / on the basis of', 'Anhand dieser Daten lässt sich zeigen, …'],
  ['zufolge (after the noun)', 'Dat', 'according to', 'Dem Bericht zufolge ist die Zahl gestiegen.'],
  ['gemäß / laut / entsprechend', 'Dat (laut also Gen)', 'according to / in accordance with', 'Gemäß § 5 ist das verboten.'],
  ['seitens', 'Gen', 'on the part of', 'Seitens der Firma gab es keine Reaktion.']])}
${X(['<b>Angesichts</b> der aktuellen Lage bleibt das Büro geschlossen.', 'In view of the current situation the office remains closed.'], ['<b>Hinsichtlich</b> der Finanzierung gibt es noch offene Fragen.', 'There are still open questions regarding the financing.'])}
${TIP('Many of these work well with nominalisation (B2 lesson): <i>Weil das Interesse gering war, … → Mangels Interesses …</i>')}`,
q: [
  ['___ des schlechten Wetters wurde das Konzert abgesagt.', ['Aufgrund', 'Zufolge', 'Gemäß'], 0, 'aufgrund + Gen = due to.'],
  ['Den Experten ___ wird die Wirtschaft wachsen.', ['zufolge', 'gemäß der', 'laut den'], 0, 'zufolge comes after the noun (Dat).'],
  ['___ Ihres Schreibens vom 3. Mai …', ['Bezüglich', 'Infolge', 'Mangels'], 0, 'bezüglich = regarding.'],
  ['___ Zeit konnten wir nicht alles besprechen. (lack of)', ['Mangels', 'Angesichts', 'Anlässlich'], 0, 'mangels = for lack of.'],
  ['Das Urteil fiel ___ der Angeklagten aus. (in her favour)', ['zugunsten', 'ungeachtet', 'seitens'], 0, 'zugunsten + Gen.']] });
})();
