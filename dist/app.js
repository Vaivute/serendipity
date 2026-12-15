'use strict';
const $ = (s) => document.querySelector(s);
const iconPaths = {
  sound: '<path d="M3 10v4m4-9v14m5-17v20m5-15v10m4-7v4"/>',
  play: '<path d="M6 3l14 9-14 9Z" fill="currentColor" stroke="none"/>',
  pause: '<path d="M6 4h4v16H6zm8 0h4v16h-4z" fill="currentColor" stroke="none"/>',
  external: '<path d="M5 19 19 5M6 5h13v13"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  trail:
    '<circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="6" r="2.5"/><path d="M7.5 18h8.75a3 3 0 0 0 0-6h-8.5a3 3 0 0 1 0-6h8.75"/>',
  menu: '<path d="M3 8.5h18M3 15.5h18"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11.5V16M12 7.8v.3" stroke-width="2"/>',
  tune: '<path d="M3 7h9m5 0h4M3 17h4m5 0h9"/><circle cx="14.5" cy="7" r="2.5"/><circle cx="9.5" cy="17" r="2.5"/>',
  museum: '<path d="m2 8 10-5 10 5H2ZM5 11v7m5-7v7m4-7v7m5-7v7M3 21h18"/>',
  search: '<circle cx="10.5" cy="10.5" r="7.2"/><path d="m16 16 5 5"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  map: '<circle cx="5" cy="11" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="16" cy="19" r="3"/><path d="M7.8 9.75 15 6.3M7.5 12.6l6 4.6"/>',
  bookmark: '<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1Z"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  book: '<path d="M12 6c-2.5-2-6-2-10-2v14c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2v14"/>',
  zoom: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
  compare:
    '<rect x="2" y="5" width="8" height="14" rx="1"/><rect x="14" y="5" width="8" height="14" rx="1"/>',
  dice: '<g transform="rotate(-15 12 12)"><rect x="3" y="3" width="18" height="18" rx="4"/><path stroke-width="3" d="M7.5 7.5h.01M12 12h.01M16.5 16.5h.01"/></g>',
  next: '<path d="m9 5 7 7-7 7"/>',
};
function icon(name) {
  return '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24">' + iconPaths[name] + '</svg>';
}
document.querySelectorAll('[data-icon]').forEach((el) => (el.innerHTML = icon(el.dataset.icon)));
const ids = Object.keys(works),
  key = 'salt-line.art.v1',
  panel = $('#panel'),
  main = $('#main');
const editionOne = new Set(ids.slice(0, 18));
const valid = (id) => ids.includes(id);
const date = (id) => credits[id].objectDate.replace('ca.', 'c.').replace('B.C.', 'BCE');
const nameOf = (id) => works[id].title;
const art = (id, cls = '', large = false) =>
  `<img class="${cls}" src="art/${large ? '' : 'thumb/'}${id}.webp" alt="${large ? works[id].alt : ''}">`;
const linkAt = (a, b) => threads.find((t) => (t.a === a && t.b === b) || (t.a === b && t.b === a));
const opposite = (t, id) => (t.a === id ? t.b : t.a);
const startWork = MixingRoom.parse('mix')[0];
const blank = (first = startWork) => ({
  path: [first],
  seen: [first],
  edges: [],
  saved: [],
  mixes: [],
  mystery: false,
  mode: 'Unexpected',
  guide: null,
  notes: {},
});
const requested = location.hash.slice(1);
const initialMix = MixingRoom.parse(requested);
let state = blank(valid(requested) ? requested : initialMix?.[0]),
  storageOK = true,
  notice,
  expanded = false;
try {
  const data = JSON.parse(localStorage.getItem(key));
  if (
    data &&
    data.path?.length &&
    ['path', 'seen', 'saved'].every((k) => Array.isArray(data[k]) && data[k].every(valid)) &&
    Array.isArray(data.edges) &&
    data.edges.every((i) => Number.isInteger(i) && threads[i])
  )
    state = { ...state, ...data };
} catch {
  storageOK = false;
}
state.mixes = Array.isArray(state.mixes) ? state.mixes.filter(MixingRoom.validMix) : [];
if (!modes.includes(state.mode)) state.mode = 'Unexpected';
if (!Number.isInteger(state.guide) || !routes[state.guide]?.steps.includes(state.path.at(-1)))
  state.guide = null;
