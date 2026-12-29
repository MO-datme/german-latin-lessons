/* Course content. Edit the stories and questions here.
 *
 * Word entries are [word, meaning]. A third value of 1 keeps the word out of
 * quizzes (names, and forms whose meaning would be ambiguous on its own).
 * Scenes are lists of things to draw, back to front: see scenes.js.
 * In every "o" list the first option is the right answer; the app shuffles them.
 */
globalThis.COURSE = {
de: {
  name: 'German', place: 'Trier, today', chapter: 'The locked cellar',
  lessons: [
  {
    t: 'Ein Mann, eine Frau', en: 'A man, a woman',
    hook: 'A street in Trier, Germany’s oldest city. Two strangers are about to find something nobody has touched for 1,800 years.',
    lines: [
      { w: [['Das', 'this, that'], ['ist', 'is'], ['Anna.', 'a name', 1]], en: 'This is Anna.', s: ['street', ['anna', 200, 1.3], ['tag', 200, 'Anna']] },
      { w: [['Anna', 'a name', 1], ['ist', 'is'], ['eine', 'a (for some words, like Frau)', 1], ['Frau.', 'woman']], en: 'Anna is a woman.', s: ['street', ['w1', 86, .82], ['w2', 314, .82], ['anna', 200, 1.15]] },
      { w: [['Das', 'this, that'], ['ist', 'is'], ['Max.', 'a name', 1]], en: 'This is Max.', s: ['street', ['max', 200, 1.3], ['tag', 200, 'Max']] },
      { w: [['Max', 'a name', 1], ['ist', 'is'], ['ein', 'a (for some words, like Mann)', 1], ['Mann.', 'man']], en: 'Max is a man.', s: ['street', ['m1', 86, .82], ['m2', 314, .82], ['max', 200, 1.15]] },
      { w: [['Ist', 'is'], ['Max', 'a name', 1], ['eine', 'a (for some words, like Frau)', 1], ['Frau?', 'woman'], ['Nein!', 'no']], en: 'Is Max a woman? No!', s: ['street', ['max', 140, 1.25, 'odd'], ['think', 300, 82, 1, 'w1']] },
      { w: [['Anna', 'a name', 1], ['lacht.', 'laughs']], en: 'Anna laughs.', s: ['street', ['max', 288, .95, 'odd'], ['anna', 150, 1.3, 'laugh']] }
    ],
    notice: { q: 'Two words for the same thing', lines: ['ein Mann', 'eine Frau'], t: 'Both mean “a”. What’s different?' },
    rule: { t: 'German has more than one word for “a”.', b: 'Mann takes ein. Frau takes eine. Learn the pair together, like a first name and a surname.' },
    asks: [
      { q: 'Who have you met so far?', o: ['A woman and a man', 'Two women', 'Two men', 'A man and a dog'], why: 'Anna is eine Frau. Max is ein Mann.' },
      { q: 'Why does Anna laugh?', o: ['Someone asked if Max is a woman', 'Max tells a joke', 'Max falls over', 'She sees a dog'], why: '“Ist Max eine Frau? Nein!”' }
    ],
    fit: { s: ['street', ['m1', 86, .82], ['m2', 314, .82], ['max', 200, 1.15]], o: ['Max ist ein Mann.', 'Max ist eine Frau.', 'Anna ist eine Frau.', 'Das ist Anna.'], h: 'Look for the name and the word for “man”.' },
    gaps: [
      { say: 'Anna ist ___ Frau.', en: 'Anna is a woman.', o: ['eine', 'ein', 'ist', 'nein'], h: 'Which “a” came with Frau?', why: 'Frau always goes with eine.' },
      { say: 'Max ist ___ Mann.', en: 'Max is a man.', o: ['ein', 'eine', 'Frau', 'lacht'], h: 'Which “a” came with Mann?', why: 'Mann always goes with ein.' },
      { say: '___ ist Max.', en: 'This is Max.', o: ['Das', 'Eine', 'Nein', 'Frau'], h: 'It’s the word you point with.', why: 'Das ist … means “This is …”.' }
    ],
    build: { en: 'Is Max a man?', a: ['Ist', 'Max', 'ein', 'Mann'], x: ['eine', 'lacht', 'Frau'], h: 'For a question, start with “Ist”.', why: 'Put the verb first to ask a yes-or-no question.' },
    end: 'They haven’t noticed the old gate behind them yet.'
  },
  {
    t: 'Wer bist du?', en: 'Who are you?',
    hook: 'Anna and Max meet under the Porta Nigra, the black Roman gate. There’s something odd in its wall.',
    lines: [
      { w: [['Hallo!', 'hello'], ['Wer', 'who'], ['bist', 'are (with “you”)'], ['du?', 'you']], en: 'Hello! Who are you?', s: ['gate', ['anna', 120, 1.1], ['max', 285, 1.1]] },
      { w: [['Ich', 'I'], ['bin', 'am'], ['Anna.', 'a name', 1]], en: 'I’m Anna.', s: ['gate', ['anna', 200, 1.3, 'laugh']] },
      { w: [['Und', 'and'], ['ich', 'I'], ['bin', 'am'], ['Max.', 'a name', 1]], en: 'And I’m Max.', s: ['gate', ['max', 200, 1.3]] },
      { w: [['Wo', 'where'], ['sind', 'are (with “we”)'], ['wir?', 'we']], en: 'Where are we?', s: ['gate', ['anna', 110, 1, 'odd'], ['max', 290, 1, 'odd']] },
      { w: [['Wir', 'we'], ['sind', 'are (with “we”)'], ['in', 'in'], ['Trier.', 'a city', 1]], en: 'We’re in Trier.', s: ['gate', ['anna', 105, .95], ['max', 295, .95], ['tag', 200, 'Trier']] },
      { w: [['Was', 'what'], ['ist', 'is'], ['das?', 'this, that']], en: 'What’s that?', s: ['cellar', ['door', 285, 255, 1.1], ['anna', 110, 1.15, 'shock']] }
    ],
    notice: { q: 'One verb, four shapes', lines: ['ich bin', 'du bist', 'wir sind'], t: 'English does this too: I am, you are, he is.' },
    rule: { t: '“To be” changes with the person.', b: 'ich bin (I am), du bist (you are), er ist (he is), wir sind (we are). You’ll use these four every day.' },
    asks: [
      { q: 'What does Anna want to know first?', o: ['Who Max is', 'Where the gate is', 'What time it is', 'If Max is German'], why: '“Wer bist du?” means “Who are you?”' },
      { q: 'Which question comes last?', o: ['What is that?', 'Who is that?', 'Where is Max?', 'Is that Anna?'], why: 'Was means “what”. Wer means “who”. Wo means “where”.' }
    ],
    fit: { s: ['cellar', ['door', 285, 255, 1.1], ['anna', 110, 1.15, 'shock']], o: ['Was ist das?', 'Ich bin Max.', 'Wer bist du?', 'Wir sind in Trier.'], h: 'Anna is pointing at a thing, not a person.' },
    gaps: [
      { say: 'Ich ___ Anna.', en: 'I’m Anna.', o: ['bin', 'bist', 'ist', 'sind'], h: 'Ich has its own form. It starts like “be”.', why: 'ich goes with bin.' },
      { say: 'Wer ___ du?', en: 'Who are you?', o: ['bist', 'bin', 'sind', 'ist'], h: 'Du likes words that end in -st.', why: 'du goes with bist.' },
      { say: 'Wir ___ in Trier.', en: 'We’re in Trier.', o: ['sind', 'bin', 'ist', 'bist'], h: 'This one is for more than one person.', why: 'wir goes with sind.' }
    ],
    build: { en: 'Where are you?', a: ['Wo', 'bist', 'du'], x: ['Wer', 'sind', 'bin'], h: 'Start with “where”. Careful: Wer is “who”.', why: 'Wo is “where”, even though it looks like “who”.' },
    end: 'There’s a door at the foot of the gate, and it isn’t on any map.'
  },
  {
    t: 'Die Tür', en: 'The door',
    hook: 'The door is low and very old. Anna wants to go in. Max does not.',
    lines: [
      { w: [['Das', 'this, that'], ['ist', 'is'], ['eine', 'a (for some words, like Tür)', 1], ['Tür.', 'door']], en: 'This is a door.', s: ['cellar', ['door', 200, 262, 1.5]] },
      { w: [['Die', 'the (for eine words)', 1], ['Tür', 'door'], ['ist', 'is'], ['alt.', 'old']], en: 'The door is old.', s: ['cellar', ['door', 270, 262, 1.4], ['max', 100, 1, 'odd']] },
      { w: [['Anna', 'a name', 1], ['öffnet', 'opens'], ['die', 'the (for eine words)', 1], ['Tür.', 'door']], en: 'Anna opens the door.', s: ['cellar', ['doorOpen', 270, 262, 1.4], ['anna', 120, 1.15]] },
      { w: [['Der', 'the (for many ein words)', 1], ['Keller', 'cellar'], ['ist', 'is'], ['dunkel.', 'dark']], en: 'The cellar is dark.', s: ['dark', ['eyes', 130, 160, 1], ['eyes', 270, 150, 1]] },
      { w: [['Das', 'the (for some ein words)', 1], ['Licht', 'light'], ['ist', 'is'], ['klein.', 'small']], en: 'The light is small.', s: ['dark', ['beam', 210, 200, 1], ['anna', 120, 1.1]] },
      { w: [['Max', 'a name', 1], ['hat', 'has'], ['Angst.', 'fear']], en: 'Max is scared. (Max has fear.)', s: ['dark', ['beam', 230, 200, 1], ['max', 150, 1.3, 'shock']] }
    ],
    notice: { q: 'Three words for “the”', lines: ['der Keller', 'die Tür', 'das Licht'], t: 'English has one. German has three.' },
    rule: { t: 'Every German noun belongs to a team: der, die or das.', b: 'There’s rarely a reason, so don’t look for one. Learn “die Tür” as a single word and you’ll never have to guess.' },
    asks: [
      { q: 'Who opens the door?', o: ['Anna', 'Max', 'Nobody', 'An old man'], why: '“Anna öffnet die Tür.”' },
      { q: 'How does Max feel?', o: ['Scared', 'Happy', 'Tired', 'Hungry'], why: 'Germans “have” fear: Max hat Angst.' }
    ],
    fit: { s: ['cellar', ['doorOpen', 270, 262, 1.4], ['anna', 120, 1.15]], o: ['Anna öffnet die Tür.', 'Max öffnet die Tür.', 'Anna hat Angst.', 'Der Keller ist klein.'], h: 'Who is in the picture, and what is she doing?' },
    gaps: [
      { say: '___ Tür ist alt.', en: 'The door is old.', o: ['Die', 'Der', 'Das', 'Ein'], h: 'It was “eine Tür”. Which “the” looks most like eine?', why: 'eine Tür becomes die Tür.' },
      { say: '___ Keller ist dunkel.', en: 'The cellar is dark.', o: ['Der', 'Die', 'Das', 'Eine'], h: 'Listen again in your head: … Keller ist dunkel.', why: 'It’s der Keller.' },
      { say: '___ Licht ist klein.', en: 'The light is small.', o: ['Das', 'Der', 'Die', 'Eine'], h: 'Not der, not die …', why: 'It’s das Licht.' }
    ],
    build: { en: 'The cellar is old.', a: ['Der', 'Keller', 'ist', 'alt'], x: ['Die', 'Tür', 'dunkel'], h: 'Which team is Keller on?', why: 'der Keller, so: Der Keller ist alt.' },
    end: 'Something is standing at the far end of the cellar.'
  },
  {
    t: 'Der Schlüssel', en: 'The key',
    hook: 'A wooden chest. Shut tight. Whoever closed it meant it to stay closed.',
    lines: [
      { w: [['Da', 'there'], ['ist', 'is'], ['eine', 'a (for die words)', 1], ['Kiste.', 'chest, box']], en: 'There’s a chest.', s: ['cellar', ['chest', 200, 262, 1.6]] },
      { w: [['Die', 'the (for die words)', 1], ['Kiste', 'chest, box'], ['ist', 'is'], ['zu.', 'shut']], en: 'The chest is shut.', s: ['cellar', ['anna', 100, 1, 'odd'], ['chest', 260, 262, 1.4]] },
      { w: [['Max', 'a name', 1], ['findet', 'finds'], ['einen', 'a (der word, when it’s found, seen or taken)', 1], ['Schlüssel.', 'key']], en: 'Max finds a key.', s: ['cellar', ['max', 140, 1.2, 'laugh'], ['key', 285, 150, 1.5]] },
      { w: [['Anna', 'a name', 1], ['nimmt', 'takes'], ['den', 'the (der word, when it’s found, seen or taken)', 1], ['Schlüssel.', 'key']], en: 'Anna takes the key.', s: ['cellar', ['max', 310, .95, 'odd'], ['anna', 130, 1.2], ['key', 225, 170, 1.2]] },
      { w: [['Sie', 'she'], ['öffnet', 'opens'], ['die', 'the (for die words)', 1], ['Kiste.', 'chest, box']], en: 'She opens the chest.', s: ['cellar', ['anna', 110, 1.1], ['chestOpen', 265, 262, 1.4]] },
      { w: [['Da', 'there'], ['ist', 'is'], ['ein', 'a (for der words)', 1], ['Ring!', 'ring']], en: 'There’s a ring!', s: ['cellar', ['glow', 200, 150, 1], ['ring', 200, 160, 2.6]] }
    ],
    notice: { q: 'Something happened to “der”', lines: ['Der Schlüssel ist alt.', 'Anna nimmt den Schlüssel.'], t: 'Same key, but now someone is doing something to it.' },
    rule: { t: 'When a der word receives the action, der becomes den.', b: 'And ein becomes einen. Only der words change. Die and das stay exactly as they are.' },
    asks: [
      { q: 'What’s the problem with the chest?', o: ['It’s shut', 'It’s empty', 'It’s broken', 'It’s too heavy'], why: 'zu means “shut”.' },
      { q: 'Who actually finds the key?', o: ['Max', 'Anna', 'They find it together', 'It was in the door'], why: '“Max findet einen Schlüssel.” Then Anna takes it.' }
    ],
    fit: { s: ['cellar', ['max', 140, 1.2, 'laugh'], ['key', 285, 150, 1.5]], o: ['Max findet einen Schlüssel.', 'Anna findet einen Ring.', 'Max öffnet die Kiste.', 'Max findet eine Frau.'], h: 'What is in the picture with Max?' },
    gaps: [
      { say: 'Max findet ___ Schlüssel.', en: 'Max finds a key.', o: ['einen', 'ein', 'eine', 'der'], h: 'The key is being found, so ein needs an ending.', why: 'der Schlüssel receives the action: einen Schlüssel.' },
      { say: 'Anna nimmt ___ Schlüssel.', en: 'Anna takes the key.', o: ['den', 'der', 'die', 'das'], h: 'Der changes one letter.', why: 'der becomes den when it receives the action.' },
      { say: 'Sie öffnet ___ Kiste.', en: 'She opens the chest.', o: ['die', 'der', 'den', 'das'], h: 'It’s die Kiste. Do die words change?', why: 'Die words never change here.' }
    ],
    build: { en: 'Anna finds the ring.', a: ['Anna', 'findet', 'den', 'Ring'], x: ['der', 'die', 'Kiste'], h: 'It’s der Ring, and it’s being found.', why: 'der Ring becomes den Ring.' },
    end: 'Under the ring lies a folded letter.'
  },
  {
    t: 'Der Brief', en: 'The letter',
    hook: 'One ring, one letter. Anna holds the first. Max unfolds the second.',
    lines: [
      { w: [['Was', 'what'], ['hast', 'have (with “you”)'], ['du?', 'you']], en: 'What do you have?', s: ['cellar', ['anna', 120, 1.1], ['max', 285, 1.1, 'odd']] },
      { w: [['Ich', 'I'], ['habe', 'have (with “I”)'], ['einen', 'a (der word receiving the action)', 1], ['Ring.', 'ring']], en: 'I have a ring.', s: ['cellar', ['anna', 140, 1.25], ['ring', 285, 160, 1.7]] },
      { w: [['Und', 'and'], ['ich', 'I'], ['habe', 'have (with “I”)'], ['einen', 'a (der word receiving the action)', 1], ['Brief.', 'letter']], en: 'And I have a letter.', s: ['cellar', ['max', 140, 1.25], ['letter', 290, 160, 1.3]] },
      { w: [['Kannst', 'can (with “you”)'], ['du', 'you'], ['das', 'this, that'], ['lesen?', 'read']], en: 'Can you read that?', s: ['cellar', ['anna', 110, 1, 'odd'], ['max', 300, 1, 'odd'], ['letter', 205, 180, 1]] },
      { w: [['Nein,', 'no'], ['das', 'this, that'], ['ist', 'is'], ['Latein!', 'Latin']], en: 'No, that’s Latin!', s: ['cellar', ['max', 130, 1.25, 'shock'], ['letter', 290, 160, 1.3]] },
      { w: [['Da', 'there'], ['steht', 'stands, is written'], ['ein', 'a (for der words)', 1], ['Name:', 'name'], ['Julia.', 'a name', 1]], en: 'There’s a name: Julia.', s: ['cellar', ['glow', 200, 150, 1], ['letterName', 200, 150, 2.2]] }
    ],
    notice: { q: 'Watch the ending', lines: ['ich habe', 'du hast', 'sie hat'], t: 'You’ve seen this trick before, with bin and bist.' },
    rule: { t: 'The ending tells you who.', b: 'ich ends in -e, du ends in -st, er and sie end in -t. That works for almost every German verb.' },
    asks: [
      { q: 'What does Max have?', o: ['A letter', 'A ring', 'A key', 'Nothing'], why: '“Ich habe einen Brief.”' },
      { q: 'Why can’t they read it?', o: ['It’s in Latin', 'It’s too dark', 'It’s torn', 'It’s empty'], why: '“Nein, das ist Latein!”' }
    ],
    fit: { s: ['cellar', ['max', 140, 1.25], ['letter', 290, 160, 1.3]], o: ['Max hat einen Brief.', 'Max hat einen Ring.', 'Anna hat einen Brief.', 'Max hat Angst.'], h: 'Who is it, and what is he holding?' },
    gaps: [
      { say: 'Ich ___ einen Ring.', en: 'I have a ring.', o: ['habe', 'hast', 'hat', 'bin'], h: 'Ich verbs usually end in -e.', why: 'ich habe.' },
      { say: 'Was ___ du?', en: 'What do you have?', o: ['hast', 'habe', 'hat', 'bist'], h: 'Du verbs end in -st, but this isn’t “to be”.', why: 'du hast. (Du bist would be “you are”.)' },
      { say: '___ du das lesen?', en: 'Can you read that?', o: ['Kannst', 'Hast', 'Bist', 'Was'], h: 'It starts like the English word.', why: 'Kannst du …? means “Can you …?”' }
    ],
    build: { en: 'Do you have a letter?', a: ['Hast', 'du', 'einen', 'Brief'], x: ['habe', 'ein', 'Ring'], h: 'Verb first for a question. And der Brief is receiving the action.', why: 'Hast du … is “Do you have …”, and ein becomes einen.' },
    end: 'A girl called Julia wrote to someone. Nobody ever answered.'
  },
  {
    t: 'Morgen', en: 'Tomorrow',
    hook: 'Back in daylight with a ring, a letter and one name.',
    lines: [
      { w: [['Der', 'the (for der words)', 1], ['Ring', 'ring'], ['ist', 'is'], ['sehr', 'very'], ['alt.', 'old']], en: 'The ring is very old.', s: ['gate', ['ring', 200, 160, 2.4]] },
      { w: [['Wer', 'who'], ['war', 'was'], ['Julia?', 'a name', 1]], en: 'Who was Julia?', s: ['gate', ['anna', 140, 1.2, 'odd'], ['think', 300, 82, 1, 'iulia']] },
      { w: [['Das', 'this, that'], ['wissen', 'know (with “we”)'], ['wir', 'we'], ['nicht.', 'not']], en: 'We don’t know that.', s: ['gate', ['anna', 115, 1.05, 'odd'], ['max', 285, 1.05, 'odd']] },
      { w: [['Jetzt', 'now'], ['lernen', 'learn (with “we”)'], ['wir', 'we'], ['Latein.', 'Latin']], en: 'Now we learn Latin.', s: ['street', ['anna', 115, 1.05, 'laugh'], ['max', 285, 1.05]] },
      { w: [['Morgen', 'tomorrow'], ['lesen', 'read'], ['wir', 'we'], ['den', 'the (der word receiving the action)', 1], ['Brief.', 'letter']], en: 'Tomorrow we read the letter.', s: ['street', ['anna', 90, .95], ['max', 310, .95], ['letter', 200, 170, 1.4]] },
      { w: [['Hallo,', 'hello'], ['Julia!', 'a name', 1]], en: 'Hello, Julia!', s: ['veil', ['anna', 110, 1.15], ['iulia', 290, 1.15]] }
    ],
    notice: { q: 'Find the verb', lines: ['Wir lernen jetzt Latein.', 'Jetzt lernen wir Latein.'], t: 'The words moved. One of them stayed where it was.' },
    rule: { t: 'In a German statement, the verb always comes second.', b: 'You can start with “we”, “now” or “tomorrow”. The verb holds second place and everything else moves around it.' },
    asks: [
      { q: 'What do they decide to do?', o: ['Learn Latin', 'Sell the ring', 'Call the police', 'Close the chest'], why: '“Jetzt lernen wir Latein.” You can join them.' },
      { q: 'When will they read the letter?', o: ['Tomorrow', 'Now', 'Tonight', 'Never'], why: 'morgen means “tomorrow”.' }
    ],
    fit: { s: ['street', ['anna', 90, .95], ['max', 310, .95], ['letter', 200, 170, 1.4]], o: ['Morgen lesen wir den Brief.', 'Wer war Julia?', 'Der Ring ist sehr alt.', 'Jetzt öffnet Max die Tür.'], h: 'What are they holding between them?' },
    gaps: [
      { say: 'Jetzt ___ wir Latein.', en: 'Now we learn Latin.', o: ['lernen', 'lesen', 'sind', 'wissen'], h: 'It sounds like the English word.', why: 'lernen is “learn”. lesen is “read”.' },
      { say: 'Wer ___ Julia?', en: 'Who was Julia?', o: ['war', 'ist', 'hat', 'sind'], h: 'It’s in the past, and it sounds a bit like “was”.', why: 'war means “was”.' },
      { say: '___ lesen wir den Brief.', en: 'Tomorrow we read the letter.', o: ['Morgen', 'Jetzt', 'Nein', 'Sehr'], h: 'Guten Morgen! It also means “morning”.', why: 'morgen means “tomorrow”, and Morgen means “morning”.' }
    ],
    build: { en: 'Tomorrow we learn Latin.', a: ['Morgen', 'lernen', 'wir', 'Latein'], x: ['Jetzt', 'lesen', 'ist'], h: 'Start with “tomorrow”. What must come second?', why: 'The verb holds second place: Morgen lernen wir …' },
    end: 'The answer is in the letter. To read it, you need Latin.'
  }]
},
la: {
  name: 'Latin', place: 'Roman Trier, about AD 200', chapter: 'The hidden ring',
  lessons: [
  {
    t: 'Puella et puer', en: 'A girl and a boy',
    hook: 'The same city, 1,800 years earlier. It’s called Augusta Treverorum, and its great gate is still new.',
    lines: [
      { w: [['Haec', 'this (a girl or woman)'], ['est', 'is'], ['Iūlia.', 'Julia, a name', 1]], en: 'This is Julia.', s: ['atrium', ['iulia', 200, 1.3], ['tag', 200, 'Iūlia']] },
      { w: [['Iūlia', 'Julia, a name', 1], ['puella', 'girl'], ['est.', 'is']], en: 'Julia is a girl.', s: ['atrium', ['g1', 86, .82], ['g2', 314, .82], ['iulia', 200, 1.15]] },
      { w: [['Hic', 'this (a boy or man)'], ['est', 'is'], ['Mārcus.', 'Marcus, a name', 1]], en: 'This is Marcus.', s: ['atrium', ['marcus', 200, 1.3], ['tag', 200, 'Mārcus']] },
      { w: [['Mārcus', 'Marcus, a name', 1], ['puer', 'boy'], ['est.', 'is']], en: 'Marcus is a boy.', s: ['atrium', ['b1', 86, .82], ['b2', 314, .82], ['marcus', 200, 1.15]] },
      { w: [['Estne', 'is …? (-ne makes a question)'], ['Mārcus', 'Marcus, a name', 1], ['puella?', 'girl'], ['Nōn!', 'no, not']], en: 'Is Marcus a girl? No!', s: ['atrium', ['marcus', 140, 1.25, 'odd'], ['think', 300, 82, 1, 'g1']] },
      { w: [['Iūlia', 'Julia, a name', 1], ['rīdet.', 'laughs']], en: 'Julia laughs.', s: ['atrium', ['marcus', 288, .95, 'odd'], ['iulia', 150, 1.3, 'laugh']] }
    ],
    notice: { q: 'Count the words', lines: ['Iūlia puella est.'], t: 'That’s three words. “Julia is a girl” is four. What did Latin leave out?' },
    rule: { t: 'Latin has no word for “a” or “the”.', b: 'Puella can be girl, a girl or the girl, so pick whichever sounds right. The verb likes to come last.' },
    asks: [
      { q: 'Who have you met so far?', o: ['A girl and a boy', 'Two girls', 'Two boys', 'A mother and a son'], why: 'Iūlia puella est. Mārcus puer est.' },
      { q: 'Why does Julia laugh?', o: ['Someone asked if Marcus is a girl', 'Marcus sings', 'Marcus falls over', 'She finds a ring'], why: '“Estne Mārcus puella? Nōn!”' }
    ],
    fit: { s: ['atrium', ['b1', 86, .82], ['b2', 314, .82], ['marcus', 200, 1.15]], o: ['Mārcus puer est.', 'Mārcus puella est.', 'Iūlia rīdet.', 'Haec est Iūlia.'], h: 'Look for the name and the word for “boy”.' },
    gaps: [
      { say: 'Mārcus ___ est.', en: 'Marcus is a boy.', o: ['puer', 'puella', 'haec', 'nōn'], h: 'Puella is “girl”. You need its partner.', why: 'puer means “boy”.' },
      { say: '___ est Mārcus.', en: 'This is Marcus.', o: ['Hic', 'Haec', 'Puella', 'Nōn'], h: 'Haec was for Julia.', why: 'Hic points to a boy, haec to a girl.' },
      { say: 'Estne Mārcus puella? ___!', en: 'Is Marcus a girl? No!', o: ['Nōn', 'Est', 'Haec', 'Puer'], h: 'It sounds a little like “known”.', why: 'nōn means “no” or “not”.' }
    ],
    build: { en: 'Marcus is not a girl.', a: ['Mārcus', 'puella', 'nōn', 'est'], x: ['haec', 'puer', 'rīdet'], any: 1, h: 'Put “not” just before “is”.', why: 'Mārcus puella nōn est.' },
    end: 'Somebody is watching them from behind a column.'
  },
  {
    t: 'Quis es?', en: 'Who are you?',
    hook: 'A shape moves behind the column. Julia calls out.',
    lines: [
      { w: [['Quis', 'who'], ['es?', 'are you, you are']], en: 'Who are you?', s: ['atrium', ['shadow', 300, 1.1], ['iulia', 120, 1.2, 'odd']] },
      { w: [['Iūlia', 'Julia, a name', 1], ['sum.', 'I am']], en: 'I’m Julia.', s: ['atrium', ['iulia', 200, 1.3]] },
      { w: [['Ego', 'I'], ['Mārcus', 'Marcus, a name', 1], ['sum.', 'I am']], en: 'I’m Marcus.', s: ['atrium', ['marcus', 200, 1.3, 'laugh']] },
      { w: [['Frāter', 'brother'], ['meus', 'my (a boy or man)'], ['es!', 'are you, you are']], en: 'You’re my brother!', s: ['atrium', ['marcus', 290, 1.05, 'laugh'], ['iulia', 125, 1.15]] },
      { w: [['Et', 'and'], ['tū', 'you'], ['soror', 'sister'], ['mea', 'my (a girl or woman)'], ['es.', 'are you, you are']], en: 'And you’re my sister.', s: ['atrium', ['iulia', 290, 1.05], ['marcus', 125, 1.15]] },
      { w: [['Quid', 'what'], ['est', 'is'], ['hoc?', 'this (a thing)']], en: 'What is this?', s: ['atrium', ['iulia', 105, 1, 'shock'], ['glow', 285, 170, .8], ['ring', 285, 180, 1.6]] }
    ],
    notice: { q: 'Where did “I” go?', lines: ['Iūlia sum.', 'Frāter meus es!'], t: 'There’s no word for “I” or “you” here, but you still know who it is.' },
    rule: { t: 'The verb already says who.', b: 'sum means “I am”, es means “you are”, est means “he, she or it is”. Romans added ego or tū only for emphasis.' },
    asks: [
      { q: 'How are Julia and Marcus related?', o: ['Brother and sister', 'Friends', 'Mother and son', 'Strangers'], why: 'frāter is “brother”, soror is “sister”.' },
      { q: 'What is Julia’s last question?', o: ['What is this?', 'Who is this?', 'Where is he?', 'Is this my brother?'], why: 'quid is “what”, quis is “who”.' }
    ],
    fit: { s: ['atrium', ['iulia', 105, 1, 'shock'], ['glow', 285, 170, .8], ['ring', 285, 180, 1.6]], o: ['Quid est hoc?', 'Quis es?', 'Iūlia sum.', 'Frāter meus es!'], h: 'She’s asking about a thing, not a person.' },
    gaps: [
      { say: 'Iūlia ___.', en: 'I’m Julia.', o: ['sum', 'es', 'est', 'tū'], h: 'She’s talking about herself.', why: 'sum means “I am”.' },
      { say: 'Frāter meus ___!', en: 'You’re my brother!', o: ['es', 'sum', 'est', 'et'], h: 'She’s talking to him.', why: 'es means “you are”.' },
      { say: '___ est hoc?', en: 'What is this?', o: ['Quid', 'Quis', 'Ego', 'Et'], h: 'One letter separates “who” and “what”.', why: 'quid is “what”, quis is “who”.' }
    ],
    build: { en: 'I’m a girl.', a: ['Puella', 'sum'], x: ['es', 'est', 'puer'], any: 1, h: 'Two words are enough.', why: 'Puella sum.' },
    end: 'Something small and gold is lying on the floor.'
  },
  {
    t: 'Ānulus', en: 'The ring',
    hook: 'It isn’t theirs. Julia should tell her father. She doesn’t.',
    lines: [
      { w: [['Ānulus', 'ring'], ['est.', 'is']], en: 'It’s a ring.', s: ['atrium', ['glow', 200, 150, 1], ['ring', 200, 160, 2.6]] },
      { w: [['Iūlia', 'Julia, a name', 1], ['ānulum', 'ring (receiving the action)', 1], ['videt.', 'sees']], en: 'Julia sees the ring.', s: ['atrium', ['iulia', 130, 1.2, 'shock'], ['ring', 285, 180, 1.4]] },
      { w: [['Mārcus', 'Marcus, a name', 1], ['ānulum', 'ring (receiving the action)', 1], ['capit.', 'grabs, takes']], en: 'Marcus grabs the ring.', s: ['atrium', ['iulia', 310, .95, 'shock'], ['marcus', 130, 1.2, 'laugh'], ['ring', 225, 180, 1.1]] },
      { w: [['Pater', 'father'], ['puellam', 'girl (receiving the action)', 1], ['vocat.', 'calls']], en: 'Father calls the girl.', s: ['atrium', ['iulia', 310, .85, 'odd'], ['pater', 140, 1.3, 'shock']] },
      { w: [['Pater', 'father'], ['ānulum', 'ring (receiving the action)', 1], ['nōn', 'no, not'], ['videt.', 'sees']], en: 'Father doesn’t see the ring.', s: ['atrium', ['pater', 120, 1.2, 'odd'], ['iulia', 290, 1]] },
      { w: [['Iūlia', 'Julia, a name', 1], ['ānulum', 'ring (receiving the action)', 1], ['cēlat.', 'hides']], en: 'Julia hides the ring.', s: ['study', ['chest', 285, 262, 1.2], ['iulia', 130, 1.2], ['ring', 225, 185, .9]] }
    ],
    notice: { q: 'The ring changes its ending', lines: ['Ānulus est.', 'Iūlia ānulum videt.'], t: 'First the ring just is. Then someone sees it.' },
    rule: { t: 'An -m marks whoever or whatever receives the action.', b: 'ānulus becomes ānulum, puella becomes puellam. English uses word order for this. Latin uses endings, so the words can move about freely.' },
    asks: [
      { q: 'Who grabs the ring?', o: ['Marcus', 'Julia', 'Father', 'Nobody'], why: '“Mārcus ānulum capit.”' },
      { q: 'What does Father know about the ring?', o: ['Nothing. He doesn’t see it', 'He has it', 'He gave it to Julia', 'He hid it'], why: '“Pater ānulum nōn videt.”' }
    ],
    fit: { s: ['study', ['chest', 285, 262, 1.2], ['iulia', 130, 1.2], ['ring', 225, 185, .9]], o: ['Iūlia ānulum cēlat.', 'Mārcus ānulum cēlat.', 'Pater ānulum videt.', 'Pater puellam vocat.'], h: 'Who is it, and is she showing the ring or putting it away?' },
    gaps: [
      { say: 'Iūlia ___ videt.', en: 'Julia sees the ring.', o: ['ānulum', 'ānulus', 'rīdet', 'puer'], h: 'The ring is being seen, so it needs the -m ending.', why: 'ānulus becomes ānulum.' },
      { say: 'Pater ___ vocat.', en: 'Father calls the girl.', o: ['puellam', 'puella', 'puer', 'pater'], h: 'The girl is being called.', why: 'puella becomes puellam.' },
      { say: '___ ānulum cēlat.', en: 'The girl hides the ring.', o: ['Puella', 'Puellam', 'Ānulus', 'Vocat'], h: 'She’s doing it, not receiving it.', why: 'No -m: the girl is the one acting.' }
    ],
    build: { en: 'Father sees the girl.', a: ['Pater', 'puellam', 'videt'], x: ['puella', 'ānulum', 'vocat'], any: 1, h: 'Who receives the action? Give her the -m.', why: 'Pater puellam videt.' },
    end: 'That night, Julia checks her hiding place. The ring is gone.'
  },
  {
    t: 'Nox', en: 'Night',
    hook: 'The house is asleep. Julia slips out through the front door to look for the ring.',
    lines: [
      { w: [['Nox', 'night'], ['est.', 'is']], en: 'It’s night.', s: ['night', ['moon', 320, 50, 1]] },
      { w: [['Lūna', 'moon'], ['in', 'in, on'], ['caelō', 'sky (after “in”)', 1], ['est.', 'is']], en: 'The moon is in the sky.', s: ['night', ['moon', 200, 90, 2.4]] },
      { w: [['Iūlia', 'Julia, a name', 1], ['in', 'in, on'], ['viā', 'street (after “in”)', 1], ['stat.', 'stands']], en: 'Julia is standing in the street.', s: ['night', ['moon', 330, 46, .9], ['iulia', 170, 1.2, 'odd']] },
      { w: [['Canis', 'dog'], ['in', 'in, on'], ['viā', 'street (after “in”)', 1], ['sedet.', 'sits']], en: 'A dog is sitting in the street.', s: ['night', ['moon', 60, 46, .9], ['dog', 210, 262, 1.7]] },
      { w: [['Ubi', 'where'], ['est', 'is'], ['ānulus?', 'ring']], en: 'Where is the ring?', s: ['night', ['iulia', 140, 1.25, 'odd'], ['think', 300, 82, 1, 'ring']] },
      { w: [['In', 'in, on'], ['aquā', 'water (after “in”)', 1], ['est!', 'is']], en: 'It’s in the water!', s: ['night', ['fountain', 230, 270, 1.4], ['ring', 230, 236, .9]] }
    ],
    notice: { q: 'Listen to the last vowel', lines: ['via', 'in viā'], t: 'The street is short. In the street, it stretches.' },
    rule: { t: 'After “in”, the ending changes to show where something is.', b: 'via becomes in viā, aqua becomes in aquā, caelum becomes in caelō. The long mark matters: it’s the only thing telling you “in the street”.' },
    asks: [
      { q: 'Who else is in the street?', o: ['A dog', 'Marcus', 'Father', 'A soldier'], why: 'canis means “dog”, as in “canine”.' },
      { q: 'Where is the ring?', o: ['In the water', 'In the sky', 'In the house', 'In the street'], why: '“In aquā est!”' }
    ],
    fit: { s: ['night', ['moon', 60, 46, .9], ['dog', 210, 262, 1.7]], o: ['Canis in viā sedet.', 'Canis in aquā sedet.', 'Iūlia in viā sedet.', 'Canis in caelō est.'], h: 'Find the dog first, then where it is.' },
    gaps: [
      { say: 'Iūlia in ___ stat.', en: 'Julia is standing in the street.', o: ['viā', 'via', 'lūna', 'caelum'], h: 'After “in”, the vowel gets longer.', why: 'via becomes in viā.' },
      { say: 'Lūna in ___ est.', en: 'The moon is in the sky.', o: ['caelō', 'caelum', 'nox', 'via'], h: 'Caelum changes to a long ō.', why: 'caelum becomes in caelō.' },
      { say: '___ est ānulus?', en: 'Where is the ring?', o: ['Ubi', 'Quis', 'Quid', 'In'], h: 'Not “who”, not “what” …', why: 'ubi means “where”.' }
    ],
    build: { en: 'The dog is in the water.', a: ['Canis', 'in', 'aquā', 'est'], x: ['aqua', 'viā', 'ubi'], h: 'Which “water” comes after “in”?', why: 'in aquā, with the long ā.', any: 1, keep: ['in', 'aquā'] },
    end: 'Before Julia can reach it, the dog jumps in.'
  },
  {
    t: 'Canis', en: 'The dog',
    hook: 'A splash. Marcus comes running out to see what the noise is.',
    lines: [
      { w: [['Quid', 'what'], ['vidēs?', 'you see']], en: 'What do you see?', s: ['night', ['moon', 330, 46, .9], ['marcus', 130, 1.15, 'odd'], ['iulia', 290, 1.05]] },
      { w: [['Canem', 'dog (receiving the action)', 1], ['videō.', 'I see']], en: 'I see the dog.', s: ['night', ['iulia', 120, 1.15, 'shock'], ['dog', 290, 262, 1.3]] },
      { w: [['Quid', 'what'], ['habet', 'has'], ['canis?', 'dog']], en: 'What does the dog have?', s: ['night', ['marcus', 110, 1.1, 'odd'], ['dog', 285, 262, 1.4]] },
      { w: [['Canis', 'dog'], ['ānulum', 'ring (receiving the action)', 1], ['habet!', 'has']], en: 'The dog has the ring!', s: ['night', ['moon', 60, 46, .9], ['dogRing', 210, 262, 1.9]] },
      { w: [['Venī,', 'come!'], ['canis!', 'dog']], en: 'Come here, dog!', s: ['night', ['iulia', 120, 1.15, 'laugh'], ['dogRing', 295, 262, 1.2]] },
      { w: [['Ānulum', 'ring (receiving the action)', 1], ['habeō!', 'I have']], en: 'I have the ring!', s: ['night', ['glow', 290, 160, .9], ['iulia', 140, 1.25, 'laugh'], ['ring', 290, 170, 1.7]] }
    ],
    notice: { q: 'Three endings, three people', lines: ['videō', 'vidēs', 'videt'], t: 'I see. You see. She sees.' },
    rule: { t: '-ō is I, -s is you, -t is he, she or it.', b: 'habeō, habēs, habet. The same three endings work on nearly every Latin verb, so you’ve just learned hundreds of words at once.' },
    asks: [
      { q: 'What does the dog have?', o: ['The ring', 'A bone', 'A letter', 'A shoe'], why: '“Canis ānulum habet!”' },
      { q: 'How does it end?', o: ['Julia gets the ring back', 'The dog runs away', 'Father wakes up', 'The ring is lost'], why: '“Ānulum habeō!”' }
    ],
    fit: { s: ['night', ['moon', 60, 46, .9], ['dogRing', 210, 262, 1.9]], o: ['Canis ānulum habet!', 'Iūlia canem habet.', 'Mārcus ānulum habet.', 'Ānulus canem habet.'], h: 'Who is doing the having? That word has no -m.' },
    gaps: [
      { say: 'Canem ___.', en: 'I see the dog.', o: ['videō', 'vidēs', 'videt', 'habet'], h: 'Which ending means “I”?', why: '-ō means “I”.' },
      { say: 'Quid ___?', en: 'What do you see?', o: ['vidēs', 'videō', 'videt', 'venī'], h: 'Which ending means “you”?', why: '-s means “you”.' },
      { say: 'Canis ānulum ___!', en: 'The dog has the ring!', o: ['habet', 'habeō', 'habēs', 'videō'], h: 'The dog is “it”. Which ending is that?', why: '-t means “he, she or it”.' }
    ],
    build: { en: 'I have a dog.', a: ['Canem', 'habeō'], x: ['canis', 'habet', 'videō'], any: 1, h: 'The dog receives the action, so not canis.', why: 'Canem habeō.' },
    end: 'Julia knows now that no hiding place in the house is safe.'
  },
  {
    t: 'Epistula', en: 'The letter',
    hook: 'Under the great gate there is a cellar. Julia takes a pen, a chest and the ring.',
    lines: [
      { w: [['Iūlia', 'Julia, a name', 1], ['epistulam', 'letter (receiving the action)', 1], ['scrībit.', 'writes']], en: 'Julia is writing a letter.', s: ['study', ['iulia', 130, 1.2], ['letter', 285, 190, 1.2]] },
      { w: [['Quid', 'what'], ['scrībis?', 'you write']], en: 'What are you writing?', s: ['study', ['marcus', 130, 1.2, 'odd'], ['iulia', 300, .95]] },
      { w: [['Nōmen', 'name'], ['meum', 'my (a thing)'], ['scrībō.', 'I write']], en: 'I’m writing my name.', s: ['study', ['glow', 200, 150, 1], ['letterName', 200, 150, 2.2]] },
      { w: [['Ānulus', 'ring'], ['et', 'and'], ['epistula', 'letter'], ['in', 'in, on'], ['arcā', 'chest (after “in”)', 1], ['sunt.', 'are']], en: 'The ring and the letter are in the chest.', s: ['cellar', ['chestOpen', 200, 262, 1.7]] },
      { w: [['Quis', 'who'], ['ānulum', 'ring (receiving the action)', 1], ['inveniet?', 'will find']], en: 'Who will find the ring?', s: ['cellar', ['iulia', 140, 1.2], ['think', 300, 82, 1, 'anna']] },
      { w: [['Valē!', 'farewell']], en: 'Farewell!', s: ['veil', ['anna', 110, 1.15], ['iulia', 290, 1.15]] }
    ],
    notice: { q: 'One, then two', lines: ['Epistula in arcā est.', 'Ānulus et epistula in arcā sunt.'], t: 'What changed when the ring joined the letter?' },
    rule: { t: 'est is for one, sunt is for more than one.', b: 'You now have the set: sum (I am), es (you are), est (is), sunt (are).' },
    asks: [
      { q: 'What is Julia writing?', o: ['Her name', 'Her father’s name', 'A song', 'A shopping list'], why: '“Nōmen meum scrībō.”' },
      { q: 'Who is the letter for?', o: ['Whoever finds the ring', 'Marcus', 'Her father', 'The dog'], why: '“Quis ānulum inveniet?” She can’t know who.' }
    ],
    fit: { s: ['study', ['iulia', 130, 1.2], ['letter', 285, 190, 1.2]], o: ['Iūlia epistulam scrībit.', 'Mārcus epistulam scrībit.', 'Iūlia epistulam cēlat.', 'Canis epistulam scrībit.'], h: 'Who is it, and is she writing or hiding?' },
    gaps: [
      { say: 'Nōmen meum ___.', en: 'I’m writing my name.', o: ['scrībō', 'scrībis', 'scrībit', 'sunt'], h: 'Which ending means “I”?', why: '-ō means “I”.' },
      { say: 'Ānulus et epistula in arcā ___.', en: 'The ring and the letter are in the chest.', o: ['sunt', 'est', 'sum', 'es'], h: 'Count them. There are two.', why: 'sunt is for more than one.' },
      { say: '___ ānulum inveniet?', en: 'Who will find the ring?', o: ['Quis', 'Quid', 'Ubi', 'Et'], h: 'She’s asking about a person.', why: 'quis means “who”.' }
    ],
    build: { en: 'What is Marcus writing?', a: ['Quid', 'Mārcus', 'scrībit'], x: ['Quis', 'scrībis', 'scrībō'], any: 1, h: 'Marcus is “he”, so which ending?', why: 'Quid Mārcus scrībit?' },
    end: 'She closed the chest. It stayed closed for 1,800 years.'
  }]
},
letter: {
  lines: [
    { w: [['Iūlia', 'Julia, a name'], ['sum.', 'I am']], en: 'I’m Julia.' },
    { w: [['Mārcus', 'Marcus, a name'], ['frāter', 'brother'], ['meus', 'my'], ['est.', 'is']], en: 'Marcus is my brother.' },
    { w: [['Ānulus', 'ring'], ['et', 'and'], ['epistula', 'letter'], ['in', 'in'], ['arcā', 'chest'], ['sunt.', 'are']], en: 'The ring and the letter are in the chest.' },
    { w: [['Quis', 'who'], ['es?', 'are you']], en: 'Who are you?' }
  ],
  bye: { w: [['Valē!', 'farewell']], en: 'Farewell!' }
}
};
