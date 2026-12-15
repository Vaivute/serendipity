// New entries share the same map, journal and bookmarks as the image collection.
const forms = ['Visual art', 'Sculpture', 'Literature', 'Music'];
const formOf = (id) =>
  works[id].form || (['prow', 'mask'].includes(id) ? 'Sculpture' : 'Visual art');
const modes = ['Familiar', 'Unexpected', 'Radical'];
const readings = {
  sonnet: [
    'Lines 1 and 2',
    'Like as the waves make towards the pebbl’d shore,\nSo do our minutes hasten to their end',
    'Read the sonnet',
  ],
  dalloway: [
    'Opening sentence',
    'Mrs. Dalloway said she would buy the flowers herself.',
    'Read the novel',
  ],
  fog: [
    'Complete poem',
    'The fog comes\non little cat feet.\n\nIt sits looking\nover harbor and city\non silent haunches\nand then moves on.',
    'Poem and poet',
  ],
  coat: [
    'A short fiction',
    'I left her coat on the hook by the door.\n\nFor a year, the sleeve brushed my cheek on the way out.\n\nYesterday I moved the hook up two inches.\n\nI had grown.',
    '',
  ],
};
const music = { drizzle: 41, prelude: 24, reply: 37 };
function addEntry(id, title, artist, medium, body, detail, alt, year, place, credit) {
  const form = readings[id] ? 'Literature' : music[id] ? 'Music' : 'Sculpture';
  work(id, title, artist, medium, body, detail, alt, form);
  works[id].form = form;
  credits[id] = {
    title,
    medium,
    year,
    place,
    objectDate: String(year),
    accessionNumber: '',
    source: 'Serendipity',
    creditLine: 'Original work for this experiment',
    rights: 'Created for this edition',
    ...credit,
  };
}
const commonsPage = (file) => 'https://commons.wikimedia.org/wiki/File:' + file;
addEntry(
  'place',
  'Another Place',
  'Antony Gormley',
  'Sculpture · cast iron',
  'Which of these people is the furthest out? On Crosby Beach the tide can change your answer twice a day.',
  'A hundred iron figures face the sea. The work began in 1997 and came to Crosby Beach in 2005. Pick one figure and imagine the water rising past its knees. How high would the water have to be before you felt uneasy?',
  'Iron figures scattered across a vast, wet beach face a band of light under heavy clouds.',
  1997,
  'England',
  {
    source: 'Antony Gormley',
    creditLine:
      'Crosby Beach, Merseyside. Photograph by Chris Howells, 2005, edited on Wikimedia Commons. Resized for the web.',
    rights: 'Photograph CC BY 2.5',
    license: 'https://creativecommons.org/licenses/by/2.5/',
    url: 'https://www.antonygormley.com/works/exhibitions/another-place',
    imagePage: commonsPage('Another_Place3_edit2.jpg'),
    primaryImage: 'https://upload.wikimedia.org/wikipedia/commons/5/53/Another_Place3_edit2.jpg',
  },
);
addEntry(
  'pipes',
  'Singing Ringing Tree',
  'Tonkin Liu',
  'Sculpture · sound',
  'Up on the moor above Burnley, the wind has an instrument of its own. Follow one pipe from its open end towards the trunk.',
  'Stacked rings of steel pipes curl to one side. Wind sounds some of the pipes, and a change of direction can change the chord. Trace the silhouette with your finger. At which point does it start to look windswept?',
  'A windswept tree made of silver pipes twists against a blue sky on a bare hillside.',
  2006,
  'England',
  {
    source: 'Tonkin Liu',
    creditLine: 'Burnley, Lancashire. Photograph by Childzy. Resized for the web.',
    rights: 'Photograph CC BY 3.0',
    license: 'https://creativecommons.org/licenses/by/3.0/',
    url: 'https://tonkinliu.co.uk/singing-ringing-tree',
    imagePage: commonsPage('Singing_Ringing_Tree_Stitch.jpg'),
    primaryImage:
      'https://upload.wikimedia.org/wikipedia/commons/c/cd/Singing_Ringing_Tree_Stitch.jpg',
  },
);
addEntry(
  'stride',
  'The Walking Man',
  'Auguste Rodin',
  'Sculpture · bronze',
  'Cover the upper half of the bronze. Both feet are planted. Now uncover the leaning torso. Where does the next step begin?',
  'Rodin joined a torso to a pair of striding legs. The rough join is still visible. Try holding this pose. Which part of you has to work hardest to keep still?',
  'A headless, armless bronze figure leans forward with legs apart in a museum gallery.',
  1900,
  'France',
  {
    objectDate: 'c. 1900',
    source: 'Art Institute of Chicago',
    creditLine: 'Modelled 1877–1900, cast before 1917. Photograph by Mx. Granger, 2014.',
    rights: 'Photograph CC0',
    url: 'https://www.artic.edu/artworks/69852/the-walking-man',
    imagePage: commonsPage('The_Walking_Man_front.jpg'),
    primaryImage: 'https://upload.wikimedia.org/wikipedia/commons/9/95/The_Walking_Man_front.jpg',
  },
);
addEntry(
  'sonnet',
  'Sonnet 60',
  'William Shakespeare',
  'Literature · poetry',
  'Say the first line in one breath. As the wave breaks on the shore, the next line brings it uncomfortably close to home.',
  'The first two lines give the passing of a minute a shape. Read them again, stressing “waves” the first time and “our” the second. The poem appeared in the 1609 collection of sonnets.',
  'Fine cream waves and an apricot sun on blue.',
  1609,
  'England',
  {
    source: 'Poetry Foundation',
    url: 'https://www.poetryfoundation.org/poems/45095/sonnet-60-like-as-the-waves-make-towards-the-pebbld-shore',
    creditLine: 'Opening lines from William Shakespeare’s Sonnet 60',
    rights: 'Public domain text',
  },
);
addEntry(
  'dalloway',
  'Mrs Dalloway',
  'Virginia Woolf',
  'Literature · novel',
  'Try stopping the sentence at “flowers”. Then let Woolf have her last word. Who do you imagine usually runs this errand?',
  'A London party is being prepared. We hear a decision, almost as if we had overheard a conversation in the next room. The rest of the novel lets one day open into decades of memory.',
  'A many-petalled flower in gold and coral on plum.',
  1925,
  'England',
  {
    source: 'Project Gutenberg',
    url: 'https://www.gutenberg.org/files/71865/71865-h/71865-h.htm',
    creditLine: 'Opening sentence of Virginia Woolf’s novel',
    rights: 'Public domain text in the US',
  },
);
addEntry(
  'fog',
  'Fog',
  'Carl Sandburg',
  'Literature · poetry',
  'Where does the cat go? Read the six lines again and look for the moment when you stop seeing weather.',
  'Count the verbs. The fog comes, sits, looks and moves on. Try leaving the space between the two stanzas empty for a whole breath.',
  'Pale bands obscure the lower edge of a white disc.',
  1916,
  'United States',
  {
    source: 'Academy of American Poets',
    url: 'https://poets.org/poem/fog',
    creditLine: 'Carl Sandburg, Chicago Poems',
    rights: 'Public domain text',
  },
);
addEntry(
  'coat',
  'The Hook',
  'Serendipity',
  'Literature · short fiction',
  'How old is the narrator? One small adjustment to a coat hook might change the person you pictured at the door.',
  'An original miniature for this collection. Try reading just the first and last sentences together. Which of the missing details would you want to put back?',
  'A red button on a red and black check.',
  2026,
  '',
  { creditLine: 'Original AI-written microfiction for Serendipity' },
);
addEntry(
  'drizzle',
  'Rain Study, Seattle',
  'Serendipity',
  'Music · sound study',
  'Imagine ten metal bowls on a Seattle roof. A few drops find their notes. Then the whole roof starts to play.',
  'A sketch for an instrument played by rain. Each bowl has its own pitch and position in stereo. The simulated shower grows denser towards the middle. Listen for a final, solitary drop. All the sounds are synthesised and the rain is imagined.',
  'Fine blue-green elliptical ripples spread from bright orange points.',
  2026,
  'United States',
  {
    creditLine: 'Original computer composition for Serendipity. Simulated rain and resonant metal.',
  },
);
addEntry(
  'prelude',
  'Prelude in C major',
  'J. S. Bach',
  'Music · keyboard',
  'Listen for the lowest note as the pattern repeats. It stays put, slips down a step and finds its way home.',
  'The first four bars of BWV 846, from Book I of The Well-Tempered Clavier. Listen once for the repeating shape, then for the change of harmony underneath. The link leads to a full performance by the Netherlands Bach Society.',
  'Four groups of dark vertical strokes rise in repeating steps.',
  1722,
  'Germany',
  {
    source: 'Netherlands Bach Society',
    url: 'https://www.bachvereniging.nl/en/bwv/bwv-846',
    title: 'Prelude in C major, BWV 846, bars 1–4',
    creditLine: 'J. S. Bach. New synthesised arrangement for Serendipity, 2026',
    rights: 'Public domain score',
  },
);
addEntry(
  'reply',
  'A Hand Answers',
  'Serendipity',
  'Music · algorithmic duet',
  'Put on headphones. A phrase on the left gets a reply on the right. How long before you can no longer tell who started it?',
  'The second voice mirrors each note around A. A longer climb becomes a deeper fall. Seven times through, the wait between question and answer dwindles to zero. A simple rule generates the second part.',
  'Two interlocking fans of pale loops around a black circle on vermilion.',
  2026,
  '',
  { creditLine: 'Original computer composition for Serendipity. Two synthesised voices.' },
);

