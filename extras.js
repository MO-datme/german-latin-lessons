/* Longer reading, grammar tables, listening sets and conversation scenes. Same line format as course.js. */
COURSE.readers = {
de: [
  { t: 'Annas Traum', en: 'Anna’s dream', after: 5, s: ['dark', ['eyes', 290, 150, 1], ['anna', 120, 1.15, 'shock']],
    intro: 'The night after they found the chest, Anna sleeps badly.',
    lines: [
      { w: [['Es', 'it'], ['ist', 'is'], ['Nacht.', 'night']], en: 'It is night.' },
      { w: [['Anna', 'a name'], ['ist', 'is'], ['im', 'in the'], ['Keller.', 'cellar']], en: 'Anna is in the cellar.' },
      { w: [['Da', 'there'], ['steht', 'stands'], ['ein', 'a'], ['Kind.', 'child']], en: 'A child is standing there.' },
      { w: [['Wer', 'who'], ['bist', 'are'], ['du?', 'you']], en: 'Who are you?' },
      { w: [['Das', 'the'], ['Kind', 'child'], ['lacht.', 'laughs']], en: 'The child laughs.' },
      { w: [['Das', 'the'], ['Kind', 'child'], ['hat', 'has'], ['den', 'the'], ['Schlüssel.', 'key']], en: 'The child has the key.' },
      { w: [['Anna', 'a name'], ['öffnet', 'opens'], ['die', 'the'], ['Kiste.', 'chest, box']], en: 'Anna opens the chest.' },
      { w: [['Da', 'there'], ['ist', 'is'], ['ein', 'a'], ['Brief.', 'letter']], en: 'There’s a letter.' },
      { w: [['Der', 'the'], ['Brief', 'letter'], ['ist', 'is'], ['nicht', 'not'], ['alt.', 'old']], en: 'The letter isn’t old.' },
      { w: [['Da', 'there'], ['steht', 'is written'], ['ein', 'a'], ['Name:', 'name'], ['Anna.', 'a name']], en: 'There’s a name on it: Anna.' }
    ],
    asks: [
      { q: 'Who has the key in the dream?', o: ['The child', 'Anna', 'Max', 'Nobody'], why: '“Das Kind hat den Schlüssel.”' },
      { q: 'What’s strange about the letter?', o: ['It’s new, and it has Anna’s name on it', 'It’s in Latin', 'It’s empty', 'It’s from Max'], why: '“Der Brief ist nicht alt. Da steht ein Name: Anna.”' }
    ] },
  { t: 'Max schreibt', en: 'Max writes home', after: 11, s: ['station', ['train', 200, 250, 1.25], ['max', 200, 1.05, 'odd']],
    intro: 'Somewhere in the Alps, Max can’t sleep, so he writes to his father.',
    lines: [
      { w: [['Hallo', 'hello'], ['Papa!', 'Dad']], en: 'Hello Dad!' },
      { w: [['Wir', 'we'], ['sind', 'are'], ['jetzt', 'now'], ['im', 'in the'], ['Zug.', 'train']], en: 'We’re on the train now.' },
      { w: [['Es', 'it'], ['ist', 'is'], ['Nacht,', 'night'], ['und', 'and'], ['Anna', 'a name'], ['schläft.', 'sleeps']], en: 'It’s night, and Anna is asleep.' },
      { w: [['Ich', 'I'], ['kann', 'can'], ['nicht', 'not'], ['schlafen.', 'sleep']], en: 'I can’t sleep.' },
      { w: [['Neben', 'next to'], ['Anna', 'a name'], ['sitzt', 'sits'], ['eine', 'a'], ['Frau.', 'woman']], en: 'A woman is sitting next to Anna.' },
      { w: [['Sie', 'she'], ['liest', 'reads'], ['ein', 'a'], ['Buch.', 'book']], en: 'She’s reading a book.' },
      { w: [['Auf', 'on'], ['dem', 'the'], ['Buch', 'book'], ['steht', 'is written'], ['ein', 'a'], ['Name.', 'name']], en: 'There’s a name on the book.' },
      { w: [['Die', 'the'], ['Frau', 'woman'], ['heißt', 'is called'], ['auch', 'also'], ['Julia!', 'a name']], en: 'The woman is called Julia too!' },
      { w: [['Das', 'that'], ['ist', 'is'], ['kein', 'not a'], ['Zufall.', 'coincidence']], en: 'That’s no coincidence.' },
      { w: [['Morgen', 'tomorrow'], ['sind', 'are'], ['wir', 'we'], ['in', 'in'], ['Rom.', 'a city']], en: 'Tomorrow we’ll be in Rome.' }
    ],
    asks: [
      { q: 'What is Anna doing?', o: ['Sleeping', 'Reading', 'Writing a letter', 'Talking to the woman'], why: '“Anna schläft.”' },
      { q: 'Why does Max feel uneasy?', o: ['The stranger is called Julia', 'He forgot the letter', 'The train has stopped', 'His father isn’t in Rome'], why: '“Die Frau heißt auch Julia!”' }
    ] }
],
la: [
  { t: 'Rēx canum', en: 'King of the dogs', after: 5, s: ['night', ['moon', 60, 46, .9], ['dogRing', 215, 262, 1.9]],
    intro: 'After a night like that, Marcus has a very odd dream.',
    lines: [
      { w: [['Nox', 'night'], ['est.', 'is']], en: 'It’s night.' },
      { w: [['Mārcus', 'a name'], ['in', 'in'], ['viā', 'street'], ['stat.', 'stands']], en: 'Marcus is standing in the street.' },
      { w: [['Canis', 'dog'], ['magnus', 'big'], ['venit.', 'comes']], en: 'A big dog comes.' },
      { w: [['Mārcus', 'a name'], ['rogat:', 'asks'], ['Quis', 'who'], ['es?', 'are you']], en: 'Marcus asks: Who are you?' },
      { w: [['Rēx', 'king'], ['canum', 'of dogs'], ['sum!', 'I am']], en: 'I’m the king of the dogs!' },
      { w: [['Ānulus', 'ring'], ['meus', 'my'], ['est.', 'is']], en: 'The ring is mine.' },
      { w: [['Et', 'and'], ['tū', 'you'], ['in', 'in'], ['aquā', 'water'], ['sedēs.', 'you sit']], en: 'And you’re sitting in water.' },
      { w: [['Mārcus', 'a name'], ['aquam', 'water (receiving the action)'], ['videt.', 'sees']], en: 'Marcus sees the water.' },
      { w: [['Nōn', 'not'], ['canis', 'dog'], ['est,', 'is'], ['sed', 'but'], ['Iūlia!', 'a name']], en: 'It isn’t a dog, it’s Julia!' },
      { w: [['Iūlia', 'a name'], ['aquam', 'water (receiving the action)'], ['habet', 'has'], ['et', 'and'], ['rīdet.', 'laughs']], en: 'Julia has water, and she’s laughing.' }
    ],
    asks: [
      { q: 'Who does the dog say he is?', o: ['The king of the dogs', 'Marcus’s father', 'A soldier', 'The messenger'], why: '“Rēx canum sum!”' },
      { q: 'Why was Marcus dreaming about water?', o: ['Julia had just splashed him', 'It was raining', 'He’d fallen in the fountain', 'He was thirsty'], why: '“Iūlia aquam habet et rīdet.”' }
    ] },
  { t: 'Ubi est Mārcus?', en: 'Where’s Marcus?', after: 11, s: ['road', ['horse', 290, 262, 1.25], ['nuntius', 95, 1, 'odd']],
    intro: 'The third night on the road south.',
    lines: [
      { w: [['Via', 'road'], ['longa', 'long'], ['est.', 'is']], en: 'The road is long.' },
      { w: [['Iūlia', 'a name'], ['epistulam', 'letter'], ['mātris', 'mother’s'], ['legit.', 'reads']], en: 'Julia reads Mother’s letter.' },
      { w: [['Nunc', 'now'], ['nox', 'night'], ['venit.', 'comes']], en: 'Now night is coming.' },
      { w: [['Ubi', 'where'], ['est', 'is'], ['Mārcus?', 'a name']], en: 'Where is Marcus?' },
      { w: [['Mārcus', 'a name'], ['hīc', 'here'], ['nōn', 'not'], ['est.', 'is']], en: 'Marcus isn’t here.' },
      { w: [['Nūntius', 'messenger'], ['puerum', 'boy (receiving the action)'], ['vocat.', 'calls']], en: 'The messenger calls the boy.' },
      { w: [['Canis', 'dog'], ['ad', 'to'], ['equōs', 'horses'], ['currit.', 'runs']], en: 'The dog runs to the horses.' },
      { w: [['Mārcus', 'a name'], ['sub', 'under'], ['equō', 'horse (after “sub”)'], ['est!', 'is']], en: 'Marcus is under a horse!' },
      { w: [['Mārcus', 'a name'], ['ibi', 'there'], ['dormit.', 'sleeps']], en: 'Marcus is asleep there.' },
      { w: [['Nunc', 'now'], ['omnēs', 'all, everyone'], ['rīdent.', 'laugh']], en: 'Now everyone laughs.' }
    ],
    asks: [
      { q: 'What goes wrong?', o: ['Marcus is missing', 'The letter is lost', 'The horses run away', 'Soldiers come'], why: '“Mārcus hīc nōn est.”' },
      { q: 'Where was he?', o: ['Asleep under a horse', 'In the city', 'In the water', 'With Father'], why: '“Mārcus sub equō est. Ibi dormit.”' }
    ] }
]};