const current = () => state.path.at(-1);
// A panel can cover either a work or a mix. Preserve the page underneath it.
const pageKey = () => main.dataset.mix || current();
const panelState = () => ({ path: state.path, guide: state.guide, mix: main.dataset.mix });
const before = () => state.path.at(-2);
const saved = () => state.saved.includes(current());
function persist() {
  try {
    localStorage.setItem(key, JSON.stringify(state));
    storageOK = true;
  } catch {
    storageOK = false;
  }
}
function flash(s) {
  clearTimeout(notice);
  $('#toast').textContent = s;
  notice = setTimeout(() => ($('#toast').textContent = ''), 2300);
}
function openWork(id, via = false, guide = null) {
  if (!valid(id)) return;
  state.guide = guide;
  if (via) {
    const i = threads.indexOf(linkAt(current(), id));
    if (i < 0) return;
    if (!state.edges.includes(i)) state.edges.push(i);
    state.path = [...state.path, id].slice(-90);
  } else state.path = [id];
  if (!state.seen.includes(id)) state.seen.push(id);
  update();
}
function update(push = true) {
  panel.close();
  expanded = false;
  persist();
  render();
  if (push) history.pushState({ path: state.path, guide: state.guide }, '', '#' + current());
  window.scrollTo(0, 0);
  $('h1').focus({ preventScroll: true });
}
function setBookmark() {
  const mark = $('.mark');
  if (mark) {
    mark.setAttribute('aria-pressed', String(saved()));
    mark.setAttribute('aria-label', saved() ? 'Remove from saved' : 'Save artwork');
    mark.title = mark.getAttribute('aria-label');
  }
  const total = state.saved.length + state.mixes.length;
  $('#count').textContent = total;
  $('#count').hidden = !total;
}
function drawChoices() {
  const id = current();
  let paths = threads.filter((t) => t.a === id || t.b === id);
  paths = orderThreads(paths, id, state.mode, before(), state.seen);
  for (const btn of document.querySelectorAll('[data-mode]'))
    btn.setAttribute('aria-pressed', btn.dataset.mode === state.mode);
  if ($('.switch')) $('.switch').setAttribute('aria-checked', state.mystery);
  if ($('#settingHint')) $('#settingHint').textContent = modeHints[state.mode];
  if (!$('#more')) return;
  // The next guided stop already has a dedicated button above the thread choices.
  const trail = routes[state.guide]?.steps;
  if (trail?.includes(id)) {
    const next = trail[trail.indexOf(id) + 1];
    paths = paths.filter((t) => opposite(t, id) !== next);
  }
  $('#more').hidden = paths.length <= 3;
  $('.threads').classList.toggle('expanded', expanded);
  $('.threads').scrollLeft = 0;
  $('.tuning span').textContent = state.mystery ? 'Clues only' : state.mode;
  $('.threads').innerHTML = paths
    .map((t) => {
      const next = opposite(t, id),
        w = works[next];
      const label = state.mystery
        ? `<span class="riddle">?</span><span class="labels"><strong>${t.clue}</strong><small>${t.kind}</small></span>`
        : `${art(next, 'thumb')}<span class="labels"><strong>${t.clue}</strong><small>${w.artist}</small></span>`;
      return `<button class="choice" data-follow="${next}">${label}</button>`;
    })
    .join('');
  $('#more').textContent = expanded ? 'Show fewer' : 'Show all';
  $('#more').setAttribute('aria-expanded', expanded);
}
function showBeyond(push = true) {
  if (push) history.pushState(panelState(), '', '#beyond');
  const tiles = routes
    .map(
      (r, i) => `<button class="route" data-route="${i}">${art(r.cover)}
 <span><b>${r.name}</b><small>${r.question}</small></span></button>`,
    )
    .join('');
  dialog(
    'Beyond the Visible',
    `
 <div class="trail-tabs"><button data-do="map">${icon('map')} My map</button><button data-do="london">${icon('museum')} London</button></div>
 <p class="question">How do artists give form to things we cannot see?</p>
 <div class="routes">${tiles}</div>
 <div class="forms" aria-label="Browse by art form">${forms
   .slice(1)
   .map((f) => `<button data-form="${f}">${f}</button>`)
   .join('')}</div>
 <button class="mix-entry" data-do="mixStart">${icon('sound')}The Mixing Room</button>
 <details class="elsewhere"><summary>Further afield · Six artist and exhibition links</summary>
 <div>${routes.map((r) => further(r)).join('')}</div></details>`,
    true,
  );
  panel.classList.add('beyond');
  document.title = 'Beyond the Visible · Serendipity';
}
function further(r) {
  return `<a class="further" target="_blank" rel="noopener noreferrer" href="${r.url}"><b>${r.artist} ${icon('external')}</b><span><em>${r.title}</em> · ${r.year}</span><small>${r.prompt}</small></a>`;
}
function routeInfo() {
  const r = routes[state.guide];
  if (!r || !r.steps.includes(current())) return '';
  const i = r.steps.indexOf(current()),
    next = r.steps[i + 1];
  return `<aside class="guide-step"><div><button data-do="beyond">${r.name} · ${i + 1} of ${r.steps.length}</button><button data-do="leave">End trail</button></div>
 ${
   next
     ? `<button class="step-next" data-advance="${next}">${linkAt(current(), next).clue}${icon('next')}</button>`
     : `<div class="finished">One more connection</div>${further(r)}<button class="step-next" data-do="beyond">Choose another trail ${icon('next')}</button>`
 }
 </aside>`;
}
function plate(id, small = false) {
  const w = works[id],
    c = credits[id];
  if (readings[id]) {
    const [label, body, action] = readings[id];
    return `<div class="folio leaf-${id}"><div class="eyebrow">${label}</div>
  <blockquote>${
    id === 'sonnet'
      ? body
          .split('\n')
          .map((line) => `<span>${line}</span>`)
          .join('')
      : body
  }</blockquote>
  ${action ? `<a rel="noopener noreferrer" target="_blank" href="${c.url}">${action} ${icon('external')}</a>` : '<small>Original fiction · Serendipity</small>'}</div>`;
  }
  if (music[id]) {
    return `<div class="track">${art(id, 'sleeve', true)}
  <audio aria-label="Play ${w.title}" controls preload="metadata" src="audio/${id}.mp3"></audio>
  <a href="audio/${id}.mp3" hidden>Open recording</a></div>`;
  }
  return `<button class="${small ? 'pair-picture' : 'print'}" data-zoom="${id}" aria-label="Enlarge ${w.title}">${art(id, small ? '' : 'painting', true)}${small ? '' : '<span>' + icon('zoom') + '</span>'}</button>`;
}
function comparisonTile(id) {
  return `<div class="pair-plate">${plate(id, true)}<strong>${nameOf(id)}</strong><small>${works[id].artist} · ${date(id)}</small></div>`;
}
function stopTracks(except) {
  for (const audio of document.querySelectorAll('audio'))
    if (audio !== except && !audio.paused) audio.pause();
}
document.addEventListener(
  'play',
  (e) => {
    if (e.target.matches('audio')) stopTracks(e.target);
  },
  true,
);
document.addEventListener(
  'error',
  (e) => {
    if (e.target.matches?.('audio')) e.target.nextElementSibling.hidden = false;
  },
  true,
);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !panel.open) stopTracks();
});
const modeHints = {
  Familiar: 'Stay close in art form, time and place.',
  Unexpected: 'Mix familiar connections with a few surprises.',
  Radical: 'Start with the biggest leaps across art forms and eras.',
};
function settings() {
  dialog(
    'Thread settings',
    `
    <div class="dial" role="group" aria-label="How far to wander">${modes.map((v) => `<button data-mode="${v}" aria-pressed="${v === state.mode}">${v}</button>`).join('')}</div>
    <p id="settingHint" aria-live="polite">${modeHints[state.mode]}</p>
    <button class="switch" data-do="switch" role="switch" aria-checked="${state.mystery}"><span>Clues only<small>Hide the images and artists in your choices.</small></span></button>
    <button class="pill dark done-set" data-do="close">Done</button>`,
  );
  panel.classList.add('compact');
}
function currentTrail() {
  if (state.path.length < 2) return '';
  return `<section class="breadcrumb"><h3>Your trail</h3><div>${state.path.map((k, i) => `<button data-step="${i}" ${i === state.path.length - 1 ? 'disabled' : ''}>${art(k)}<span>${nameOf(k)}</span></button>`).join('')}</div></section>`;
}
function menu() {
  dialog(
    'Serendipity',
    `
  <div class="menu-items">
   <button data-do="map">${icon('map')} My map & journal</button>
   <button data-do="london">${icon('museum')} London portraits & exhibitions</button>
   <button data-do="settings">${icon('tune')} Thread settings</button>
   <button data-do="about">${icon('info')} About Serendipity</button>
  </div>${currentTrail()}<div class="signature">An experiment by <b>salt___line</b></div>`,
  );
  panel.classList.add('compact');
}
function render() {
  stopTracks();
  delete main.dataset.mix;
  $('nav [data-do="mix"]').removeAttribute('aria-current');
  const id = current(),
    w = works[id],
    from = before(),
    thread = linkAt(id, from);
  document.title = w.title + ' · Serendipity';
  main.innerHTML = `<article class="stage">
    <div class="plate">${plate(id)}</div>
    <section class="copy">
      <div class="work-title">
       <h1 tabindex="-1" class="${w.title.length > 19 ? 'long' : ''}">${w.title}</h1>
       <div class="work-tools">
        <button data-do="detail" aria-label="Artwork notes" title="Artwork notes">${icon('info')}</button>
        <button class="mark" data-do="save">${icon('bookmark')}</button>
       </div>
      </div>
      <div class="caption"><span>${w.artist}</span> <span>${date(id)}</span></div>
      <p class="fact">${w.body}</p>
      ${
        thread
          ? `<div class="from">
        <button class="back-work" data-step="${state.path.length - 2}" aria-label="Back to ${nameOf(from)}">${art(from)}<span>From ${nameOf(from)}</span></button>
        <button class="compare" data-do="compare">${icon('compare')}Compare</button>
       </div><p class="bridge">${thread.bridge}</p>`
          : ''
      }
      ${routeInfo()}
      <div class="heading"><h2>Follow a thread</h2><button class="tuning" data-do="settings" aria-label="Thread settings"><span></span>${icon('tune')}</button></div>
      <div class="threads" aria-live="polite"></div>
      <button id="more" data-do="more" aria-expanded="false" aria-controls="threadChoices"></button>
    </section>
   </article>`;
  $('.threads').id = 'threadChoices';
  setBookmark();
  drawChoices();
}
function dialog(title, html, wide = false) {
  stopTracks();
  panel.className = wide ? 'wide' : '';
  if (title === 'The collection' || title === 'Saved works') panel.classList.add('collection');
  $('#inside').innerHTML =
    `<div class="panelHead"><h2 id="panelTitle" tabindex="-1">${title}</h2><button class="close" data-do="close" aria-label="Close">${icon('close')}</button></div>${html}`;
  if (!panel.open) panel.showModal();
  panel.scrollTop = 0;
  $('#panelTitle').focus({ preventScroll: true });
}
function tiles(list) {
  return list
    .map(
      (k) =>
        `<button data-open="${k}" class="tile">${art(k)}<span>${nameOf(k)}</span><small>${works[k].artist}<br>${date(k)}</small></button>`,
    )
    .join('');
}
let lastPeriod = 'all',
  lastForm = '',
  lastPlace = '',
  lastSearch = '';