// Keep all new pairings after the existing 129. A clue works in either direction.
function join(a, b, clue, bridge, kind = 'Across forms') {
  link(a, b, clue, bridge, kind);
}
join(
  'will',
  'sonnet',
  'Hear the sitter speak',
  'The painter gives us the mouth. Say the first two lines out loud and lend it a voice.',
  'Author and work',
);
join(
  'sonnet',
  'place',
  'Measure a minute with the tide',
  'The waves count minutes for Shakespeare. On Crosby Beach you could use an iron ankle as the hand of a clock.',
);
join(
  'place',
  'drizzle',
  'Let the water play the metal',
  'Iron bodies register the height of the tide. Ten imagined metal bowls register the intervals between drops.',
);
join(
  'stage',
  'stride',
  'Catch the instant before a step',
  'Look for a leg carrying no weight in the rehearsal. Now try to locate one in the bronze.',
);
join(
  'stride',
  'prelude',
  'Listen for a shift of weight',
  'Each pattern starts from a low note. Try shifting your weight as the bass changes feet.',
);
join(
  'prelude',
  'mondrian',
  'Find the beat inside the grid',
  'Tap the even notes against Mondrian’s unequal widths. Which rectangle makes you want to linger?',
);
join(
  'mary',
  'coat',
  'Keep one piece of clothing',
  'A red scarf helps us recognise a particular woman. A coat can tell us someone is missing.',
);
join(
  'coat',
  'place',
  'Stand in for someone missing',
  'There is a body missing inside the coat. The bodies on the shore are present, but you cannot call them back.',
);
join(
  'place',
  'sea',
  'Wait for the water to move',
  'A photograph can stop a wave. An iron figure has to wait it out.',
);
join(
  'rain',
  'drizzle',
  'Hear a shower land',
  'Try giving each slanting line over Hiroshige’s bridge a pitch. A passing shower becomes a score.',
);
join(
  'drizzle',
  'pipes',
  'Give the weather an instrument',
  'The wind finds a hollow pipe in Lancashire. A raindrop finds a metal bowl on an imagined Seattle rooftop.',
);
join(
  'pipes',
  'tree',
  'Find a tree bent by air',
  'One trunk is built of pipes, the other of strokes. Trace a gust of wind up through each.',
);
join(
  'virginia',
  'dalloway',
  'Step into her opening sentence',
  'The camera holds Woolf in profile. A single sentence lets us follow someone else out of the room.',
  'Author and work',
);
join(
  'dalloway',
  'irises',
  'Choose the flowers yourself',
  'Would you bring these irises to Clarissa’s party? Notice which stems are already bending.',
);
join(
  'irises',
  'coat',
  'Leave a gesture in an object',
  'Someone chose a vase and arranged the stems. Someone chose the height of a hook. What can you tell about their hands?',
);
join(
  'dhiraj',
  'prelude',
  'Translate a shape into a chord',
  'Pick a shape that repeats. Listen for how many times Bach can repeat a gesture while changing its colour.',
);
join(
  'prelude',
  'reply',
  'Change a rule and listen again',
  'Bach repeats a pattern over changing chords. In the duet a second voice keeps changing when it enters.',
  'Musical form',
);
join(
  'reply',
  'fract',
  'Grow a world from a rule',
  'In one, a shape returns at another scale. In the other, a melody returns with its intervals turned upside down.',
);
join(
  'fog',
  'cloud',
  'Lose the edges of a landscape',
  'Read the poem once for the gaps. Look at the scroll for places where the blank silk does the work.',
);
join(
  'fog',
  'place',
  'Watch the watchers',
  'What would a cat and a hundred iron figures find so absorbing out there?',
);
join(
  'fog',
  'sonnet',
  'Give the weather a verb',
  'Shakespeare sends the waves hurrying. Sandburg lets the fog sit down. Try swapping the verbs.',
  'Two poems',
);
join(
  'fog',
  'drizzle',
  'Listen for the pause',
  'The blank line after “feet” leaves the fog hanging in the air. Wait for a similar gap between drops.',
);
join(
  'fog',
  'white',
  'Find the edge of white',
  'Imagine watching a pale shape emerge in fog. How little contrast can you live with?',
);
join(
  'fog',
  'stride',
  'Decide how softly to land',
  'Little cat feet and two heavy bronze ones. Imagine them taking turns on the same floor.',
);
join(
  'sonnet',
  'wave',
  'Count the waves already forming',
  'A small wave rises ahead of the great one. Which of Shakespeare’s minutes are we looking at?',
);
join(
  'sonnet',
  'ciur',
  'Give the sea a metre',
  'Try saying the couplet in time with the rising and falling rows of water in the sea sonata.',
);
join(
  'drizzle',
  'ciur',
  'Score a sea in miniature',
  'Find the tiny boats in the painted sea. Now try to follow just one high note through the shower.',
);
join(
  'pipes',
  'tower',
  'Make the sky part of the structure',
  'A lattice of iron and a stack of pipes both let patches of blue do some of the building.',
);
join(
  'pipes',
  'reply',
  'Follow the second voice',
  'A shift in the air or a shift in timing can turn a solitary note into a chord.',
);
join(
  'pipes',
  'prow',
  'Imagine air meeting water',
  'One sculpture leans into air. Imagine the carving on the prow cutting a path through spray.',
);
join(
  'stride',
  'one',
  'Take the next step',
  'Can you find the same forward lean in a wash of colour and in a solid mass of bronze?',
);
join(
  'stride',
  'place',
  'Walk or wait',
  'What would have to move first for one of the figures on Crosby Beach to take Rodin’s next step?',
  'Two sculptures',
);
join(
  'dalloway',
  'loge',
  'Get ready to be seen',
  'One woman is about to host a party. The other is already on display. Who might have more control over the evening?',
);
join(
  'dalloway',
  'room',
  'Give a small task the whole room',
  'One woman will buy the flowers herself. The other has a hand on a pitcher. What happens in the next minute?',
);
join(
  'dalloway',
  'coat',
  'Wait for the very last word',
  'Read each ending aloud. A single word makes you reconsider how much the speaker can do alone.',
  'Two stories',
);
join(
  'reply',
  'tunic',
  'Read a pattern in reverse',
  'Start from the centre. Does the design change if you read it from right to left? Try listening for the same reversal.',
);
join(
  'reply',
  'light',
  'Draw with the other hand',
  'Follow a line of light with one hand. Let the other trace an upside-down answer, a little late.',
);
join(
  'coat',
  'tunic',
  'Read a garment for clues',
  'A worn sleeve and a repeated motif both leave us guessing about the owner.',
);
join(
  'prelude',
  'stage',
  'Rehearse the same eight counts',
  'Try counting eight notes at a time. Who in the rehearsal seems to be waiting to come in?',
);
join(
  'place',
  'wave',
  'Put a person beside a wave',
  'Stand one of the iron figures upright in a boat. How tall is the wall of water now?',
);