COURSE.tables = {
de: [
  { t: 'The: der, die, das', head: ['', 'der words', 'die words', 'das words'], rows: [['Doing the action', 'der', 'die', 'das'], ['Receiving it', 'den', 'die', 'das'], ['Saying where', 'dem', 'der', 'dem']] },
  { t: 'A: ein, eine', head: ['', 'der words', 'die words', 'das words'], rows: [['Doing the action', 'ein', 'eine', 'ein'], ['Receiving it', 'einen', 'eine', 'ein']] },
  { t: 'To be, to have, to learn', head: ['', 'sein', 'haben', 'lernen'], rows: [['I', 'bin', 'habe', 'lerne'], ['you (friend)', 'bist', 'hast', 'lernst'], ['he, she, it', 'ist', 'hat', 'lernt'], ['we', 'sind', 'haben', 'lernen'], ['you (friends)', 'seid', 'habt', 'lernt'], ['they, polite you', 'sind', 'haben', 'lernen']] }
],
la: [
  { t: 'To be, to see, to have', head: ['', 'esse', 'vidēre', 'habēre'], rows: [['I', 'sum', 'videō', 'habeō'], ['you', 'es', 'vidēs', 'habēs'], ['he, she, it', 'est', 'videt', 'habet'], ['we', 'sumus', 'vidēmus', 'habēmus'], ['you (many)', 'estis', 'vidētis', 'habētis'], ['they', 'sunt', 'vident', 'habent']] },
  { t: 'Naming words', head: ['', 'girl', 'ring', 'mother'], rows: [['Doing the action', 'puella', 'ānulus', 'māter'], ['Receiving it', 'puellam', 'ānulum', 'mātrem'], ['Of, ’s', 'puellae', 'ānulī', 'mātris'], ['After “in” (where)', 'puellā', 'ānulō', 'mātre']] },
  { t: 'Describing words', head: ['', 'man', 'woman', 'thing'], rows: [['big', 'magnus', 'magna', 'magnum'], ['my', 'meus', 'mea', 'meum'], ['long', 'longus', 'longa', 'longum']] }
]};