function gallery(onlySaved) {
  if (onlySaved) {
    dialog(
      'Saved works',
      (state.mixes.length ? '<h3 class="eyebrow">Saved mixes</h3>' + MixingRoom.savedMarkup() : '') +
        (state.saved.length
          ? '<div class="gallery">' + tiles(state.saved) + '</div>'
          : state.mixes.length
            ? ''
            : '<p>Use the bookmark beside a title to keep a work here.</p><button class="pill dark" data-do="close">Keep exploring</button>'),
    );
    return;
  }
  const places = [...new Set(ids.map((id) => credits[id].place).filter(Boolean))].sort();
  const eras = { all: 'All', earlier: 'Before 1900', modern: '1900–99', now: '2000 onwards' };
  const eraOf = (id) =>
    credits[id].year >= 2000 ? 'now' : credits[id].year >= 1900 ? 'modern' : 'earlier';
  dialog(
    'The collection',
    `<div class="filters">
    <div class="find"><label>${icon('search')}<input aria-label="Search the collection" type="search" placeholder="Artist, title or medium"></label><button data-do="filters" aria-label="Filters" aria-controls="filterOptions" aria-expanded="false">${icon('tune')}</button></div>
    <div id="filterOptions" hidden>
    <div class="periods" role="group" aria-label="Period">${Object.entries(eras)
      .map(([id, text]) => `<button data-period="${id}">${text}</button>`)
      .join('')}</div>
    <div class="searchrow"><select aria-label="Art form"><option value="">All art forms</option>${forms.map((f) => `<option>${f}</option>`).join('')}</select><select aria-label="Place or setting"><option value="">All places</option>${places.map((place) => `<option>${place}</option>`).join('')}</select></div>
    </div><div class="resultrow"><span role="status" id="results"></span><button id="resetFilters" hidden>Clear filters</button></div>
    </div><div class="gallery"></div><p id="empty" hidden>No matches. Try another period or clear your filters.</p>`,
    true,
  );
  const norm = (s) =>
    s
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  const input = $('.filters input'),
    form = $('select[aria-label="Art form"]'),
    region = $('select[aria-label="Place or setting"]'),
    buttons = [...document.querySelectorAll('[data-period]')];
  input.value = lastSearch;
  region.value = lastPlace;
  form.value = lastForm;
  function filter() {
    lastSearch = input.value;
    lastPlace = region.value;
    lastForm = form.value;
    const q = norm(lastSearch).trim().split(/\s+/);
    const hits = ids.filter((id) => {
      if (lastPeriod !== 'all' && eraOf(id) !== lastPeriod) return false;
      const c = credits[id];
      if (lastForm && formOf(id) !== lastForm) return false;
      if (lastPlace && c.place !== lastPlace) return false;
      const text = norm(
        [...Object.values(works[id]), date(id), c.title, c.place, c.source, c.medium].join(' '),
      );
      return q.every((word) => text.includes(word));
    });
    if (lastPeriod === 'all')
      hits.sort(
        (a, b) =>
          Number(londonWorks.includes(b)) - Number(londonWorks.includes(a)) ||
          Number(editionOne.has(a)) - Number(editionOne.has(b)),
      );
    else hits.sort((a, b) => credits[b].year - credits[a].year);
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.period === lastPeriod));
    const choices = [lastForm, lastPeriod === 'all' ? '' : eras[lastPeriod], lastPlace].filter(Boolean);
    $('#results').textContent = [
      hits.length + (hits.length === 1 ? ' work' : ' works'),
      ...choices,
    ].join(' · ');
    $('[data-do="filters"]').classList.toggle('active', !!choices.length);
    $('#resetFilters').hidden = !(lastSearch || lastForm || lastPlace || lastPeriod !== 'all');
    $('.gallery').innerHTML = tiles(hits);
    $('#empty').hidden = hits.length !== 0;
  }
  input.oninput = form.onchange = region.onchange = filter;
  for (const b of buttons)
    b.onclick = () => {
      lastPeriod = b.dataset.period;
      filter();
    };
  $('#resetFilters').onclick = () => {
    lastPeriod = 'all';
    input.value = '';
    form.value = region.value = '';
    filter();
  };
  filter();
}
function detail() {
  const id = current(),
    w = works[id],
    credit = credits[id];
  dialog(
    w.title,
    `<div class="byline">${w.artist} · ${date(id)} · ${w.medium}${credit.place ? ' · ' + credit.place : ''}</div><p>${w.detail}</p>${londonShortcut(id)}
 ${readings[id] || music[id] ? '' : `<button class="mini" data-zoom="${id}">${art(id, 'detailArt')}<span>Enlarge</span></button>`}
 <p class="record"><b>${credit.title}</b><br>${credit.medium.replaceAll(';', ',')}<br>${credit.creditLine}<br>${credit.source}${credit.accessionNumber ? ', ' + credit.accessionNumber : ''} · ${credit.rights}</p>
 <div class="sources">${credit.url ? galleryLink(credit.url, credit.source === 'The Metropolitan Museum of Art' ? 'View at The Met' : credit.source) : ''}
 ${credit.license ? galleryLink(credit.license, 'Photo licence') : ''}
 ${music[id] ? galleryLink('audio/' + id + '.mp3', 'Open recording') : ''}
 ${credit.imagePage && credit.imagePage !== credit.url ? `<a href="${credit.imagePage}" target="_blank" rel="noopener noreferrer">Image credit</a>` : ''}
 ${id === 'rhino' ? '<a href="https://www.clevelandart.org/art/1993.9" target="_blank" rel="noopener noreferrer">Cleveland Museum of Art</a>' : ''}</div>`,
  );
}
function compare() {
  const a = before(),
    b = current(),
    t = linkAt(a, b);
  if (!t) return;
  dialog(
    'Side by side',
    `<div class="pair ${[a, b].some((k) => music[k] || readings[k]) ? 'mixed' : ''}">${[a, b].map(comparisonTile).join('')}</div>
 <div class="eyebrow">${t.kind}</div><p>${t.bridge}</p>
 <label for="idea">What do you notice?</label><textarea rows="2" maxlength="1500" id="idea" placeholder="Add a thought to this connection…"></textarea>
 <div class="toolrow"><button class="pill dark" data-do="close">Keep exploring</button><small id="noteStatus">Notes stay in this browser.</small></div>`,
    true,
  );
  const field = $('#idea'),
    id = threads.indexOf(t);
  field.value = state.notes[id] || '';
  field.oninput = () => {
    state.notes[id] = field.value;
    persist();
    $('#noteStatus').textContent = storageOK ? 'Saved in this browser.' : 'Kept for this session.';
  };
}
function zoom(id) {
  const back = $('#panel[open] .pair') ? 'compare' : $('#panel[open] .byline') ? 'detail' : 'close';
  dialog(
    nameOf(id),
    `<div class="zoomView"><button data-do="magnify" aria-label="Toggle magnification">${art(id, '', true)}</button></div><div class="toolrow"><button class="pill" data-do="magnify" id="magnify">Zoom in</button><button class="small" data-do="${back}">${back === 'compare' ? 'Back to comparison' : back === 'detail' ? 'Back to notes' : 'Done'}</button></div>`,
    true,
  );
}
function magnify(e) {
  const box = $('.zoomView'),
    img = box.querySelector('img'),
    b = img.getBoundingClientRect();
  const on = box.classList.toggle('closer');
  $('#magnify').textContent = on ? 'Fit artwork' : 'Zoom in';
  const direct = e.target === img && e.detail > 0;
  box.scrollLeft = on
    ? img.width * (direct ? (e.clientX - b.left) / b.width : 0.5) - box.clientWidth / 2
    : 0;
  box.scrollTop = on
    ? img.height * (direct ? (e.clientY - b.top) / b.height : 0.5) - box.clientHeight / 2
    : 0;
}
function mapView() {
  const visited = state.seen,
    n = visited.length;
  // Group by discovery order, reversing alternate rows to keep long paths continuous.
  const cols = Math.min(n, Math.max(2, Math.min(5, Math.floor((innerWidth - 65) / 126)))),
    rows = Math.ceil(n / cols);
  const pos = visited.map((id, i) => {
    const r = Math.floor(i / cols),
      c = r % 2 ? cols - 1 - (i % cols) : i % cols;
    return { id, x: c * 129 + 68, y: r * 155 + 56 };
  });
  const width = cols * 129 + 7,
    height = rows * 155 + 6;
  const journal = state.edges
    .slice()
    .reverse()
    .map((i) => {
      const t = threads[i];
      return `<button class="entry" data-replay="${i}"><span>${nameOf(t.a)} × ${nameOf(t.b)}</span>${state.notes[i]?.trim() ? icon('book') : ''}${icon('next')}</button>`;
    })
    .join('');
  const edges = state.edges
    .map((i, j) => {
      const { a, b } = threads[i],
        p = pos.find((n) => n.id === a),
        q = pos.find((n) => n.id === b);
      if (!p || !q) return '';
      const cy = p.y === q.y ? p.y - 65 : (p.y + q.y) / 2,
        cx = p.x === q.x ? p.x + 64 : (p.x + q.x) / 2;
      return `<path fill="none" stroke="${linkAt(current(), before()) === threads[i] ? '#cb4725' : '#a49b80'}" stroke-width="1.6" d="M${p.x} ${p.y} Q${cx} ${cy} ${q.x} ${q.y}"/>`;
    })
    .join('');
  const nodes = pos
    .map(
      (p) =>
        `<button class="node ${p.id === current() ? 'on' : ''}" style="top:${p.y}px;left:${p.x}px" data-open="${p.id}">${art(p.id)}<span>${nameOf(p.id)}</span></button>`,
    )
    .join('');
  dialog(
    'My map',
    `<p>${n} of ${ids.length} works visited. ${state.edges.length ? 'Choose a work to branch out again. Lines mark threads you followed.' : 'Follow a thread below a work to draw your first connection.'}</p>
 ${currentTrail()}
 <div class="maparea"><div class="canvas" style="width:${width}px;height:${height}px"><svg width="${width}" height="${height}" aria-hidden="true">${edges}</svg>${nodes}</div></div>
 <div class="toolrow"><button class="pill dark" data-do="export">Download journal</button><button class="small" data-do="random">Surprise me</button><button class="small" data-do="reset">Start over</button></div>
 ${journal ? '<h3 class="eyebrow">Revisit a comparison</h3>' + journal : ''}`,
  );
  const node = $('.node.on');
  if (node) node.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}