const routes = [
  {
    name: 'Time',
    question: 'How long is a wave?',
    cover: 'place',
    steps: ['will', 'sonnet', 'place', 'drizzle'],
    artist: 'Arvo Pärt',
    title: 'Spiegel im Spiegel',
    year: 1978,
    prompt: 'Count the time between changes of direction in the melody.',
    url: 'https://www.arvopart.ee/en/arvo-part/work/546/',
  },
  {
    name: 'Movement',
    question: 'Where does a step begin?',
    cover: 'stride',
    steps: ['stage', 'stride', 'prelude', 'mondrian'],
    artist: 'Igshaan Adams',
    title: 'Unsettling Dust',
    year: 2025,
    prompt: 'What trace does a dancer leave on a woven surface?',
    url: 'https://www.guggenheim-bilbao.eus/en/exhibitions/in-situ-igshaan-adams-unsettling-dust-the-bodys-archive',
  },
  {
    name: 'Sound',
    question: 'Can the weather play an instrument?',
    cover: 'drizzle',
    steps: ['rain', 'drizzle', 'pipes', 'tree'],
    artist: 'Tarek Atoui',
    title: 'Hold',
    year: 2026,
    prompt: 'Imagine the whole Turbine Hall as the body of an instrument.',
    url: 'https://www.theartnewspaper.com/2026/10/12/turbine-hall-sound-vessel-artist-tarek-atoui-on-his-tate-modern-commission',
  },
  {
    name: 'Memory',
    question: 'What can a sleeve remember?',
    cover: 'dalloway',
    steps: ['virginia', 'dalloway', 'irises', 'coat'],
    artist: 'Ellen Lesperance',
    title: 'Fighting Amazon (Yellow Gate 1990)',
    year: 2025,
    prompt: 'Look for the ghost of a wearer in a grid of painted stitches.',
    url: 'https://www.derekeller.com/exhibitions/ellen-lesperance4',
  },
  {
    name: 'Emotion',
    question: 'What does absence look like?',
    cover: 'mary',
    steps: ['mary', 'coat', 'place', 'sea'],
    artist: 'Jadé Fadojutimi',
    title: 'And then she unraveled…',
    year: 2025,
    prompt: 'Follow the red scarf in the title into a storm of colour.',
    url: 'https://gagosian.com/artists/jade-fadojutimi/',
  },
  {
    name: 'Intelligence',
    question: 'When does a rule become a duet?',
    cover: 'reply',
    steps: ['dhiraj', 'prelude', 'reply', 'fract'],
    artist: 'Sougwen Chung',
    title: 'RECURSIONS',
    year: 2026,
    prompt: 'Watch for the moment when a drawing hand seems to answer another.',
    url: 'https://sougwen.com/work/recursions-drawing-operations',
  },
];
// A curatorial ordering, independent of the stable thread IDs.
function distance(a, b) {
  return (
    12 * Number(formOf(a) !== formOf(b)) +
    4 * Number(works[a].medium !== works[b].medium) +
    2 * Number(credits[a].place !== credits[b].place) +
    Math.min(5, Math.abs(credits[a].year - credits[b].year) / 85)
  );
}
function orderThreads(paths, id, mode, previous, seen) {
  const other = (t) => (t.a === id ? t.b : t.a);
  const sorted = paths.slice().sort((a, b) => distance(id, other(a)) - distance(id, other(b)));
  const priority = (t) => (other(t) === previous ? 2 : Number(seen.includes(other(t))));
  if (mode === 'Radical') sorted.reverse();
  if (mode === 'Unexpected') {
    // Mix one long jump, one nearby work and one from the middle.
    const mid = Math.floor(sorted.length / 2);
    const mixed = [sorted.at(-1), sorted[0], sorted[mid], ...paths];
    return [...new Set(mixed)].sort((a, b) => priority(a) - priority(b));
  }
  return sorted.sort((a, b) => Number(other(a) === previous) - Number(other(b) === previous));
}