/* Words that learners mix up by ear. */
COURSE.ears = {
de: [['ein', 'eine', 'einen'], ['mein', 'meine', 'meinen'], ['dein', 'deine', 'deinen'], ['kein', 'keine', 'keinen'], ['der', 'den', 'dem'], ['bin', 'bist', 'ist', 'sind'], ['habe', 'hast', 'hat', 'haben'], ['heiße', 'heißt', 'heißen'], ['wer', 'wo', 'was', 'wann'], ['lesen', 'lernen', 'liest'], ['ich', 'ihr', 'ihn', 'ihre'], ['lerne', 'lernst', 'lernt', 'lernen'], ['er', 'der', 'wer'], ['dein', 'mein', 'kein', 'ein']],
la: [['via', 'viā', 'viam'], ['aqua', 'aquā', 'aquam'], ['puella', 'puellā', 'puellam', 'puellae'], ['videō', 'vidēs', 'videt', 'vident'], ['habeō', 'habēs', 'habet', 'habent'], ['ānulus', 'ānulum', 'ānulī', 'ānulō'], ['iānua', 'iānuam'], ['quis', 'quid', 'quō'], ['tū', 'tē', 'tibi'], ['sum', 'es', 'est', 'sunt'], ['hic', 'hīc', 'hoc', 'haec'], ['scrībō', 'scrībis', 'scrībit'], ['magnus', 'magna', 'magnum'], ['māter', 'mātris', 'mātrem'], ['currit', 'currunt', 'currite'], ['epistula', 'epistulam']].filter(s => s.length > 2)
};