function download() {
  const text = [
    '# Serendipity · My art journal',
    '',
    '## Artworks',
    ...state.seen.map(
      (id) =>
        '\n- [' +
        nameOf(id) +
        '](<' +
        (credits[id].url || new URL('#' + id, location.href).href) +
        '>' +
        '), ' +
        works[id].artist +
        ', ' +
        date(id),
    ),
    '\n## Connections',
  ];
  for (const i of state.edges) {
    const t = threads[i];
    text.push('\n### ' + nameOf(t.a) + ' × ' + nameOf(t.b), '', t.bridge);
    if (state.notes[i]) text.push('', 'My note', state.notes[i]);
  }
  if (state.saved.length) text.push('\n## Saved', ...state.saved.map((k) => '- ' + nameOf(k)));
  if (state.mixes.length) {
    text.push(
      '\n## Saved mixes',
      ...state.mixes.map((m) => {
        const label = m.slice(0, 3).map(nameOf).join(' × ');
        return '- [' + label + '](<' + new URL('#' + MixingRoom.keyFor(m), location.href).href + '>)';
      }),
    );
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text.join('\n')], { type: 'text/markdown;charset=utf-8' }));
  a.download = 'Serendipity-journal.md';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2500);
}
// The London guide is a view over the reader’s current place. Opening it does not
// add an artwork to the journal. URLs are shareable even with empty browser storage.
const londonTabs = { london: 'Portraits', 'new-portraits': 'New work', exhibitions: 'What’s on' };
const isLondon = (value) => Object.hasOwn(londonTabs, value);
let showFilter = 'All';
function galleryLink(href, label) {
  return `<a class="gallery-link" target="_blank" rel="noopener noreferrer" href="${href}">${label}</a>`;
}
function pairButton(id) {
  return `<button class="london-pair" data-open="${id}">${art(id)}<span><small>Pair with</small>${nameOf(id)}</span></button>`;
}
function portraitGrid() {
  return `<div class="portrait-grid">${londonWorks
    .map((id) => {
      const w = works[id];
      return `<button class="portrait-tile" data-open="${id}">
       <span class="portrait-window">${art(id)}${id === 'loge' ? '<small>Guest · Philadelphia</small>' : ''}</span>
       <strong>${w.title}</strong><span>${id === 'eth' ? 'Self-portrait' : w.artist} · ${date(id).replaceAll(' ', '&nbsp;')}</span></button>`;
    })
    .join('')}</div>
  <div class="london-foot">Seven collection portraits and a guest painting from the Philadelphia Museum of Art featured in the Gallery’s 2027 Cassatt programme. ${galleryLink(gallerySite + '/collections/new/', 'Latest acquisitions at the Gallery')}</div>`;
}
function recentPanel(focus) {
  const ordered = [...newPortraits].sort((a, b) => Number(b.id === focus) - Number(a.id === focus));
  return `<p class="london-intro">Open each portrait on the Gallery’s website, then try its pairing here in Serendipity.</p>
    <div class="new-grid">${ordered
      .map(
        (p) => `<article class="new-entry">
     <div class="london-label">${p.context}</div>
     <h3>${p.title}</h3><div class="artist-name">${p.artist} · ${p.year}</div>
     <p>${p.text}</p>
     <div class="new-actions">${galleryLink(p.url, 'View at the Gallery')}${pairButton(p.pair)}</div>
    </article>`,
      )
      .join('')}</div>
    <div class="london-foot">Selected from the 2026 programme. Contemporary images open in a new tab with their original credits. ${galleryLink(gallerySite + '/collections/new/', 'See new portraits at the Gallery')}</div>`;
}
function calendarPanel() {
  const day = londonDay();
  const groups = ['On now', 'Coming up', 'Past'];
  const count = (f) =>
    shows.filter((s) => f === 'All' || (f === 'Free' ? s.free : showStatus(s, day) === f)).length;
  const options = ['All', 'On now', 'Coming up', 'Free', 'Past'].filter(count);
  if (!options.includes(showFilter)) showFilter = 'All';
  const listings = groups
    .map((status) => {
      const available = shows.filter(
        (s) =>
          showStatus(s, day) === status &&
          (showFilter === 'All' || showFilter === status || (showFilter === 'Free' && s.free)),
      );
      if (!available.length) return '';
      if (status === 'Past') available.sort((a, b) => b.end.localeCompare(a.end));
      if (status === 'Coming up') available.sort((a, b) => a.start.localeCompare(b.start));
      return `<section class="show-group"><h3>${status}</h3>${available
        .map(
          (s) => `
       <article class="show-row">
        <div class="show-info">
          <span>${showDates(s)}</span><small>${[s.free ? 'Free' : '', s.place].filter(Boolean).join(' · ')}</small>
        </div>
        <div class="show-details">
         <h4>${galleryLink(showLink(s.id), s.title)}</h4>
         <p>${s.note}</p>
         <div class="show-links">${galleryLink(showLink(s.id), status === 'Past' ? 'Gallery archive' : 'Gallery details')}
         ${s.focus ? `<button data-feature="${s.focus}">${s.id.endsWith('27') ? '2026 highlight' : 'Featured portrait'}</button>` : ''}</div>
        </div>
        ${pairButton(s.pair)}
       </article>`,
        )
        .join('')}</section>`;
    })
    .join('');
  return `<div class="guide-head"><span>Listings checked ${londonDatesChecked}</span>${galleryLink(whatsOn, 'Full Gallery calendar')}</div>
    <div class="calendar-options" role="group" aria-label="Filter exhibitions">${options.map((f) => `<button data-filter="${f}" aria-pressed="${showFilter === f}">${f} <span>${count(f)}</span></button>`).join('')}</div>
    ${listings}
    <div class="london-foot">Dates follow London time. Our pairings are suggestions for looking, independent of the exhibition checklist. Check the Gallery for opening times and changes before visiting.</div>`;
}
function openLondon(tab = 'london', focus = '', change = 'push') {
  if (!isLondon(tab)) return;
  if (change === 'push') {
    showFilter = 'All';
    history.pushState(panelState(), '', '#' + tab);
  } else if (change === 'replace')
    history.replaceState(panelState(), '', '#' + tab);
  const tabs = Object.entries(londonTabs)
    .map(([k, v]) => `<button data-london="${k}" aria-pressed="${k === tab}">${v}</button>`)
    .join('');
  dialog(
    'National Portrait Gallery',
    `
   <div class="guide-place">St Martin’s Place · London</div>
   <div class="guide-tabs" role="group" aria-label="London guide">${tabs}</div>
   <div class="guide-body">${tab === 'exhibitions' ? calendarPanel() : tab === 'new-portraits' ? recentPanel(focus) : portraitGrid()}</div>`,
    true,
  );
  panel.classList.add('london-guide');
  if (change === 'replace')
    document.querySelector('[data-london="' + tab + '"]').focus({ preventScroll: true });
}
panel.addEventListener('close', () => {
  if (panel.open) return;
  document.title = main.dataset.mix
    ? $('main h1').textContent + ' · The Mixing Room · Serendipity'
    : nameOf(current()) + ' · Serendipity';
  for (const audio of panel.querySelectorAll('audio')) audio.pause();
  if (isLondon(location.hash.slice(1)) || location.hash === '#beyond')
    history.replaceState({ path: state.path, guide: state.guide }, '', '#' + pageKey());
});
function londonShortcut(id) {
  if (id === 'loge' || id === 'stage')
    return '<button class="read local-guide" data-do="exhibitions"><span>London shows</span></button>';
  const pick = newPortraits.find((p) => p.pair === id);
  if (pick)
    return `<button class="read local-guide" data-feature="${pick.id}"><span>London pairing</span></button>`;
  if (londonWorks.includes(id))
    return '<button class="read local-guide" data-do="london"><span>London portraits</span></button>';
  return '';
}

