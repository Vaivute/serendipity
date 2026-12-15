// Live paper theatre. The original source images are never overwritten.
// Coordinates below are traced in the space of each photograph's thumbnail.
const MixingRoom = (() => {
  const silhouettes = {
    pipes: {
      size: [580, 377],
      box: [128, 84, 300, 229],
      path: 'M129 105L129 99 133 100 134 94 140 96 141 91 151 93 151 89 167 90 168 86 188 89 189 86 217 90 219 86 257 93 260 87 329 95 330 92 397 105 394 108 419 113 418 116 426 119 420 128 412 127 413 131 407 131 406 134 401 134 401 138 392 138 389 142 401 161 397 163 404 168 400 172 385 175 387 180 400 179 397 185 384 188 391 192 389 197 364 200 379 203 377 208 341 211 369 214 368 218 338 219 363 224 360 229 329 229 354 235 354 238 322 237 350 245 348 247 324 247 341 254 338 257 326 257 340 265 331 267 335 276 327 279 339 284 338 287 329 289 345 294 344 298 330 301 357 303 356 307 275 309 275 306 297 303 297 299 274 297 275 295 296 293 296 289 276 287 277 284 300 281 281 278 283 274 302 272 284 267 285 263 301 261 289 257 290 254 305 252 288 247 288 244 307 243 285 237 286 233 305 233 286 228 286 224 304 222 287 219 287 215 298 214 297 211 287 210 287 206 303 203 288 200 288 196 302 194 289 192 289 188 300 183 293 183 290 179 294 175 288 171 304 160 299 155 286 160 284 153 281 159 279 153 258 142 231 134 231 131 210 126 184 122 185 119 159 116 159 113 135 111 136 106Z',
    },
    stride: {
      size: [458, 610],
      box: [98, 18, 296, 550],
      path: 'M129 78L136 63 145 55 153 53 159 48 168 45 174 38 183 34 188 23 195 20 215 23 242 23 252 28 261 35 274 39 284 61 288 68 287 90 276 101 274 102 271 122 265 146 262 158 258 186 260 198 267 207 271 232 274 249 281 278 286 311 286 331 292 347 302 363 305 386 308 419 315 429 334 435 375 437 384 448 391 469 391 483 332 505 250 535 179 562 153 566 137 560 115 555 107 550 100 528 109 506 117 503 126 476 152 462 154 448 151 404 153 384 157 376 153 360 148 313 147 288 156 250 160 213 168 185 172 138 170 122 158 115 152 101 144 98 134 87Z M176 460L180 428 189 400 185 374 191 339 197 303 203 279 214 258 220 262 231 284 250 316 256 337 268 355 281 393 293 431 271 446 246 457 207 464Z',
    },
    place: {
      size: [580, 354],
      box: [141, 126, 22, 74],
      path: 'M151 126.5Q155 126.5 154 132L153.4 134.4 159.8 136.7 161 141 161.8 162 160 164 158 144 157.5 154 159 163 157 176 156 194 157 198 154 198 153 178 152 164 151 176 150 194 151 198 147 198 147.5 188 146 177 145 164 146.8 145 143.5 164 142 162 143.2 141 145 136.6 150 134.4 148.8 130Q148.5 127 151 126.5Z',
    },
    mask: {
      size: [192, 300],
      box: [37, 23, 111, 263],
      path: 'M39 123Q38 55 62 35Q74 23 94 25Q140 23 144 76L146 124 141 143 130 172 128 183 124 187Q132 224 121 228L120 240 125 244 132 261 113 265 115 252 106 247 104 239 111 232 85 234 89 267 93 270 93 282 87 284 83 281 83 269 88 266 84 233 74 228 64 215 57 185 58 178Z M112 233L120 230 119 244 112 241Z',
    },
    prow: {
      size: [217, 300],
      box: [60, 36, 97, 245],
      path: 'M64 95Q62 40 106 38Q150 35 150 94L146 123 134 149 127 162 141 166 149 176 155 248 154 278 148 279 132 237 91 238 72 278 64 275 65 252 62 244 70 171 74 167 91 161 77 146Z M90 158L84 164 82 205 91 188Z M131 163L128 190 139 218 135 168Z',
    },
  };
  const editions = [
    [
      'An inner shore',
      'virginia',
      'place',
      'reply',
      16,
      68,
      32,
      'What does a portrait sound like? Put the figure in the path of Woolf’s gaze. Which voice in the duet belongs to whom?',
    ],
    [
      'Weather organ',
      'field',
      'pipes',
      'drizzle',
      32,
      47,
      64,
      'The cypresses bend. The steel tree catches the wind. Where would you put it to make the whole field sing?',
    ],
    [
      'A place in the wave',
      'wave',
      'place',
      'drizzle',
      53,
      61,
      26,
      'Move the iron figure closer to Fuji. How small can a person become before the wave starts to sound frightening?',
    ],
    [
      'The fifth step',
      'mondrian',
      'stride',
      'prelude',
      59,
      49,
      80,
      'Try landing a foot on a black line. Does the grid start keeping time with Bach?',
    ],
    [
      'The sea answers',
      'ciur',
      'prow',
      'reply',
      68,
      58,
      54,
      'Bring the carved prow close to the sails. Listen for the moment the second voice catches up.',
    ],
    [
      'A small bell',
      'klint',
      'mask',
      'prelude',
      53,
      49,
      60,
      'Find a circle to echo the eyes. Listen for a note that could set the little bell in motion.',
    ],
    [
      'Rehearsal in bronze',
      'stage',
      'stride',
      'prelude',
      36,
      56,
      65,
      'Move the bronze into the rehearsal. Which dancer seems to be teaching it to walk?',
    ],
    [
      'A second sky',
      'rain',
      'pipes',
      'drizzle',
      69,
      34,
      53,
      'Where would the wind strike first? Move the pipes across the diagonal lines of rain.',
    ],
  ];
  const pools = [
    Object.keys(works).filter((k) => formOf(k) === 'Visual art'),
    Object.keys(silhouettes),
    Object.keys(music),
  ];
  const labels = ['Art', 'Sculpture', 'Music'];
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  const round = (n) => Math.round(n * 10) / 10;
  const match = (a, b) => a.slice(0, 3).every((k, i) => k === b[i]);
  function validMix(m) {
    return (
      Array.isArray(m) &&
      m.length === 6 &&
      pools.every((pool, i) => pool.includes(m[i])) &&
      m.slice(3).every((n) => Number.isFinite(n) && n >= 0 && n <= 100) &&
      m[5] >= 12 &&
      m[5] <= 94
    );
  }
  function parse(hash) {
    if (hash === '' || hash === 'mix') return editions[0].slice(1, 7);
    if (!hash.startsWith('mix/')) return null;
    const m = hash
      .slice(4)
      .split('/')
      .map((v, i) => (i < 3 ? v : Number(v)));
    return validMix(m) ? m : null;
  }
  const keyFor = (m) => 'mix/' + m.join('/');
  function seed(id) {
    const exact = editions.find((e) => e.slice(1, 4).includes(id));
    if (exact) return exact.slice(1, 7);
    if (readings[id]) return seed({ sonnet: 'wave', dalloway: 'virginia', fog: 'rain', coat: 'klint' }[id]);
    const connected = threads
      .filter((t) => t.a === id || t.b === id)
      .map((t) => (t.a === id ? t.b : t.a));
    const e =
      editions.find((e) => connected.includes(e[2])) ||
      editions.find((e) => connected.includes(e[3])) ||
      editions[0];
    return [id, ...e.slice(2, 7)];
  }
  function bounds(m) {
    const [, , w, h] = silhouettes[m[1]].box;
    const width = (m[5] * w) / h / 1.5;
    const x = round(clamp(m[3], width / 2, 100 - width / 2));
    const y = round(clamp(m[4], m[5] / 2, 100 - m[5] / 2));
    return { x, y, width };
  }
  function figure(id) {
    const { box, size, path } = silhouettes[id];
    return `<svg aria-hidden="true" width="100%" height="100%" viewBox="${box.join(' ')}">
    <defs><clipPath id="paper-silhouette"><path d="${path}" clip-rule="evenodd"/></clipPath></defs>
    <image clip-path="url(#paper-silhouette)" href="art/${id}.webp" width="${size[0]}" height="${size[1]}" preserveAspectRatio="none"/></svg>`;
  }
  const seconds = (t) => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
  const numbered = (i) => String(i + 1).padStart(2, '0');
  const title = (m) => editions.find((e) => match(m, e.slice(1)))?.[0] || 'Your mix';
  const saved = () => state.mixes.filter(validMix);
  function source(id) {
    const c = credits[id];
    return `<div><button data-open="${id}">${art(id)}<span>${works[id].title} ${icon('next')}</span></button>
   <small>${works[id].artist} · ${date(id)}<br>${c.creditLine} · ${c.rights}</small>
   ${c.imagePage ? galleryLink(c.imagePage, 'Photograph') : ''} ${c.license ? galleryLink(c.license, 'Licence') : ''}</div>`;
  }
  function selectLayer(i, m) {
    const options = pools[i]
      .map(
        (id) =>
          `<option value="${id}" ${m[i] === id ? 'selected' : ''}>${works[id].title} · ${works[id].artist}</option>`,
      )
      .join('');
    return `<label class="mix-layer"><span class="layer-thumb"></span><span class="layer-caption"><span class="eyebrow">${labels[i]}</span><strong></strong><small></small></span>${icon('next')}
   <select aria-label="${labels[i]}" data-layer="${i}">${options}</select></label>`;
  }
  // Derive the marks from the same note events as the recordings. Scrubbing is reversible.
  function drawScore(ctx, m, time, enabled) {
    ctx.clearRect(0, 0, 900, 600);
    if (!enabled) return;
    const points = mixCues[m[2]];
    const x = m[3] * 9,
      y = m[4] * 6,
      foot = y + m[5] * 2.9;
    ctx.lineWidth = 1.8;
    for (const [ms, pitch, pan, level] of points) {
      const age = time - ms / 1000;
      if (age < 0) break;
      if (age > 2.9) continue;
      const t = age / 2.9;
      const radius = 10 + 173 * Math.pow(t, 0.78);
      ctx.globalAlpha = Math.min(1, age * 14) * (1 - t) * 0.96;
      ctx.strokeStyle = pan < 50 ? '#fff8d9' : '#fa6638';
      ctx.fillStyle = ctx.strokeStyle;
      ctx.beginPath();
      if (m[2] === 'drizzle') {
        const cx = clamp(x + (pan - 50) * 7, 4, 896),
          cy = clamp(foot - (pitch - 50) * 6, 12, 586);
        ctx.ellipse(cx, cy, radius, radius * 0.28, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, level / 10, 0, Math.PI * 2);
        ctx.fill();
      } else if (m[2] === 'prelude') {
        const cx = x + (pitch - 68) * 32;
        ctx.fillRect(cx, foot - radius * 1.7, 3, 1.7 * radius);
        ctx.fillRect(cx - 4, foot - 1.7 * radius, 11, 5);
      } else {
        ctx.arc(x + (pan - 50) * 3.3, y + (69 - pitch) * 10, radius * 1.23, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  }
  function open(initial, push = true) {
    let m = initial.slice();
    if (!validMix(m)) return;
    let frame,
      grab,
      last = editions.findIndex((e) => match(m, e.slice(1))),
      previous = [];
    let showMarks = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (push) history.pushState({ path: state.path, guide: state.guide }, '', '#' + keyFor(m));
    panel.close();
    stopTracks();
    main.innerHTML = `<section class="mixing" aria-label="The Mixing Room">
   <div class="mix-layout">
    <div class="mix-view">
      <div class="mix-stage" tabindex="0" role="group" aria-describedby="mix-note" aria-label="Collage. Move the sculpture by dragging or using the arrow keys.">
       <img class="mix-art" alt=""><canvas width="900" height="600" aria-hidden="true"></canvas><div class="mix-object"></div>
      </div>
      <details class="mix-note">
       <summary><span id="mix-note" aria-live="polite"></span>${icon('next')}</summary>
       <p class="mix-detail"></p>
       <p class="mix-question"></p>
       <button>${icon('zoom')}View full artwork</button>
      </details>
      <div class="mix-player">
        <audio preload="metadata" loop></audio><a hidden>Open recording</a>
        <button class="mix-transport" aria-label="Play music"></button>
        <span class="mix-elapsed">0:00</span><input class="mix-seek" aria-label="Seek in music" type="range" min="0" max="41" step="0.05" value="0"><span class="mix-length"></span>
        <button class="mix-animate" aria-label="Traces" aria-pressed="${showMarks}" title="Draw the notes over the scene">${icon('sound')}<span>Traces</span></button>
      </div>
      <div class="mix-size"><span>Drag to reposition</span>
       <label>Size<input aria-label="Sculpture size" type="range" min="12" max="94" step="1"></label></div>
    </div>
    <div class="mix-options">
     <div class="mix-presets"><span class="eyebrow"></span><div>
      <button aria-label="Previous mix" class="mix-prev">${icon('next')}</button>
      <button aria-label="Next mix" class="mix-next">${icon('next')}</button></div></div>
     <h1 tabindex="-1" aria-live="polite"></h1>
     <div class="mix-layers">${pools.map((_, i) => selectLayer(i, m)).join('')}</div>
     <div class="mix-buttons"><button class="pill dark mix-shuffle">${icon('dice')}Remix</button>
       <button class="pill mix-save">${icon('bookmark')}<span>Save mix</span></button></div>
     <small class="mix-feedback" role="status"></small>
     <button class="mix-explore"><span></span>${icon('next')}</button>
    </div>
   </div>
   <details class="mix-sources"><summary>Original works and credits</summary><div></div></details>
   <div class="mix-shelf"></div></section>`;
    $('nav [data-do="mix"]').setAttribute('aria-current', 'page');
    const get = (s) => main.querySelector(s);
    const scene = get('.mix-stage'),
      obj = get('.mix-object'),
      artwork = get('.mix-art'),
      ctx = get('canvas').getContext('2d'),
      audio = get('audio'),
      play = get('.mix-transport'),
      lines = get('.mix-animate'),
      size = get('.mix-size input'),
      seek = get('.mix-seek'),
      save = get('.mix-save'),
      notify = get('.mix-feedback'),
      shelf = get('.mix-shelf');
    const renderMarks = () => drawScore(ctx, m, audio.currentTime, showMarks);
    const isSaved = () => state.mixes.some((s) => keyFor(s) === keyFor(m));
    function saveLabel() {
      const selected = isSaved();
      save.setAttribute('aria-pressed', selected);
      save.querySelector('span').textContent = selected ? 'Saved' : 'Save mix';
      save.setAttribute('aria-label', selected ? 'Remove saved mix' : 'Save mix');
      save.title = selected ? 'Remove this mix from Saved' : 'Keep this mix in this browser';
    }
    function sync() {
      main.dataset.mix = keyFor(m);
      history.replaceState({ path: state.path, guide: state.guide }, '', '#' + main.dataset.mix);
      saveLabel();
    }
    function place(write = true) {
      const { x, y, width } = bounds(m);
      m[3] = x;
      m[4] = y;
      obj.style.left = x + '%';
      obj.style.top = y + '%';
      obj.style.width = width + '%';
      obj.style.height = m[5] + '%';
      renderMarks();
      if (write) sync();
    }
    function clock() {
      const t = audio.currentTime;
      seek.value = t;
      get('.mix-elapsed').textContent = seconds(t);
      seek.style.setProperty('--played', (100 * t) / seek.max + '%');
      seek.setAttribute('aria-valuetext', seconds(t) + ' of ' + seconds(music[m[2]]));
    }
    function animate() {
      if (!showMarks || !audio.isConnected || audio.paused) return;
      renderMarks();
      frame = requestAnimationFrame(animate);
    }
    function playing() {
      cancelAnimationFrame(frame);
      play.innerHTML = icon(audio.paused ? 'play' : 'pause');
      play.setAttribute('aria-label', audio.paused ? 'Play music' : 'Pause music');
      if (!audio.paused) animate();
    }
    function start() {
      audio.play().catch((err) => {
        if (err.name !== 'AbortError') notify.textContent = 'Playback paused. Try pressing play again.';
      });
    }
    function refresh() {
      notify.textContent = '';
      const i = editions.findIndex((e) => match(m, e.slice(1)));
      if (i !== -1) last = i;
      const heading = title(m);
      get('.mix-options h1').textContent = heading;
      get('.mix-explore').dataset.open = m[0];
      get('.mix-explore span').textContent = 'Explore ' + nameOf(m[0]);
      get('.mix-presets .eyebrow').textContent =
        i < 0 ? 'Free mix' : 'Mix ' + numbered(i) + ' / ' + numbered(editions.length - 1);
      get('.mix-question').textContent =
        editions[i]?.[7] ||
        [
          'Move the sculpture to where the first drop should fall. What changes as the shower gathers pace?',
          'Place the sculpture on a strong line in the picture. Can you hear that line in the bass?',
          'Listen to the two voices. Which one would you give to the sculpture?',
        ][Object.keys(music).indexOf(m[2])];
      document.title = heading + ' · The Mixing Room · Serendipity';
      if (m[0] !== previous[0]) {
        artwork.dataset.art = m[0];
        artwork.src = 'art/' + m[0] + '.webp';
        artwork.alt = works[m[0]].alt;
        // Lead with one complete sentence from the gallery note, even on narrow screens.
        const body = works[m[0]].body;
        const cue = body.match(/^.*?[.?!](?= |$)/)?.[0] || body;
        get('#mix-note').textContent = cue;
        get('.mix-detail').textContent = body.slice(cue.length).trim();
        get('.mix-note button').dataset.zoom = m[0];
        artwork.style.objectPosition =
          '50% ' +
          ({
            virginia: 22,
            mary: 28,
            will: 24,
            ciur: 48,
            rain: 52,
            sara: 30,
            jane: 28,
            klint: 43,
            loge: 32,
          }[m[0]] ?? 50) +
          '%';
      }
      if (m[1] !== previous[1]) obj.innerHTML = figure(m[1]);
      obj.setAttribute('role', 'img');
      obj.setAttribute('aria-label', 'Cutout from ' + nameOf(m[1]) + ' by ' + works[m[1]].artist);
      scene.setAttribute(
        'aria-label',
        nameOf(m[1]) + ' over ' + nameOf(m[0]) + '. Drag or use the arrow keys to move the sculpture.',
      );
      if (m[2] !== previous[2]) {
        const resume = !audio.paused;
        audio.src = 'audio/' + m[2] + '.mp3';
        audio.nextElementSibling.href = audio.src;
        audio.nextElementSibling.hidden = true;
        get('.mix-length').textContent = seconds(music[m[2]]);
        seek.max = music[m[2]];
        clock();
        playing();
        if (resume) start();
      }
      main.querySelectorAll('.mix-layer').forEach((layer, j) => {
        const id = m[j],
          w = works[id];
        layer.querySelector('select').value = id;
        layer.querySelector('.layer-thumb').innerHTML = art(id);
        layer.querySelector('strong').textContent = w.title;
        layer.querySelector('small').textContent = w.artist + ' · ' + date(id);
      });
      get('.mix-sources>div').innerHTML =
        '<small class="mix-context">This collage layers cropped details from separate works. Choose a title to see or hear the original.</small>' +
        m.slice(0, 3).map(source).join('');
      size.value = m[5];
      place();
      previous = m.slice();
    }
    function preset(delta) {
      const i =
        last === -1
          ? delta > 0
            ? 0
            : editions.length - 1
          : (last + delta + editions.length) % editions.length;
      m = editions[i].slice(1, 7);
      refresh();
    }
    function loadShelf() {
      shelf.innerHTML = saved().length ? `<h4 class="eyebrow">Saved mixes</h4>${savedMarkup()}` : '';
    }
    get('.mix-prev').onclick = () => preset(-1);
    get('.mix-next').onclick = () => preset(1);
    get('.mix-shuffle').onclick = () => {
      m = pools
        .map((pool, i) => {
          const rest = pool.filter((id) => id !== m[i]);
          return rest[Math.floor(Math.random() * rest.length)];
        })
        .concat([35 + Math.round(Math.random() * 30), 51, 56]);
      refresh();
    };
    save.onclick = () => {
      const existing = isSaved();
      if (existing) state.mixes = state.mixes.filter((s) => keyFor(s) !== keyFor(m));
      else state.mixes.unshift(m.slice());
      persist();
      saveLabel();
      setBookmark();
      loadShelf();
      notify.textContent = existing
        ? 'Removed from Saved.'
        : storageOK
          ? 'Saved in this browser.'
          : 'Kept for this visit.';
    };
    main.querySelectorAll('[data-layer]').forEach(
      (el) =>
        (el.onchange = () => {
          const i = Number(el.dataset.layer);
          m[i] = el.value;
          if (i === 1) m[5] = el.value === 'place' ? 31 : 60;
          refresh();
        }),
    );
    size.oninput = () => {
      m[5] = Number(size.value);
      notify.textContent = '';
      place(false);
      saveLabel();
    };
    size.onchange = sync;
    scene.onpointerdown = (e) => {
      if (!e.isPrimary || e.button !== 0) return;
      const r = scene.getBoundingClientRect();
      grab = [e.clientX, e.clientY, m[3], m[4], r.width, r.height];
      scene.setPointerCapture(e.pointerId);
    };
    scene.onpointermove = (e) => {
      if (!grab || !e.isPrimary) return;
      m[3] = grab[2] + ((e.clientX - grab[0]) * 100) / grab[4];
      m[4] = grab[3] + ((e.clientY - grab[1]) * 100) / grab[5];
      notify.textContent = '';
      place(false);
      saveLabel();
    };
    scene.onlostpointercapture = () => {
      if (grab) {
        grab = null;
        sync();
      }
    };
    scene.onkeydown = (e) => {
      const dir = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (!dir) return;
      e.preventDefault();
      m[3] += dir[0] * (e.shiftKey ? 5 : 1);
      m[4] += dir[1] * (e.shiftKey ? 5 : 1);
      notify.textContent = '';
      place();
    };
    seek.oninput = () => {
      audio.currentTime = Number(seek.value);
      clock();
      renderMarks();
    };
    audio.ontimeupdate = clock;
    audio.onplay = audio.onpause = playing;
    audio.onseeked = renderMarks;
    play.onclick = () => (audio.paused ? start() : audio.pause());
    lines.onclick = () => {
      showMarks = !showMarks;
      lines.setAttribute('aria-pressed', showMarks);
      renderMarks();
      playing();
    };
    refresh();
    loadShelf();
    setBookmark();
    window.scrollTo(0, 0);
    if (push) get('h1').focus({ preventScroll: true });
  }
  function savedMarkup() {
    return `<div class="mix-saved">${saved()
      .map(
        (m, i) =>
          `<button data-recall="${i}"><span>${art(m[0])}${art(m[1])}${art(m[2])}</span><span><strong>${title(m)}</strong><small>${m.slice(0, 3).map(nameOf).join(' · ')}</small></span>${icon('next')}</button>`,
      )
      .join('')}</div>`;
  }
  return { validMix, seed, parse, keyFor, open, savedMarkup, pools, editions, bounds, silhouettes };
})();