COURSE.talks = {
de: [
  { who: 'max', bg: 'street', t: 'Meet Max', goal: 'Say hello, tell him your name, and find out how he feels about the cellar.', as: 'Max, friendly and a bit nervous. He met Anna at the Porta Nigra in Trier. He was scared in the dark cellar, where they found a chest with a Roman ring and a Latin letter. Uses du.', open: ['Hallo! Wer bist du?', 'Hello! Who are you?'] },
  { who: 'weber', bg: 'museum', t: 'Convince Ms Weber', goal: 'Get her to look at your ring. She says she has no time.', as: 'Ms Weber, a busy museum curator in Trier, polite but suspicious. The learner has brought a Roman gold ring. She gets interested only when she learns it is old, gold, or came from a cellar. Uses Sie.', open: ['Guten Tag! Haben Sie Zeit?', 'Good day! Do you have time?'], flip: ['Nein, ich habe keine Zeit.', 'No, I have no time.'] },
  { who: 'papa', bg: 'office', t: 'Call Rome', goal: 'Tell Max’s father about the letter, and get him to help.', as: 'Paul, Max’s father, who lives in Rome, reads Latin and works too much. Warm once he hears about an old Latin letter. Uses du.', open: ['Ich muss jetzt arbeiten.', 'I have to work now.'] }
],
la: [
  { who: 'iulia', bg: 'atrium', t: 'Meet Julia', goal: 'Tell her who you are, and find out what she’s hiding.', as: 'Iūlia, a curious girl in Roman Trier about AD 200. She has a brother, Mārcus, a dog, and a gold ring she is hiding from her father.', open: ['Quis es?', 'Who are you?'] },
  { who: 'nuntius', bg: 'night', t: 'Question the messenger', goal: 'Find out whose ring it is and where Julia’s mother is.', as: 'the messenger (nūntius), a tired, kind man who carried a letter and a ring from Iūlia’s mother in Italy to Trier.', open: ['Nūntius sum.', 'I’m a messenger.'] },
  { who: 'miles', bg: 'night', t: 'Get past the soldier', goal: 'Say where you’re going, and talk him into opening the gate.', as: 'a bored Roman soldier (mīles) guarding the shut city gate at night. He opens it if the learner says they are going to their mother, or makes him laugh.', open: ['Quō ītis?', 'Where are you going?'] }
]};
COURSE.talks.de[1].open = COURSE.talks.de[1].flip;