const actions = {
  settings,
  menu,
  filters: () => {
    const group = $('#filterOptions');
    group.hidden = !group.hidden;
    $('[data-do="filters"]').setAttribute('aria-expanded', !group.hidden);
  },
  mix: () => {
    if (main.dataset.mix) window.scrollTo(0, 0);
    else MixingRoom.open(MixingRoom.seed(current()));
  },
  mixStart: () => MixingRoom.open(MixingRoom.parse('mix')),
  beyond: () => showBeyond(),
  leave: () => {
    state.guide = null;
    persist();
    $('.guide-step')?.remove();
    drawChoices();
    $('.tuning').focus({ preventScroll: true });
    history.replaceState({ path: state.path, guide: null }, '', location.href);
  },
  london: () => openLondon(),
  exhibitions: () => openLondon('exhibitions'),
  close: () => panel.close(),
  index: () => gallery(false),
  saved: () => gallery(true),
  map: mapView,
  detail,
  compare,
  magnify,
  export: download,
  save: () => {
    const id = current();
    if (saved()) state.saved = state.saved.filter((k) => k !== id);
    else state.saved.push(id);
    persist();
    setBookmark();
    flash(
      saved() ? (storageOK ? 'Saved to your collection' : 'Saved for this visit') : 'Removed from saved',
    );
  },
  switch: () => {
    state.mystery = !state.mystery;
    persist();
    drawChoices();
  },
  more: () => {
    expanded = !expanded;
    if (!expanded) $('.heading').scrollIntoView({ block: 'nearest' });
    drawChoices();
  },
  random: () => {
    let pool = ids.filter((k) => !state.seen.includes(k));
    if (!pool.length) pool = ids.filter((k) => k !== current());
    openWork(pool[Math.floor(Math.random() * pool.length)]);
  },
  reset: () =>
    dialog(
      'A fresh map?',
      '<p>This clears your map, trail and notes in this browser. Your saved artworks stay. You can download a journal before clearing.</p><div class="toolrow"><button class="pill dark" data-do="clear">Clear map and notes</button><button class="small" data-do="export">Download journal</button><button class="small" data-do="map">Cancel</button></div>',
    ),
  clear: () => {
    state = {
      ...blank(),
      saved: state.saved,
      mixes: state.mixes,
      mystery: state.mystery,
      mode: state.mode,
    };
    update();
  },
  about: () =>
    dialog(
      'Serendipity',
      `<div class="signature">An experiment by <b>salt___line</b></div>
      <p class="question">What do the things you love have in common?</p>
      <p>Keep a few portraits, a sculpture, a piece of music. Open <b>Saved</b> and look for a thread of your own. A repeated shape? A certain stillness?</p>
      <p>Swipe through the threads beneath a work. Choose one to see the connection. In <b>Thread settings</b> you can change how far to wander or switch on <b>Clues only</b>.</p>
      <p>Use <b>Compare</b> to see, read or hear two works together and record a thought. Every connection is a suggestion for looking. It doesn’t imply that one artist knew the other’s work.</p>
      <p><b>Trails</b> offers six routes through the collection. In <b>Mix</b>, drag a sculpture into a picture and play a score. Traces draws each note as it sounds.</p>
      <p>The collection includes ${ids.length} works and ${threads.length} connections. Tap the information icon by a title for notes, credits and sources. Two original compositions, the Bach arrangement and one short fiction were created with AI assistance.</p>
      <p>Your map, notes and saved items stay in this browser. Download your journal from My map.</p>
      <div class="toolrow"><button class="pill dark" data-do="map">My map</button><button class="small" data-do="index">Collection</button></div>`,
    ),
};
document.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b || b.disabled) return;
  const d = b.dataset;
  if (d.recall !== undefined) {
    const m = state.mixes[Number(d.recall)];
    if (m) MixingRoom.open(m, !main.dataset.mix);
  } else if (d.route !== undefined) {
    const i = Number(d.route);
    openWork(routes[i].steps[0], false, i);
  } else if (d.advance) openWork(d.advance, true, state.guide);
  else if (d.form) {
    lastPeriod = 'all';
    lastPlace = lastSearch = '';
    lastForm = d.form;
    history.replaceState({ path: state.path, guide: state.guide }, '', '#' + pageKey());
    gallery(false);
  } else if (d.mode) {
    state.mode = d.mode;
    expanded = false;
    persist();
    drawChoices();
  } else if (d.london) openLondon(d.london, '', 'replace');
  else if (d.feature) openLondon('new-portraits', d.feature, panel.open ? 'replace' : 'push');
  else if (d.filter) {
    showFilter = d.filter;
    $('.guide-body').innerHTML = calendarPanel();
    panel.scrollTop = 0;
    document.querySelector('[data-filter="' + d.filter + '"]').focus({ preventScroll: true });
  } else if (d.do) actions[d.do](e);
  else if (d.open) openWork(d.open);
  else if (d.replay !== undefined) {
    const t = threads[Number(d.replay)];
    state.guide = null;
    state.path = [t.a, t.b];
    update();
    compare();
  } else if (d.follow) openWork(d.follow, true);
  else if (d.zoom) zoom(d.zoom);
  else if (d.step !== undefined) {
    state.path = state.path.slice(0, Number(d.step) + 1);
    if (!routes[state.guide]?.steps.includes(current())) state.guide = null;
    update();
  }
});
panel.addEventListener('click', (e) => {
  if (e.target === panel) panel.close();
});
window.addEventListener('popstate', (e) => {
  const id = location.hash.slice(1),
    path = e.state?.path;
  state.guide = e.state?.guide ?? null;
  const mix = MixingRoom.parse(id);
  if (mix || isLondon(id) || id === 'beyond') {
    if (path?.every(valid) && path.length) {
      state.path = path;
      persist();
    }
    if (mix) return MixingRoom.open(mix, false);
    const underneath = e.state?.mix && MixingRoom.parse(e.state.mix);
    if (underneath) MixingRoom.open(underneath, false);
    else render();
    history.replaceState(panelState(), '', '#' + id);
    if (id === 'beyond') showBeyond(false);
    else openLondon(id, '', 'history');
    return;
  }
  if (id === 'modern' || id === 'contemporary') {
    history.replaceState({ path: state.path, guide: state.guide }, '', '#' + current());
    lastForm = lastPlace = lastSearch = '';
    lastPeriod = id === 'modern' ? 'modern' : 'now';
    gallery(false);
    return;
  }
  if (valid(id)) {
    state.path = path?.at(-1) === id && path.every((k) => state.seen.includes(k)) ? path : [id];
    if (!state.seen.includes(id)) state.seen.push(id);
    update(false);
  }
});
if (valid(requested) && requested !== current()) {
  state.guide = null;
  state.path = [requested];
  if (!state.seen.includes(requested)) state.seen.push(requested);
}
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
persist();
if (initialMix) {
  MixingRoom.open(initialMix, false);
} else {
  const overlay = isLondon(requested) || requested === 'beyond';
  history.replaceState(panelState(), '', '#' + (overlay ? requested : current()));
  render();
  if (requested === 'modern' || requested === 'contemporary') {
    lastPeriod = requested === 'modern' ? 'modern' : 'now';
    gallery(false);
  } else if (isLondon(requested)) openLondon(requested, '', 'history');
  else if (requested === 'beyond') showBeyond(false);
}
