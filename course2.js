/* Chapter 2, plus the "turn" and "talk" exercises for chapter 1. Same format as course.js.
 *   turn: change one sentence into another      talk: choose the reply that makes sense
 */
{
const X = {
de: [
  [['Anna ist eine Frau.', 'Is Anna a woman?', 'Ist Anna eine Frau?', 'Move the verb to the front to ask.'], ['Ist Max eine Frau?', ['Nein, Max ist ein Mann.', 'Anna lacht.', 'Das ist Anna.', 'Nein, Anna ist eine Frau.'], 'The question was about Max.']],
  [['Ich bin Anna.', 'You are Anna.', 'Du bist Anna.', 'ich bin, du bist.'], ['Wer bist du?', ['Ich bin Max.', 'Wir sind in Trier.', 'Was ist das?', 'Du bist Anna.'], 'Someone asks who you are, so the answer starts with ich.']],
  [['Das ist eine Tür.', 'That is the door.', 'Das ist die Tür.', 'eine Tür, die Tür.'], ['Was ist das?', ['Das ist eine Tür.', 'Max hat Angst.', 'Ich bin Anna.', 'Die Tür ist alt.'], 'Was asks for a thing.']],
  [['Der Ring ist alt.', 'Max finds the ring.', 'Max findet den Ring.', 'The ring receives the action: der becomes den.'], ['Was findet Max?', ['Max findet einen Schlüssel.', 'Die Kiste ist zu.', 'Anna öffnet die Kiste.', 'Das ist Max.'], 'The answer keeps the same verb.']],
  [['Ich habe einen Brief.', 'You have a letter.', 'Du hast einen Brief.', 'ich habe, du hast.'], ['Was hast du?', ['Ich habe einen Ring.', 'Ich bin Max.', 'Du hast einen Brief.', 'Da steht ein Name.'], 'Asked with du, answered with ich.']],
  [['Wir lesen den Brief.', 'Now we read the letter.', 'Jetzt lesen wir den Brief.', 'The verb holds second place, so wir moves behind it.'], ['Wer war Julia?', ['Das wissen wir nicht.', 'Der Ring ist sehr alt.', 'Morgen lernen wir Latein.', 'Ich bin Anna.'], 'Nobody knows yet.']]
],
la: [
  [['Mārcus puer est.', 'Is Marcus a boy?', 'Estne Mārcus puer?', 'Put est first and add -ne.'], ['Estne Iūlia puer?', ['Nōn! Iūlia puella est.', 'Mārcus puer est.', 'Iūlia rīdet.', 'Hic est Mārcus.'], 'The question was about Julia.']],
  [['Iūlia sum.', 'You are Julia.', 'Iūlia es.', 'sum is “I am”, es is “you are”.'], ['Quis es?', ['Mārcus sum.', 'Soror mea es.', 'Quid est hoc?', 'Haec est Iūlia.'], 'Asked with es, answered with sum.']],
  [['Haec est puella.', 'Marcus sees the girl.', 'Mārcus puellam videt.', 'The girl is being seen: puellam.'], ['Quid videt Iūlia?', ['Iūlia ānulum videt.', 'Iūlia puella est.', 'Pater puellam vocat.', 'Mārcus ānulum capit.'], 'The answer keeps the same verb.']],
  [['Iūlia in viā stat.', 'Marcus is standing in the water.', 'Mārcus in aquā stat.', 'After “in”: aquā, with the long ā.'], ['Ubi est ānulus?', ['In aquā est.', 'Nox est.', 'Ānulus est.', 'Canis sedet.'], 'Ubi asks for a place.']],
  [['Canem videō.', 'You see the dog.', 'Canem vidēs.', '-ō is “I”, -s is “you”.'], ['Quid habēs?', ['Ānulum habeō.', 'Canis sum.', 'Canem vidēs.', 'Venī, canis!'], 'Asked with -s, answered with -ō.']],
  [['Nōmen meum scrībō.', 'You write my name.', 'Nōmen meum scrībis.', '-ō is “I”, -s is “you”.'], ['Quid scrībis?', ['Nōmen meum scrībō.', 'Iūlia epistulam scrībit.', 'Valē!', 'Epistula in arcā est.'], 'Asked with -s, answered with -ō.']]
]};
const turn = ([from, en, a, why]) => ({ from, en, a, why }), talk = ([hear, o, why]) => ({ hear, o, why });
for (const g in X) X[g].forEach(([t, k], n) => Object.assign(COURSE[g].lessons[n], { turn: turn(t), talk: talk(k) }));
COURSE.de.chapters = ['The locked cellar', 'The woman in the picture'];
COURSE.la.chapters = ['The hidden ring', 'The stranger at the door'];

COURSE.de.lessons.push(
{
  t: 'Im Museum', en: 'At the museum',
  hook: 'Who would know about a Roman ring? Anna and Max try the museum, where a stranger looks at it a little too long.',
  lines: [
    { w: [['Heute', 'today'], ['gehen', 'go (with “we”)'], ['wir', 'we'], ['ins', 'into the'], ['Museum.', 'museum']], en: 'Today we’re going to the museum.', s: ['museum', ['anna', 115, 1.05, 'laugh'], ['max', 285, 1.05]] },
    { w: [['Eine', 'a (for die words)', 1], ['Frau', 'woman, Ms'], ['arbeitet', 'works'], ['hier.', 'here']], en: 'A woman works here.', s: ['museum', ['weber', 200, 1.3]] },
    { w: [['Guten', 'good'], ['Tag!', 'day'], ['Wie', 'how'], ['heißen', 'are called (with “Sie”)'], ['Sie?', 'you (polite)', 1]], en: 'Good day! What’s your name?', s: ['museum', ['anna', 295, .95], ['weber', 125, 1.2, 'laugh']] },
    { w: [['Ich', 'I'], ['heiße', 'am called'], ['Anna.', 'a name', 1]], en: 'My name is Anna.', s: ['museum', ['anna', 200, 1.3]] },
    { w: [['Und', 'and'], ['das', 'this, that'], ['ist', 'is'], ['der', 'the (for der words)', 1], ['Ring.', 'ring']], en: 'And this is the ring.', s: ['museum', ['anna', 130, 1.15], ['ring', 285, 165, 1.8]] },
    { w: [['Woher', 'where from'], ['haben', 'have (with “Sie” or “we”)'], ['Sie', 'you (polite)', 1], ['den', 'the (der word receiving the action)', 1], ['Ring?', 'ring']], en: 'Where did you get the ring?', s: ['museum', ['weber', 140, 1.3, 'shock'], ['ring', 290, 170, 1.5]] }
  ],
  notice: { q: 'Two ways to say “you”', lines: ['Wie heißt du?', 'Wie heißen Sie?'], t: 'The second is what Ms Weber said to Anna, whom she’d never met.' },
  rule: { t: 'Use du with friends and Sie with strangers.', b: 'Polite Sie always has a capital S, and its verb ends in -en, just like the one for wir.' },
  asks: [
    { q: 'Who works at the museum?', o: ['A woman', 'Anna’s mother', 'Max’s father', 'An old man'], why: '“Eine Frau arbeitet hier.”' },
    { q: 'What does she want to know?', o: ['Where the ring came from', 'What the ring costs', 'Who Julia was', 'What time it is'], why: 'Woher means “from where”.' }
  ],
  fit: { s: ['museum', ['weber', 200, 1.3]], o: ['Eine Frau arbeitet hier.', 'Ein Mann arbeitet hier.', 'Anna arbeitet hier.', 'Max öffnet die Tür.'], h: 'This isn’t Anna. Is it a man or a woman?' },
  gaps: [
    { say: 'Wie heißen ___?', en: 'What’s your name? (to a stranger)', o: ['Sie', 'du', 'ich', 'wir'], h: 'Be polite.', why: 'heißen goes with polite Sie.' },
    { say: 'Ich ___ Anna.', en: 'My name is Anna.', o: ['heiße', 'heißt', 'heißen', 'arbeitet'], h: 'What do ich verbs end in?', why: 'ich ends in -e: ich heiße.' },
    { say: 'Heute ___ wir ins Museum.', en: 'Today we’re going to the museum.', o: ['gehen', 'lesen', 'lernen', 'sind'], h: 'It sounds like “go”.', why: 'gehen means “go”.' }
  ],
  build: { en: 'What’s your name? (to a friend)', a: ['Wie', 'heißt', 'du'], x: ['Sie', 'heißen', 'Wer'], h: 'A friend is du. German asks “how”, not “who”.', why: 'Wie heißt du? Literally: how are you called?' },
  turn: turn(['Wer bist du?', 'Who are you? (polite)', 'Wer sind Sie?', 'du bist becomes Sie sind.']),
  talk: talk(['Wie heißen Sie?', ['Ich heiße Max.', 'Sie heißt Anna.', 'Das ist der Ring.', 'Heute gehen wir ins Museum.'], 'You’re asked your own name, so start with ich.']),
  end: 'Ms Weber locks the door behind them.'
},
{
  t: 'Kein Zufall', en: 'No coincidence',
  hook: 'Ms Weber says she’s busy. Then she turns the ring towards the light.',
  lines: [
    { w: [['Haben', 'have (with “Sie” or “we”)'], ['Sie', 'you (polite)', 1], ['Zeit?', 'time']], en: 'Do you have time?', s: ['museum', ['weber', 300, .95, 'odd'], ['max', 130, 1.2]] },
    { w: [['Nein,', 'no'], ['ich', 'I'], ['habe', 'have (with “I”)'], ['keine', 'no, not a (for die words)', 1], ['Zeit.', 'time']], en: 'No, I have no time.', s: ['museum', ['weber', 200, 1.3, 'odd']] },
    { w: [['Aber', 'but'], ['das', 'this, that'], ['ist', 'is'], ['Gold!', 'gold']], en: 'But that’s gold!', s: ['museum', ['glow', 285, 160, 1], ['ring', 285, 170, 2], ['weber', 120, 1.15, 'shock']] },
    { w: [['Der', 'the (for der words)', 1], ['Ring', 'ring'], ['ist', 'is'], ['nicht', 'not'], ['neu.', 'new']], en: 'The ring isn’t new.', s: ['museum', ['ring', 200, 160, 2.6]] },
    { w: [['Ich', 'I'], ['kenne', 'know (a person or thing)'], ['den', 'the (der word receiving the action)', 1], ['Stein.', 'stone']], en: 'I know that stone.', s: ['museum', ['weber', 140, 1.25, 'odd'], ['gem', 290, 160, 2.2]] },
    { w: [['Ich', 'I'], ['habe', 'have (with “I”)'], ['ein', 'a (for das words)', 1], ['Bild.', 'picture']], en: 'I have a picture.', s: ['museum', ['weber', 110, 1.15], ['cloth', 285, 235, 1.3]] }
  ],
  notice: { q: 'Two ways to say “not”', lines: ['Ich habe keine Zeit.', 'Der Ring ist nicht neu.'], t: 'What comes straight after each one?' },
  rule: { t: 'kein means “not a” or “no”. nicht means “not”.', b: 'Use kein before a noun that would have ein, or nothing at all. Use nicht for everything else. And kein takes the same endings as ein.' },
  asks: [
    { q: 'What does Ms Weber say at first?', o: ['She has no time', 'She has no money', 'She’s never seen a ring', 'She’ll call the police'], why: '“Ich habe keine Zeit.”' },
    { q: 'What does she recognise?', o: ['The stone', 'The letter', 'Anna', 'The key'], why: '“Ich kenne den Stein.”' }
  ],
  fit: { s: ['museum', ['glow', 285, 160, 1], ['ring', 285, 170, 2], ['weber', 120, 1.15, 'shock']], o: ['Aber das ist Gold!', 'Das ist kein Ring.', 'Das ist ein Brief.', 'Das ist Latein!'], h: 'Look at the colour.' },
  gaps: [
    { say: 'Ich habe ___ Zeit.', en: 'I have no time.', o: ['keine', 'nicht', 'kein', 'nein'], h: 'Zeit is a noun, and a die word.', why: 'die Zeit, so keine Zeit.' },
    { say: 'Der Ring ist ___ neu.', en: 'The ring isn’t new.', o: ['nicht', 'kein', 'keine', 'nein'], h: 'New isn’t a noun.', why: 'nicht goes with everything that isn’t a noun.' },
    { say: '___ das ist Gold!', en: 'But that’s gold!', o: ['Aber', 'Und', 'Wer', 'Hier'], h: 'She’s changing her mind.', why: 'aber means “but”.' }
  ],
  build: { en: 'Max has no key.', a: ['Max', 'hat', 'keinen', 'Schlüssel'], x: ['nicht', 'kein', 'habe'], h: 'Remember “einen Schlüssel”? Kein copies ein.', why: 'einen becomes keinen.' },
  turn: turn(['Das ist ein Ring.', 'That is not a ring.', 'Das ist kein Ring.', 'ein becomes kein.']),
  talk: talk(['Haben Sie Zeit?', ['Nein, ich habe keine Zeit.', 'Der Ring ist sehr alt.', 'Ich heiße Max.', 'Das ist Gold!'], 'The question is about time.']),
  end: 'She pulls the cloth off a painting nobody is allowed to see.'
},
{
  t: 'Das Bild', en: 'The picture',
  hook: 'The painting is Roman. The paint is cracked, but the faces are clear.',
  lines: [
    { w: [['Auf', 'on'], ['dem', 'the (das or der word, saying where)', 1], ['Bild', 'picture'], ['ist', 'is'], ['eine', 'a (for die words)', 1], ['Frau.', 'woman, Ms']], en: 'In the picture there’s a woman.', s: ['museum', ['frame', 200, 235, 1.7]] },
    { w: [['Sie', 'she'], ['trägt', 'wears'], ['den', 'the (der word receiving the action)', 1], ['Ring!', 'ring']], en: 'She’s wearing the ring!', s: ['museum', ['anna', 95, 1, 'shock'], ['frame', 270, 235, 1.4], ['glow', 330, 190, .45], ['ring', 330, 188, .8]] },
    { w: [['Neben', 'next to'], ['der', 'the (die word, saying where)', 1], ['Frau', 'woman, Ms'], ['steht', 'stands, is written'], ['ein', 'a (for das words)', 1], ['Kind.', 'child']], en: 'Next to the woman stands a child.', s: ['museum', ['frameKid', 200, 235, 1.7]] },
    { w: [['Das', 'the (for das words)', 1], ['Kind', 'child'], ['ist', 'is'], ['ein', 'a (for das words)', 1], ['Mädchen.', 'girl']], en: 'The child is a girl.', s: ['museum', ['max', 95, 1], ['frameKid', 270, 235, 1.4]] },
    { w: [['Ist', 'is'], ['das', 'this, that'], ['Julia?', 'a name', 1]], en: 'Is that Julia?', s: ['museum', ['anna', 140, 1.25, 'shock'], ['think', 300, 82, 1, 'iulia']] },
    { w: [['Dann', 'then'], ['ist', 'is'], ['die', 'the (for die words)', 1], ['Frau', 'woman, Ms'], ['ihre', 'her'], ['Mutter.', 'mother']], en: 'Then the woman is her mother.', s: ['veil', ['mater', 200, 1.35]] }
  ],
  notice: { q: '“The” changes again', lines: ['das Bild', 'auf dem Bild'], t: 'Now we’re saying where something is.' },
  rule: { t: 'To say where, der and das become dem, and die becomes der.', b: 'das Bild, auf dem Bild. die Frau, neben der Frau. It happens after words like in, auf and neben when nothing is moving.' },
  asks: [
    { q: 'What is the woman wearing?', o: ['The ring', 'A crown', 'A key', 'Nothing special'], why: '“Sie trägt den Ring!”' },
    { q: 'Who do they think the child is?', o: ['Julia', 'Anna', 'Ms Weber', 'Marcus'], why: 'So the woman must be Julia’s mother.' }
  ],
  fit: { s: ['museum', ['frame', 200, 235, 1.7]], o: ['Auf dem Bild ist eine Frau.', 'Auf dem Bild ist ein Mann.', 'Das Bild ist neu.', 'Anna trägt den Ring.'], h: 'Who is in the frame?' },
  gaps: [
    { say: 'Auf ___ Bild ist eine Frau.', en: 'In the picture there’s a woman.', o: ['dem', 'das', 'den', 'die'], h: 'It’s das Bild, and we’re saying where.', why: 'das becomes dem.' },
    { say: 'Neben ___ Frau steht ein Kind.', en: 'Next to the woman stands a child.', o: ['der', 'die', 'dem', 'den'], h: 'It’s die Frau, and we’re saying where.', why: 'die becomes der.' },
    { say: 'Sie ___ den Ring!', en: 'She’s wearing the ring!', o: ['trägt', 'heißt', 'steht', 'geht'], h: 'It isn’t “stands” and it isn’t “is called”.', why: 'trägt means “wears” or “carries”.' }
  ],
  build: { en: 'The key is in the chest.', a: ['Der', 'Schlüssel', 'ist', 'in', 'der', 'Kiste'], x: ['die', 'dem', 'den'], h: 'die Kiste, but saying where.', why: 'in der Kiste.' },
  turn: turn(['Das ist die Tür.', 'Max is standing next to the door.', 'Max steht neben der Tür.', 'die Tür becomes neben der Tür.']),
  talk: talk(['Wer ist auf dem Bild?', ['Eine Frau und ein Kind.', 'In der Kiste.', 'Ich habe ein Bild.', 'Heute und morgen.'], 'Wer asks for a person.']),
  end: 'Anna goes pale. She’s seen that face before.'
},
{
  t: 'Meine Mutter', en: 'My mother',
  hook: 'Anna takes out her phone and holds a photo next to the painting.',
  lines: [
    { w: [['Das', 'this, that'], ['ist', 'is'], ['meine', 'my (for die words)', 1], ['Mutter.', 'mother']], en: 'This is my mother.', s: ['museum', ['anna', 130, 1.2], ['phone', 285, 170, 1.5]] },
    { w: [['Meine', 'my (for die words)', 1], ['Mutter', 'mother'], ['heißt', 'is called'], ['auch', 'also, too'], ['Julia!', 'a name', 1]], en: 'My mother is called Julia too!', s: ['museum', ['max', 300, 1, 'shock'], ['anna', 130, 1.2, 'shock']] },
    { w: [['Und', 'and'], ['dein', 'your (for der words)', 1], ['Vater?', 'father']], en: 'And your father?', s: ['museum', ['max', 290, 1.05], ['anna', 120, 1.1, 'odd']] },
    { w: [['Mein', 'my (for der words)', 1], ['Vater', 'father'], ['wohnt', 'lives'], ['in', 'in'], ['Rom.', 'a city', 1]], en: 'My father lives in Rome.', s: ['museum', ['max', 140, 1.25], ['think', 300, 82, 1, 'papa']] },
    { w: [['Er', 'he'], ['liest', 'reads'], ['Latein.', 'Latin']], en: 'He reads Latin.', s: ['office', ['papa', 130, 1.2], ['letter', 285, 175, 1.2]] },
    { w: [['Wir', 'we'], ['brauchen', 'need'], ['deinen', 'your (der word receiving the action)', 1], ['Vater!', 'father']], en: 'We need your father!', s: ['museum', ['anna', 130, 1.25, 'laugh'], ['max', 300, 1, 'odd']] }
  ],
  notice: { q: 'You know these endings', lines: ['ein Mann', 'mein Vater', 'eine Frau', 'meine Mutter'], t: 'Cover the first letter of mein.' },
  rule: { t: 'mein and dein work exactly like ein.', b: 'ein Vater, mein Vater. eine Mutter, meine Mutter. einen Vater, meinen Vater. Learn ein once and you get my and your for free.' },
  asks: [
    { q: 'What’s strange about Anna’s mother?', o: ['She’s called Julia too', 'She lives in Rome', 'She owns the ring', 'She’s in the painting'], why: '“Meine Mutter heißt auch Julia!”' },
    { q: 'Why do they need Max’s father?', o: ['He reads Latin', 'He has a car', 'He runs the museum', 'He knows Ms Weber'], why: '“Er liest Latein.”' }
  ],
  fit: { s: ['museum', ['anna', 130, 1.2], ['phone', 285, 170, 1.5]], o: ['Das ist meine Mutter.', 'Das ist mein Vater.', 'Das ist dein Brief.', 'Das ist meine Tür.'], h: 'Who is on the phone screen?' },
  gaps: [
    { say: '___ Vater wohnt in Rom.', en: 'My father lives in Rome.', o: ['Mein', 'Meine', 'Dein', 'Meinen'], h: 'der Vater, so think of “ein”.', why: 'ein Vater, mein Vater.' },
    { say: '___ Mutter heißt auch Julia!', en: 'My mother is called Julia too!', o: ['Meine', 'Mein', 'Deine', 'Meinen'], h: 'die Mutter, so think of “eine”.', why: 'eine Mutter, meine Mutter.' },
    { say: 'Wir brauchen ___ Vater!', en: 'We need your father!', o: ['deinen', 'dein', 'deine', 'meinen'], h: 'He’s receiving the action: einen …', why: 'einen Vater, deinen Vater.' }
  ],
  build: { en: 'Your mother lives in Trier.', a: ['Deine', 'Mutter', 'wohnt', 'in', 'Trier'], x: ['Dein', 'heißt', 'Vater'], h: 'eine Mutter, so …', why: 'Deine Mutter wohnt in Trier.' },
  turn: turn(['Mein Vater wohnt in Rom.', 'My mother lives in Rome.', 'Meine Mutter wohnt in Rom.', 'mein Vater, meine Mutter.']),
  talk: talk(['Wo wohnt dein Vater?', ['Er wohnt in Rom.', 'Er liest Latein.', 'Meine Mutter heißt Julia.', 'Das ist mein Vater.'], 'Wo asks for a place.']),
  end: 'Max hasn’t called his father in two years.'
},
{
  t: 'Der Anruf', en: 'The call',
  hook: 'It rings for a long time. Then someone in Rome picks up.',
  lines: [
    { w: [['Papa,', 'Dad'], ['kannst', 'can (with “you”)'], ['du', 'you'], ['uns', 'us'], ['helfen?', 'help']], en: 'Dad, can you help us?', s: ['street', ['max', 170, 1.3, 'odd'], ['phonePapa', 290, 170, 1.2]] },
    { w: [['Ich', 'I'], ['muss', 'must, have to'], ['jetzt', 'now'], ['arbeiten.', 'work']], en: 'I have to work now.', s: ['office', ['papa', 200, 1.3, 'odd']] },
    { w: [['Wir', 'we'], ['wollen', 'want to (with “we”)'], ['einen', 'a (der word receiving the action)', 1], ['Brief', 'letter'], ['lesen.', 'read']], en: 'We want to read a letter.', s: ['street', ['anna', 105, 1.05], ['max', 295, 1.05], ['letter', 200, 175, 1.1]] },
    { w: [['Ihr', 'you (more than one)'], ['könnt', 'can (with “ihr”)'], ['nach', 'to (a city)'], ['Rom', 'a city', 1], ['kommen.', 'come']], en: 'You can come to Rome.', s: ['office', ['papa', 200, 1.3, 'laugh']] },
    { w: [['Wann', 'when'], ['fährt', 'goes, leaves'], ['der', 'the (for der words)', 1], ['Zug?', 'train']], en: 'When does the train leave?', s: ['street', ['anna', 140, 1.25, 'laugh'], ['think', 300, 82, 1, 'train']] },
    { w: [['Er', 'he, it'], ['fährt', 'goes, leaves'], ['heute', 'today'], ['Nacht.', 'night']], en: 'It leaves tonight.', s: ['station', ['train', 200, 250, 1.25]] }
  ],
  notice: { q: 'Where did “lesen” go?', lines: ['Wir lesen einen Brief.', 'Wir wollen einen Brief lesen.'], t: 'One small word pushed it all the way to the end.' },
  rule: { t: 'can, must and want send the other verb to the end.', b: 'Wir wollen … lesen. Ich muss … arbeiten. You hold your breath until the last word, and that’s what makes German sound like German.' },
  asks: [
    { q: 'What is Max’s father doing?', o: ['Working', 'Sleeping', 'Travelling', 'Reading a letter'], why: '“Ich muss jetzt arbeiten.”' },
    { q: 'When does the train leave?', o: ['Tonight', 'Tomorrow', 'Right now', 'In two days'], why: 'heute Nacht is “tonight”.' }
  ],
  fit: { s: ['office', ['papa', 200, 1.3, 'odd']], o: ['Ich muss jetzt arbeiten.', 'Ich heiße Anna.', 'Wir gehen ins Museum.', 'Ich habe einen Zug.'], h: 'He’s at a desk, and he looks busy.' },
  gaps: [
    { say: 'Wir wollen einen Brief ___.', en: 'We want to read a letter.', o: ['lesen', 'liest', 'lernen', 'haben'], h: 'After wollen, the verb takes its basic -en form.', why: 'wollen … lesen.' },
    { say: 'Ich ___ jetzt arbeiten.', en: 'I have to work now.', o: ['muss', 'kannst', 'wollen', 'habe'], h: 'It sounds like “must”.', why: 'ich muss means “I must” or “I have to”.' },
    { say: '___ fährt der Zug?', en: 'When does the train leave?', o: ['Wann', 'Wer', 'Wo', 'Was'], h: 'Wer is “who”, wo is “where” …', why: 'wann means “when”.' }
  ],
  build: { en: 'We want to learn Latin.', a: ['Wir', 'wollen', 'Latein', 'lernen'], x: ['muss', 'lesen', 'Brief'], h: 'What does wollen do to the other verb?', why: 'lernen goes to the end.' },
  turn: turn(['Wir lesen den Brief.', 'We want to read the letter.', 'Wir wollen den Brief lesen.', 'wollen takes second place and lesen goes to the end.']),
  talk: talk(['Wann fährt der Zug?', ['Heute Nacht.', 'Nach Rom.', 'Mein Vater.', 'In der Kiste.'], 'Wann asks for a time.']),
  end: 'They have four hours to pack.'
},
{
  t: 'Der Zug', en: 'The train',
  hook: 'Platform 11, nearly midnight. The night train to Rome is already there.',
  lines: [
    { w: [['Wir', 'we'], ['haben', 'have (with “Sie” or “we”)'], ['den', 'the (der word receiving the action)', 1], ['Zug', 'train'], ['gefunden.', 'found']], en: 'We’ve found the train.', s: ['station', ['train', 200, 250, 1.25], ['anna', 95, .95, 'laugh'], ['max', 305, .95, 'laugh']] },
    { w: [['Max', 'a name', 1], ['hat', 'has'], ['den', 'the (der word receiving the action)', 1], ['Brief', 'letter'], ['vergessen!', 'forgotten']], en: 'Max has forgotten the letter!', s: ['station', ['max', 300, 1, 'shock'], ['anna', 130, 1.25, 'shock']] },
    { w: [['Nein,', 'no'], ['ich', 'I'], ['habe', 'have (with “I”)'], ['ihn', 'him, it'], ['hier.', 'here']], en: 'No, I have it here.', s: ['station', ['max', 140, 1.25, 'laugh'], ['letter', 285, 175, 1.2]] },
    { w: [['Der', 'the (for der words)', 1], ['Zug', 'train'], ['ist', 'is'], ['lang.', 'long']], en: 'The train is long.', s: ['station', ['train', 200, 250, 1.6]] },
    { w: [['Ich', 'I'], ['habe', 'have (with “I”)'], ['keine', 'no, not a (for die words)', 1], ['Angst.', 'fear']], en: 'I’m not scared.', s: ['station', ['max', 200, 1.3]] },
    { w: [['Wir', 'we'], ['kommen,', 'come'], ['Julia!', 'a name', 1]], en: 'We’re coming, Julia!', s: ['veil2', ['anna', 100, 1.05, 'laugh'], ['iulia', 300, 1.05, 'laugh']] }
  ],
  notice: { q: 'Something already happened', lines: ['Max findet den Ring.', 'Max hat den Ring gefunden.'], t: 'Now, and then. Look at both ends of the second sentence.' },
  rule: { t: 'The past takes two verbs: haben in second place, the action at the end.', b: 'Wir haben … gefunden. Max hat … vergessen. This is how Germans talk about yesterday.' },
  asks: [
    { q: 'What does Anna think Max forgot?', o: ['The letter', 'The ring', 'The tickets', 'His phone'], why: '“Max hat den Brief vergessen!”' },
    { q: 'How does Max feel now?', o: ['Not scared', 'Scared', 'Angry', 'Tired'], why: 'Remember the cellar? “Max hat Angst.” Not any more.' }
  ],
  fit: { s: ['station', ['train', 200, 250, 1.6]], o: ['Der Zug ist lang.', 'Der Brief ist lang.', 'Die Tür ist zu.', 'Das Museum ist neu.'], h: 'What is it, and what’s it like?' },
  gaps: [
    { say: 'Wir ___ den Zug gefunden.', en: 'We’ve found the train.', o: ['haben', 'sind', 'hat', 'wollen'], h: 'Which verb helps to make the past?', why: 'wir haben … gefunden.' },
    { say: 'Max hat den Brief ___!', en: 'Max has forgotten the letter!', o: ['vergessen', 'gefunden', 'lesen', 'kommen'], h: 'It sounds a little like “forgotten”.', why: 'vergessen means “forgotten”.' },
    { say: 'Nein, ich habe ___ hier.', en: 'No, I have it here. (the letter)', o: ['ihn', 'er', 'sie', 'den'], h: 'der Brief receives the action. Der becomes den, and er becomes …', why: 'er becomes ihn.' }
  ],
  build: { en: 'Anna has found the key.', a: ['Anna', 'hat', 'den', 'Schlüssel', 'gefunden'], x: ['findet', 'der', 'ist'], h: 'hat in second place. What goes last?', why: 'gefunden goes to the end.' },
  turn: turn(['Anna findet den Brief.', 'Anna has found the letter.', 'Anna hat den Brief gefunden.', 'hat … gefunden.']),
  talk: talk(['Hast du den Brief?', ['Ich habe ihn hier.', 'Der Zug ist lang.', 'Ich bin der Brief.', 'Wann fährt der Zug?'], 'den Brief becomes ihn.']),
  end: 'The doors close. Next stop: the place Julia was trying to reach.'
});

COURSE.la.lessons.push(
{
  t: 'Vir', en: 'The man',
  hook: 'Remember the shape behind the column? It’s back, and this time it’s standing in the street outside.',
  lines: [
    { w: [['Vir', 'man'], ['in', 'in, on'], ['viā', 'street (after “in”)', 1], ['stat.', 'stands']], en: 'A man is standing in the street.', s: ['night', ['moon', 320, 46, .9], ['shadow', 200, 1.3]] },
    { w: [['Vir', 'man'], ['magnus', 'big (a boy or man)'], ['est.', 'is']], en: 'The man is big.', s: ['night', ['shadow', 250, 1.7], ['marcus', 80, .8, 'shock']] },
    { w: [['Iānua', 'house door'], ['magna', 'big (a girl or woman word)', 1], ['est.', 'is']], en: 'The door is big.', s: ['atrium', ['door', 200, 262, 1.75]] },
    { w: [['Mārcus', 'Marcus, a name', 1], ['iānuam', 'house door (receiving the action)', 1], ['claudit.', 'shuts']], en: 'Marcus shuts the door.', s: ['atrium', ['door', 280, 262, 1.5], ['marcus', 120, 1.15, 'shock']] },
    { w: [['Vir', 'man'], ['Iūliam', 'Julia (receiving the action)', 1], ['vocat.', 'calls']], en: 'The man calls Julia.', s: ['atrium', ['door', 270, 262, 1.5], ['iulia', 110, 1.15, 'shock']] },
    { w: [['Nōmen', 'name'], ['meum', 'my (a thing)'], ['scit!', 'knows']], en: 'He knows my name!', s: ['atrium', ['marcus', 300, 1, 'shock'], ['iulia', 140, 1.25, 'shock']] }
  ],
  notice: { q: 'Big, twice', lines: ['Vir magnus est.', 'Iānua magna est.'], t: 'The same word, dressed to match its partner.' },
  rule: { t: 'A describing word copies the ending of what it describes.', b: 'vir magnus, iānua magna. You’ve done this already: frāter meus, soror mea, nōmen meum.' },
  asks: [
    { q: 'What does Marcus do?', o: ['He shuts the door', 'He opens the door', 'He calls Father', 'He runs into the street'], why: '“Mārcus iānuam claudit.”' },
    { q: 'What frightens Julia most?', o: ['The man knows her name', 'The man has a sword', 'The man is inside', 'The man has the ring'], why: '“Nōmen meum scit!”' }
  ],
  fit: { s: ['atrium', ['door', 280, 262, 1.5], ['marcus', 120, 1.15, 'shock']], o: ['Mārcus iānuam claudit.', 'Vir iānuam claudit.', 'Mārcus ānulum cēlat.', 'Iūlia in viā stat.'], h: 'Who’s by the door?' },
  gaps: [
    { say: 'Vir ___ est.', en: 'The man is big.', o: ['magnus', 'magna', 'meus', 'mea'], h: 'Think of frāter meus.', why: 'vir takes the -us form.' },
    { say: 'Iānua ___ est.', en: 'The door is big.', o: ['magna', 'magnus', 'mea', 'meus'], h: 'Copy the last letter of iānua.', why: 'iānua takes the -a form.' },
    { say: 'Mārcus ___ claudit.', en: 'Marcus shuts the door.', o: ['iānuam', 'iānua', 'viam', 'via'], h: 'The door receives the action.', why: 'iānua becomes iānuam.' }
  ],
  build: { en: 'My sister is big.', a: ['Soror', 'mea', 'magna', 'est'], x: ['magnus', 'meus', 'vir'], any: 1, h: 'Soror is a girl word. Make both words match.', why: 'Soror mea magna est.' },
  turn: turn(['Vir magnus est.', 'The girl is big.', 'Puella magna est.', 'puella, so magna.']),
  talk: talk(['Quis in viā stat?', ['Vir in viā stat.', 'Iānua magna est.', 'Mārcus iānuam claudit.', 'In viā est.'], 'Quis asks for a person.']),
  end: 'Then the man says one more word: “Māter.”'
},
{
  t: 'Nūntius', en: 'The messenger',
  hook: 'Māter. Mother. Julia pulls the door open before Marcus can stop her.',
  lines: [
    { w: [['Nūntius', 'messenger'], ['sum.', 'I am']], en: 'I’m a messenger.', s: ['atrium', ['nuntius', 200, 1.3]] },
    { w: [['Epistulam', 'letter (receiving the action)', 1], ['mātris', 'mother’s'], ['habeō.', 'I have']], en: 'I have a letter from your mother. (I have mother’s letter.)', s: ['atrium', ['nuntius', 140, 1.25], ['letter', 285, 175, 1.2]] },
    { w: [['Māter', 'mother'], ['Iūliae', 'Julia’s', 1], ['in', 'in, on'], ['Italiā', 'Italy (after “in”)', 1], ['est.', 'is']], en: 'Julia’s mother is in Italy.', s: ['sea', ['mater', 200, 1.3]] },
    { w: [['Iūlia', 'Julia, a name', 1], ['epistulam', 'letter (receiving the action)', 1], ['legit.', 'reads']], en: 'Julia reads the letter.', s: ['study', ['iulia', 140, 1.25, 'shock'], ['letter', 270, 185, 1.2]] },
    { w: [['Ānulus', 'ring'], ['mātris', 'mother’s'], ['est!', 'is']], en: 'It’s Mother’s ring!', s: ['study', ['glow', 200, 150, 1], ['ring', 200, 160, 2.6]] },
    { w: [['Iūlia', 'Julia, a name', 1], ['lacrimat.', 'cries']], en: 'Julia cries.', s: ['study', ['iulia', 200, 1.35, 'cry']] }
  ],
  notice: { q: 'Whose is it?', lines: ['Māter in Italiā est.', 'Ānulus mātris est.'], t: 'Mother herself, then something that belongs to her.' },
  rule: { t: 'One ending does the work of “of” and ’s.', b: 'māter becomes mātris: Mother’s. Iūlia becomes Iūliae: Julia’s. So māter Iūliae is “Julia’s mother”.' },
  asks: [
    { q: 'What has the messenger brought?', o: ['A letter from Julia’s mother', 'A new ring', 'A horse', 'Orders for Father'], why: '“Epistulam mātris habeō.”' },
    { q: 'Whose ring is it?', o: ['Her mother’s', 'The messenger’s', 'Her father’s', 'A soldier’s'], why: 'He had dropped it in the hall. It was meant for Julia all along.' }
  ],
  fit: { s: ['study', ['iulia', 140, 1.25, 'shock'], ['letter', 270, 185, 1.2]], o: ['Iūlia epistulam legit.', 'Nūntius epistulam legit.', 'Iūlia ānulum cēlat.', 'Iūlia rīdet.'], h: 'What is she holding?' },
  gaps: [
    { say: 'Ānulus ___ est!', en: 'It’s Mother’s ring!', o: ['mātris', 'māter', 'nūntius', 'epistula'], h: 'The ring belongs to her.', why: 'māter becomes mātris.' },
    { say: 'Māter ___ in Italiā est.', en: 'Julia’s mother is in Italy.', o: ['Iūliae', 'Iūlia', 'Iūliam', 'mātris'], h: '-a becomes -ae to say “Julia’s”.', why: 'māter Iūliae is “Julia’s mother”.' },
    { say: 'Iūlia epistulam ___.', en: 'Julia reads the letter.', o: ['legit', 'scrībit', 'cēlat', 'capit'], h: 'English has “legible”.', why: 'legit means “reads”.' }
  ],
  build: { en: 'It’s Julia’s letter.', a: ['Epistula', 'Iūliae', 'est'], x: ['Iūlia', 'mātris', 'epistulam'], any: 1, h: 'Which form means “Julia’s”?', why: 'Epistula Iūliae est.' },
  turn: turn(['Ānulus mātris est.', 'It’s Julia’s ring.', 'Ānulus Iūliae est.', 'Iūlia becomes Iūliae.']),
  talk: talk(['Ubi est māter?', ['In Italiā est.', 'Epistulam habet.', 'Nūntius sum.', 'Māter Iūliae est.'], 'Ubi asks for a place.']),
  end: 'And the ring is locked in a chest beneath the city gate.'
},
{
  t: 'Cāra Iūlia', en: 'Dear Julia',
  hook: 'The letter is short, and the writing gets worse towards the end.',
  lines: [
    { w: [['Cāra', 'dear'], ['Iūlia,', 'Julia, a name', 1]], en: 'Dear Julia,', s: ['sea', ['mater', 130, 1.2], ['letter', 285, 175, 1.2]] },
    { w: [['Tē', 'you (receiving the action)', 1], ['amō.', 'I love']], en: 'I love you.', s: ['sea', ['mater', 200, 1.35, 'laugh']] },
    { w: [['Ānulum', 'ring (receiving the action)', 1], ['tibi', 'to you'], ['dō.', 'I give']], en: 'I’m giving you the ring.', s: ['sea', ['mater', 130, 1.2], ['glow', 285, 165, .8], ['ring', 285, 175, 1.7]] },
    { w: [['Mare', 'sea'], ['magnum', 'big (a thing)', 1], ['est.', 'is']], en: 'The sea is wide.', s: ['sea'] },
    { w: [['Nāvem', 'ship (receiving the action)', 1], ['nōn', 'no, not'], ['habeō.', 'I have']], en: 'I have no ship.', s: ['sea', ['mater', 130, 1.2, 'odd'], ['think', 300, 82, 1, 'ship']] },
    { w: [['Venī', 'come!'], ['ad', 'to, at'], ['mē!', 'me']], en: 'Come to me!', s: ['sea', ['mater', 200, 1.35, 'cry']] }
  ],
  notice: { q: 'Three words for “you”', lines: ['Tū soror mea es.', 'Tē amō.', 'Ānulum tibi dō.'], t: 'You do it, it happens to you, or you’re given something.' },
  rule: { t: 'tū acts, tē receives the action, tibi is given something.', b: 'English keeps one word and adds “to”. Latin changes the word instead. Tē amō is the whole of “I love you”.' },
  asks: [
    { q: 'What does Mother give Julia?', o: ['The ring', 'A ship', 'A dog', 'Money'], why: '“Ānulum tibi dō.”' },
    { q: 'Why can’t Mother come home?', o: ['She has no ship', 'She’s forgotten the way', 'She doesn’t want to', 'She has no letter'], why: '“Nāvem nōn habeō.”' }
  ],
  fit: { s: ['sea'], o: ['Mare magnum est.', 'Via magna est.', 'Lūna in caelō est.', 'Nāvem habeō.'], h: 'There’s nothing here but water.' },
  gaps: [
    { say: '___ amō.', en: 'I love you.', o: ['Tē', 'Tū', 'Tibi', 'Ego'], h: 'You’re receiving the love.', why: 'tē receives the action.' },
    { say: 'Ānulum ___ dō.', en: 'I’m giving you the ring.', o: ['tibi', 'tē', 'tū', 'ego'], h: '“To you.”', why: 'tibi means “to you”.' },
    { say: 'Nāvem nōn ___.', en: 'I have no ship.', o: ['habeō', 'habēs', 'habet', 'dō'], h: 'Which ending means “I”?', why: '-ō means “I”.' }
  ],
  build: { en: 'I’m giving you a letter.', a: ['Epistulam', 'tibi', 'dō'], x: ['tē', 'epistula', 'amō'], any: 1, h: 'The letter receives the action, and you’re given it.', why: 'Epistulam tibi dō.' },
  turn: turn(['Tē amō.', 'I see you.', 'Tē videō.', 'The same tē, with a different verb.']),
  talk: talk(['Venī ad mē!', ['Ad tē veniō!', 'Mare magnum est.', 'Nāvem nōn habeō.', 'Ānulus mātris est.'], 'ad mē is “to me”, ad tē is “to you”.']),
  end: 'Julia folds the letter. She already knows what she’ll do.'
},
{
  t: 'Equī', en: 'The horses',
  hook: 'Italy is weeks away over the mountains. They’ll have to leave before Father wakes.',
  lines: [
    { w: [['Quid', 'what'], ['facimus?', 'we do']], en: 'What do we do?', s: ['study', ['marcus', 130, 1.2, 'odd'], ['iulia', 290, 1.05]] },
    { w: [['Ad', 'to, at'], ['mātrem', 'mother (receiving the action)', 1], ['īmus.', 'we go']], en: 'We’re going to Mother.', s: ['study', ['iulia', 140, 1.25], ['think', 300, 82, 1, 'mater']] },
    { w: [['Pater', 'father'], ['nōs', 'us, we'], ['nōn', 'no, not'], ['audit.', 'hears']], en: 'Father doesn’t hear us.', s: ['study', ['pater', 200, 1.35, 'sleep']] },
    { w: [['Canis', 'dog'], ['quoque', 'also, too'], ['venit.', 'comes']], en: 'The dog is coming too.', s: ['night', ['moon', 60, 46, .9], ['dog', 210, 262, 1.7]] },
    { w: [['Equum', 'horse (receiving the action)', 1], ['nōn', 'no, not'], ['habēmus.', 'we have']], en: 'We don’t have a horse.', s: ['night', ['marcus', 140, 1.25, 'odd'], ['think', 300, 82, 1, 'horse']] },
    { w: [['Nūntius', 'messenger'], ['equōs', 'horses (receiving the action)', 1], ['habet!', 'has']], en: 'The messenger has horses!', s: ['night', ['horse', 300, 262, 1.25], ['horse', 215, 268, 1.35], ['nuntius', 85, 1, 'laugh']] }
  ],
  notice: { q: 'A new person joins in', lines: ['Canem habeō.', 'Canem habēmus.'], t: 'I have a dog. Now it’s both of us.' },
  rule: { t: '-mus means “we”.', b: 'habeō, habēs, habet, habēmus. facimus, īmus. Hear -mus at the end and you know it’s “we”.' },
  asks: [
    { q: 'Who doesn’t notice them leaving?', o: ['Father', 'Marcus', 'The messenger', 'The dog'], why: '“Pater nōs nōn audit.”' },
    { q: 'How will they travel?', o: ['On horseback', 'By ship', 'On foot', 'By cart'], why: '“Nūntius equōs habet!”' }
  ],
  fit: { s: ['night', ['moon', 60, 46, .9], ['dog', 210, 262, 1.7]], o: ['Canis quoque venit.', 'Pater nōs nōn audit.', 'Equum nōn habēmus.', 'Canis in aquā est.'], h: 'Only one animal here, and it’s dry.' },
  gaps: [
    { say: 'Ad mātrem ___.', en: 'We’re going to Mother.', o: ['īmus', 'habēmus', 'facimus', 'venit'], h: 'Three of these mean “we”. Which one is “go”?', why: 'īmus means “we go”.' },
    { say: 'Equum nōn ___.', en: 'We don’t have a horse.', o: ['habēmus', 'habeō', 'habet', 'habēs'], h: 'Look for the “we” ending.', why: '-mus means “we”.' },
    { say: 'Quid ___?', en: 'What do we do?', o: ['facimus', 'īmus', 'vidēs', 'habet'], h: 'English has “fact”, a thing done.', why: 'facimus means “we do”.' }
  ],
  build: { en: 'We don’t have a ship.', a: ['Nāvem', 'nōn', 'habēmus'], x: ['habeō', 'habet', 'equum'], any: 1, h: '“We” ends in -mus.', why: 'Nāvem nōn habēmus.' },
  turn: turn(['Ānulum habeō.', 'We have the ring.', 'Ānulum habēmus.', '-ō is “I”, -mus is “we”.']),
  talk: talk(['Quid facimus?', ['Ad mātrem īmus.', 'Pater puellam vocat.', 'Canis sum.', 'Equus magnus est.'], 'Asked with -mus, answered with -mus.']),
  end: 'There’s only one way out of the city, and it closes at night.'
},
{
  t: 'Mīlitēs', en: 'The soldiers',
  hook: 'The great gate again. The ring is just below their feet, and there are guards at the door.',
  lines: [
    { w: [['Porta', 'gate'], ['clausa', 'shut'], ['est.', 'is']], en: 'The gate is shut.', s: ['night', ['bars', 200, 262, 1]] },
    { w: [['Duo', 'two'], ['mīlitēs', 'soldiers'], ['ad', 'to, at'], ['portam', 'gate (receiving the action)', 1], ['stant.', 'stand (more than one)']], en: 'Two soldiers are standing at the gate.', s: ['night', ['bars', 200, 262, 1], ['miles', 95, 1.05], ['miles', 305, 1.05]] },
    { w: [['Quō', 'where to'], ['ītis?', 'you go (more than one)']], en: 'Where are you going?', s: ['night', ['iulia', 310, .85, 'shock'], ['miles', 140, 1.3, 'odd']] },
    { w: [['Mīlitēs', 'soldiers'], ['canem', 'dog (receiving the action)', 1], ['vident.', 'see (more than one)']], en: 'The soldiers see the dog.', s: ['night', ['miles', 80, .95, 'odd'], ['miles', 320, .95, 'odd'], ['dog', 205, 262, 1.1]] },
    { w: [['Canis', 'dog'], ['currit!', 'runs']], en: 'The dog runs!', s: ['night', ['moon', 60, 46, .9], ['dogRun', 200, 255, 1.7]] },
    { w: [['Mīlitēs', 'soldiers'], ['rīdent.', 'laugh (more than one)']], en: 'The soldiers laugh.', s: ['night', ['miles', 110, 1.1, 'laugh'], ['miles', 290, 1.1, 'laugh']] }
  ],
  notice: { q: 'One soldier, two soldiers', lines: ['Mīles rīdet.', 'Mīlitēs rīdent.'], t: 'Both words changed.' },
  rule: { t: '-t is for one, -nt is for more than one.', b: 'canis currit, mīlitēs currunt. You met this in the first chapter: est for one, sunt for many.' },
  asks: [
    { q: 'What’s standing in their way?', o: ['Two soldiers and a shut gate', 'A river', 'Father', 'A locked chest'], why: '“Duo mīlitēs ad portam stant.”' },
    { q: 'What distracts the soldiers?', o: ['The dog', 'The horses', 'A noise in the cellar', 'Marcus shouting'], why: '“Canis currit!”' }
  ],
  fit: { s: ['night', ['bars', 200, 262, 1], ['miles', 95, 1.05], ['miles', 305, 1.05]], o: ['Duo mīlitēs ad portam stant.', 'Mīles in viā sedet.', 'Canis ad portam stat.', 'Mīlitēs canem habent.'], h: 'Count the people.' },
  gaps: [
    { say: 'Mīlitēs canem ___.', en: 'The soldiers see the dog.', o: ['vident', 'videt', 'videō', 'vidēs'], h: 'There’s more than one soldier.', why: '-nt is for more than one.' },
    { say: 'Canis ___!', en: 'The dog runs!', o: ['currit', 'currunt', 'sedet', 'rīdent'], h: 'There’s only one dog.', why: '-t is for one.' },
    { say: 'Duo ___ ad portam stant.', en: 'Two soldiers are standing at the gate.', o: ['mīlitēs', 'mīles', 'vir', 'canis'], h: 'After “two”, you need more than one.', why: 'mīles is one, mīlitēs is more.' }
  ],
  build: { en: 'The soldiers have the ring.', a: ['Mīlitēs', 'ānulum', 'habent'], x: ['mīles', 'habet', 'ānulus'], any: 1, h: 'More than one soldier, so which ending?', why: 'Mīlitēs ānulum habent.' },
  turn: turn(['Canis currit.', 'The soldiers run.', 'Mīlitēs currunt.', 'currit is one, currunt is more.']),
  talk: talk(['Quō ītis?', ['Ad mātrem īmus.', 'Porta clausa est.', 'Mīlitēs rīdent.', 'Duo sunt.'], 'quō asks “where to”.']),
  end: 'Behind the laughing soldiers, the gate swings open.'
},
{
  t: 'Via longa', en: 'The long road',
  hook: 'There’s no time to go down to the cellar. Ring or road: Julia has to choose.',
  lines: [
    { w: [['Porta', 'gate'], ['aperta', 'open'], ['est.', 'is']], en: 'The gate is open.', s: ['night', ['light', 200, 262, 1]] },
    { w: [['Nunc', 'now'], ['currite!', 'run! (to more than one)']], en: 'Run now!', s: ['night', ['nuntius', 200, 1.3, 'shock']] },
    { w: [['Ānulus', 'ring'], ['hīc', 'here'], ['manet.', 'stays']], en: 'The ring stays here.', s: ['dark', ['chest', 200, 262, 1.5]] },
    { w: [['Via', 'street, road'], ['longa', 'long'], ['est.', 'is']], en: 'The road is long.', s: ['road'] },
    { w: [['Sed', 'but'], ['nōn', 'no, not'], ['timeō.', 'I fear']], en: 'But I’m not afraid.', s: ['road', ['iulia', 200, 1.3]] },
    { w: [['Māter,', 'mother'], ['veniō!', 'I come']], en: 'Mother, I’m coming!', s: ['veil2', ['anna', 100, 1.05, 'laugh'], ['iulia', 300, 1.05, 'laugh']] }
  ],
  notice: { q: 'Giving orders', lines: ['Venī, canis!', 'Nunc currite!'], t: 'One dog. Then everybody.' },
  rule: { t: 'To give an order to a group, add -te.', b: 'venī is “come!” to one, venīte is “come!” to many. currite tells everyone to run.' },
  asks: [
    { q: 'What gets left behind?', o: ['The ring', 'The dog', 'The horses', 'The messenger'], why: 'That’s why it was still there for Anna and Max.' },
    { q: 'How does Julia feel?', o: ['Not afraid', 'Afraid', 'Angry', 'Bored'], why: '“Sed nōn timeō.”' }
  ],
  fit: { s: ['road'], o: ['Via longa est.', 'Porta clausa est.', 'Mare magnum est.', 'Nox est.'], h: 'It’s daytime, and there’s no water.' },
  gaps: [
    { say: 'Nunc ___!', en: 'Run now! (to everyone)', o: ['currite', 'currit', 'currunt', 'curre'], h: 'Orders to a group end in -te.', why: 'curre is to one, currite is to many.' },
    { say: 'Ānulus hīc ___.', en: 'The ring stays here.', o: ['manet', 'manent', 'venit', 'currit'], h: 'One ring. English has “remain”.', why: 'manet means “stays”.' },
    { say: '___ nōn timeō.', en: 'But I’m not afraid.', o: ['Sed', 'Et', 'Quis', 'Nunc'], h: 'It isn’t “and” and it isn’t “now”.', why: 'sed means “but”.' }
  ],
  build: { en: 'The soldiers stay here.', a: ['Mīlitēs', 'hīc', 'manent'], x: ['manet', 'mīles', 'nunc'], any: 1, h: 'One stays: manet. Many stay …', why: 'Mīlitēs hīc manent.' },
  turn: turn(['Venī, canis!', 'Come, soldiers!', 'Venīte, mīlitēs!', 'venī to one, venīte to many.']),
  talk: talk(['Timēsne?', ['Nōn timeō.', 'Via longa est.', 'Currite!', 'Canis timet.'], 'Asked with -s, answered with -ō.']),
  end: 'She didn’t look back, so she never saw who picked up the light in the cellar.'
});
/* The second meeting point: Latin on one side, German on the other, no English. */
COURSE.cross = [['Quis es?', 'Wer bist du?'], ['Quid est hoc?', 'Was ist das?'], ['Via longa est.', 'Der Zug ist lang.'], ['Sed nōn timeō.', 'Ich habe keine Angst.'], ['Māter, veniō!', 'Wir kommen, Julia!']];
}
