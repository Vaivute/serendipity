'use strict';
// Only the calendar status is calculated at run time. Source checks are dated below.
const londonDatesChecked = '14 December 2026';
const londonWorks = ['eth', 'sara', 'queen', 'virginia', 'mary', 'jane', 'will', 'loge'];
const gallerySite = 'https://www.npg.org.uk';
const whatsOn = gallerySite + '/whatson/';
const shows = [
  {
    id: 'walker',
    title: 'Tim Walker’s Fairyland: Love and Legends',
    start: '2026-10-09',
    end: '2027-02-07',
    place: 'Floor 0',
    url: 'exhibitions/2026/tim-walkers-fairyland-love-and-legends',
    note: 'Artists, activists and performers enter a photographic fairyland. Look for the point where a plant becomes part of a costume.',
    pair: 'queen',
    focus: 'fairy',
  },
  {
    id: 'photo26',
    title: 'Winston Taylor Photo Portrait Prize 2026',
    start: '2026-11-05',
    end: '2027-01-17',
    place: 'Floor 2',
    url: 'exhibitions/2026/winston-taylor-photo-portrait-prize-2026/',
    note: 'In the winning photograph, a hat travelled from home and a tent came from a local market. How do three people put a Western together in Morocco?',
    pair: 'sara',
    focus: 'cowboys',
  },
  {
    id: 'wood',
    title: 'Issy Wood: Self-Portraits',
    start: '2026-10-09',
    end: '2027-02-28',
    place: 'Room 32, Floor 1',
    free: true,
    url: 'display/2026/artist-focus-issy-wood',
    note: 'Wood brings the viewer within inches of her face. The closer she gets, the more she finds to hide behind.',
    pair: 'eth',
    focus: 'wood71',
  },
  {
    id: 'wearing',
    title: 'Gillian Wearing: Spiritual Family',
    start: '2026-01-09',
    end: '2027-01-10',
    place: 'Room 31, Floor 1',
    free: true,
    url: 'display/2026/gillian-wearing-spiritual-family',
    note: 'Wearing chooses an artistic family by dressing as other artists. How much of her own face can you still pick out?',
    pair: 'mask',
    focus: 'warhol',
  },
  {
    id: 'ground',
    title: 'Common Ground',
    start: '2026-10-02',
    end: '2027-01-31',
    place: 'Studio Gallery, Floor −2',
    free: true,
    url: 'display/2026/common-ground-display-2026',
    note: 'Small photographs once passed from hand to hand as cartes de visite. Who gets a place in an album, and who chooses?',
    pair: 'sara',
  },
  {
    id: 'faces',
    title: 'Pulling Faces: Portraits in Caricature and Satire',
    start: '2026-11-19',
    end: '2027-05-03',
    place: 'Room 14, Floor 3',
    free: true,
    url: 'display/2026/pulling-faces',
    note: 'Follow an exaggerated feature from likeness to joke. Where does the humour start to bite?',
    pair: 'posada',
  },
  {
    id: 'blake',
    title: 'Peter Blake: Pop Art Life',
    start: '2027-02-11',
    end: '2027-05-23',
    url: 'exhibitions/2027/peter-blake-pop-art-life',
    note: 'Start with the badges on Blake’s denim jacket. How much of a self-portrait could you make from the things you collect?',
    pair: 'mary',
  },
  {
    id: 'cassatt',
    title: 'Mary Cassatt: Radical Impressionist',
    start: '2027-03-11',
    end: '2027-06-13',
    url: 'exhibitions/2027/mary-cassatt-radical-impressionist',
    note: 'Cassatt painted women watching other people. In the theatre, look behind the sitter and see how the mirror brings the audience into the portrait.',
    pair: 'loge',
  },
  {
    id: 'paint27',
    title: 'Herbert Smith Freehills Kramer Portrait Award 2027',
    start: '2027-06-24',
    end: '2027-10-10',
    free: true,
    url: 'exhibitions/2027/herbert-smith-freehills-kramer-portrait-award-2027',
    note: 'For this annual survey of painted portraits, try picking one sitter from the way the artist has painted their hands.',
    pair: 'sara',
    focus: 'charlie',
  },
  {
    id: 'writers',
    title: 'Writers: 500 Years of Portraits and Manuscripts',
    start: '2027-07-15',
    end: '2027-09-12',
    url: 'exhibitions/2027/writers',
    note: 'Start with a writer you’ve read. Does the face you see belong to the voice you hear on the page?',
    pair: 'will',
  },
  {
    id: 'frank',
    title: 'Frank Auerbach',
    start: '2027-10-14',
    end: '2028-01-09',
    url: 'exhibitions/2027/frank-auerbach',
    note: 'Auerbach returned to familiar sitters across decades. Find a face you can recognise through a change in the thickness of the paint.',
    pair: 'eth',
  },
  {
    id: 'photo27',
    title: 'Winston Taylor Photo Portrait Prize 2027',
    start: '2027-11-04',
    end: '2028-02-06',
    url: 'exhibitions/2027/winston-taylor-photo-portrait-prize',
    note: 'Before the next selection arrives, look back at the 2026 winner. Which detail makes the photograph feel staged?',
    pair: 'parks',
    focus: 'cowboys',
  },
];
const showLink = (id) => whatsOn + shows.find((s) => s.id === id).url;
const paintingPrize = whatsOn + 'exhibitions/2026/hsf-kramer-portrait-award-2026/prize-winners';
const newPortraits = [
  {
    id: 'cowboys',
    artist: 'Katie Hitchcock-Smith',
    title: 'Moroccan (Amazigh) Cowboys',
    year: '2025',
    context: 'First prize · Photography 2026',
    pair: 'sara',
    url: showLink('photo26') + 'prize-winners-winston-taylor',
    text: 'Nour and Mohmed helped stage a Western near Erfoud. Start with the cowboy hat, then look at Aina’s carefully arranged hands. Who gets a say in how a portrait is made?',
  },
  {
    id: 'wood71',
    artist: 'Issy Wood',
    title: 'Self portrait 71',
    year: '2025',
    context: 'Artist Focus · 2026',
    pair: 'eth',
    url: showLink('wood'),
    text: 'A peel-off face mask and a drinks can come between Wood and the viewer. How differently does Ethel Walker hold your gaze from across a century?',
  },
  {
    id: 'charlie',
    artist: 'Michael Slusakowicz',
    title: 'Charlie and Magda',
    year: '2026',
    context: 'Third prize · Painting 2026',
    pair: 'irises',
    url: paintingPrize + '#:~:text=For%20Charlie%20and%20Magda',
    text: 'Two friends look down through a screen of leaves. Watch how the green creeps onto their skin, then follow the same colour along the stems of Van Gogh’s irises.',
  },
  {
    id: 'fairy',
    artist: 'Tim Walker',
    title: 'Harry Keita as Delphinium Fairy',
    year: '2022',
    context: 'Fairyland · 2026',
    pair: 'queen',
    url: showLink('walker'),
    text: 'One figure holds a towering delphinium. The other stands on a country. Which object tells you more about the size of the person?',
  },
  {
    id: 'nation',
    artist: 'Es Devlin with Google Arts & Culture Lab',
    title: 'A National Portrait for the National Portrait Gallery',
    year: '2026',
    context: 'Digital portrait · NPG S47',
    pair: 'jane',
    url: whatsOn + 'display/2026/national-portrait-for-npg/',
    text: 'Drawn lines keep remaking a face before giving way to another. Compare that movement with the pencil marks Cassandra left unfinished around Jane’s folded arms.',
  },
  {
    id: 'nick',
    artist: 'Elizabeth Peyton',
    title: 'Nick at home (London)',
    year: '2025',
    context: 'Gallery commission · Unveiled in 2026',
    pair: 'room',
    url:
      gallerySite +
      '/about/press/national-portrait-gallery-unveils-painting-of-former-gallery-director,-nicholas-cullinan,-by-elizabeth-peyton',
    text: 'Peyton painted former Gallery director Nicholas Cullinan at home. What does a room tell you about a person once their job title is out of sight?',
  },
  {
    id: 'jean',
    artist: 'Marc Dalessio',
    title: 'Jean-Denis',
    year: '2025',
    context: 'First prize · Painting 2026',
    pair: 'will',
    url: paintingPrize,
    text: 'A black scarf almost disappears into a black coat. Start at the sliver of white shirt, then see what Shakespeare’s much wider collar does to his face.',
  },
  {
    id: 'warhol',
    artist: 'Gillian Wearing',
    title: 'Me as Warhol in Drag with Scar',
    year: '2010',
    context: 'Spiritual Family · 2026 display',
    pair: 'mask',
    url: showLink('wearing'),
    text: 'Wearing makes a self-portrait by taking on another artist’s face. Compare the eye openings of a carved mask. How does a wearer look back at us?',
  },
];
function londonDay(instant = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(instant);
  return ['year', 'month', 'day'].map((t) => parts.find((p) => p.type === t).value).join('-');
}
function showStatus(show, day) {
  return day < show.start ? 'Coming up' : day > show.end ? 'Past' : 'On now';
}
function showDates(show) {
  const stamp = (iso, year) =>
    new Date(iso + 'T12:00:00Z').toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: year ? 'numeric' : undefined,
      timeZone: 'Europe/London',
    });
  return (
    stamp(show.start, show.start.slice(0, 4) !== show.end.slice(0, 4)) +
    ' – ' +
    stamp(show.end, true)
  );
}
