'use strict';

/* POOJA MEHNDI ARTISTRY — MAIN APPLICATION */

const app = document.getElementById('app');
const mn = document.getElementById('mn');
const nv = document.getElementById('nv');

const viewer = document.getElementById('vw');
const viewerStage = document.getElementById('vs');
const viewerCaption = document.getElementById('vc');
const viewerClose = document.getElementById('vx');
const viewerPrev = document.getElementById('vp');
const viewerNext = document.getElementById('vn');

const WA = '918721804332';
const IG = 'poojamehndi.artistry';

const CATS = [
  'All Work', 'Bridal', 'Arabic', 'Traditional',
  'Minimal', 'Hands', 'Feet & Legs', 'Custom'
];

const SV = [
  ['Bridal Mehndi', 'Detailed bridal designs for wedding celebrations, with personalised elements and coverage planned around your event.'],
  ['Engagement Mehndi', 'Beautiful mehndi for engagements, ring ceremonies and pre-wedding celebrations.'],
  ['Arabic Mehndi', 'Flowing Arabic patterns, floral trails and contemporary designs.'],
  ['Traditional Indian Mehndi', 'Intricate traditional patterns and culturally inspired designs for special occasions.'],
  ['Festival Mehndi', 'Mehndi for festivals, family celebrations and festive gatherings.'],
  ['Party & Guest Mehndi', 'Mehndi bookings for parties, family members and wedding guests. Group arrangements can be discussed.'],
  ['Custom Mehndi Designs', 'Personalised designs based on your reference photos, names, dates and creative ideas.']
];

const IMG = [
  'p01.jpg', 'p02.jpg', 'p03.jpg', 'p04.jpg', 'p05.jpg',
  'p06.jpg', 'p07.jpg', 'p08.jpg', 'p09.jpg', 'p10.jpg',
  'p11.jpg', 'p12.jpg', 'p13.jpg', 'p14.jpg', 'p15.jpg',
  'p16.jpg', 'p17.jpg'
];

const W = [
  {id:0,cats:['Bridal','Custom'],t:'Bridal arms',s:IMG[0],p:'50% 24%'},
  {id:1,cats:['Bridal','Custom','Hands'],t:'Bride & groom palm',s:IMG[1],p:'50% 42%'},
  {id:2,cats:['Bridal','Traditional','Hands'],t:'Palace & peacock',s:IMG[2],p:'50% 52%'},
  {id:3,cats:['Traditional','Custom'],t:'Lotus & cow',s:IMG[3],p:'50% 62%'},
  {id:4,cats:['Traditional','Custom','Hands'],t:'Jagannath rath',s:IMG[4],p:'50% 42%'},
  {id:5,cats:['Arabic','Minimal','Hands'],t:'Jhumka & birds',s:IMG[5],p:'50% 46%'},
  {id:6,cats:['Bridal','Feet & Legs','Traditional'],t:'Bridal feet & legs',s:IMG[6],p:'50% 50%'},
  {id:7,cats:['Bridal','Custom','Hands'],t:'Couple & initials',s:IMG[7],p:'50% 55%'},
  {id:8,cats:['Bridal','Traditional','Custom'],t:'Elephant & mandala',s:IMG[8],p:'50% 45%'},
  {id:9,cats:['Traditional','Hands'],t:'Peacock & lotus palms',s:IMG[9],p:'50% 45%'},
  {id:10,cats:['Traditional','Hands'],t:'Hexagon swan palms',s:IMG[10],p:'50% 55%'},
  {id:11,cats:['Custom','Hands'],t:'Mother & baby theme',s:IMG[11],p:'50% 60%'},
  {id:12,cats:['Custom','Hands'],t:'Newborn palms',s:IMG[12],p:'50% 40%'},
  {id:13,cats:['Custom','Hands'],t:'Baby celebration arms',s:IMG[13],p:'50% 50%'},
  {id:14,cats:['Arabic','Hands'],t:'Floral mandala palms',s:IMG[14],p:'50% 55%'},
  {id:15,cats:['Traditional','Hands'],t:'Peacock feather palm',s:IMG[15],p:'50% 58%'},
  {id:16,cats:['Custom','Feet & Legs'],t:'Kids theme feet',s:IMG[16],p:'50% 55%'}
];

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Verified intrinsic dimensions for the original portfolio JPEGs, indexed by portfolio ID.
const IMG_DIMENSIONS = [[760,1612],[760,1612],[760,1612],[760,1612],[760,1612],[760,1688],[720,720],[720,720],[720,720],[720,960],[720,960],[720,959],[720,959],[720,961],[720,960],[720,960],[720,960]];

const responsiveSet = (w, format) => {
  const width = IMG_DIMENSIONS[w.id][0];
  const widths = [...new Set([320, 480, 640, 760].filter(size => size < width).concat(width))].sort((a, b) => a - b);
  return widths.map(size => `assets/optimized/p${String(w.id + 1).padStart(2, '0')}-${size}.${format} ${size}w`).join(', ');
};

const IMAGE_ALT = [
  'Bridal mehndi design covering both arms with dense traditional patterns by Pooja Mehndi Artistry.',
  'Bride and groom portrait mehndi design on the palm by Pooja Mehndi Artistry.',
  'Bridal mehndi featuring palace architecture and peacock motifs by Pooja Mehndi Artistry.',
  'Traditional mehndi design featuring lotus flowers and a cow motif by Pooja Mehndi Artistry.',
  'Traditional Indian mehndi design featuring a Jagannath chariot motif by Pooja Mehndi Artistry.',
  'Arabic-style mehndi design with jhumka and bird motifs by Pooja Mehndi Artistry.',
  'Bridal mehndi design extending across the feet and legs by Pooja Mehndi Artistry.',
  'Personalised couple portrait and initials mehndi design by Pooja Mehndi Artistry.',
  'Bridal mehndi design with elephant and mandala motifs by Pooja Mehndi Artistry.',
  'Traditional palm mehndi design with peacock and lotus motifs by Pooja Mehndi Artistry.',
  'Traditional palm mehndi design with geometric hexagon and swan motifs by Pooja Mehndi Artistry.',
  'Custom mother and baby themed mehndi design by Pooja Mehndi Artistry.',
  'Newborn-themed custom palm mehndi design by Pooja Mehndi Artistry.',
  'Custom baby celebration mehndi design extending across the arms by Pooja Mehndi Artistry.',
  'Arabic floral mandala palm mehndi design by Pooja Mehndi Artistry.',
  'Traditional palm mehndi design featuring a peacock feather motif by Pooja Mehndi Artistry.',
  'Custom kids-themed mehndi design on the feet by Pooja Mehndi Artistry.'
];

const pic = (w, eager = false, highPriority = false, sizes = '(max-width: 600px) 45vw, 320px') => {
  const [width, height] = IMG_DIMENSIONS[w.id];
  const alt = IMAGE_ALT[w.id] || w.t;
  return `<picture>
    <source type="image/avif" srcset="${responsiveSet(w, 'avif')}" sizes="${sizes}">
    <source type="image/webp" srcset="${responsiveSet(w, 'webp')}" sizes="${sizes}">
    <img src="${w.s}" alt="${alt}" title="${alt}" width="${width}" height="${height}" loading="${eager ? 'eager' : 'lazy'}"${highPriority ? ' fetchpriority="high"' : ''} decoding="async">
  </picture>`;
};

const rotations = [-2, 1.5, -1, 2];

function tile(w, i) {
  return `<button class="pol" data-id="${w.id}" style="--r:${rotations[i % 4]}deg;--p:${w.p}" aria-label="Open ${w.t}">
    <span class="im">${pic(w)}</span><span class="cp">${w.t}</span>
  </button>`;
}

const orn = (() => { let s = ''; for (let k = 0; k < 8; k++) s += `<ellipse cx="50" cy="15" rx="1.7" ry="6.5" transform="rotate(${k * 45} 50 15)"/>`; return `<svg class="o" viewBox="0 0 100 30" aria-hidden="true"><g fill="none" stroke="#B4562E" stroke-width="1"><circle cx="50" cy="15" r="2"/>${s}<path d="M22 15c6-9 14-5 12 1s-8 4-12-1zM78 15c-6-9-14-5-12 1s8 4 12-1z"/><circle cx="8" cy="15" r="1.4"/><circle cx="92" cy="15" r="1.4"/></g></svg>`; })();
const vine = () => `<div class="orn"><svg class="vine" viewBox="0 0 400 36" preserveAspectRatio="none" aria-hidden="true"><path d="M0 22C40 2 70 42 110 18S180 2 220 22 300 38 340 12 390 16 400 20" fill="none" stroke="#B4562E" stroke-width="1.4" vector-effect="non-scaling-stroke"/></svg>${orn}</div>`;

const serviceCard = (s, i) => `
  <div class="card">
    <span class="num">0${i + 1}</span>
    <h3>${s[0]}</h3><p>${s[1]}</p>
    <span class="pr">Price on request</span>
  </div>`;

const P = {
  home: () => `
    <section class="hero fade">
      <div>
        <h1>Mehndi Artist in <em>Sivasagar, Assam.</em></h1>
        <p class="hi hl">हर हाथ की अपनी एक सुंदर कहानी</p>
        <p class="lead">Every hand deserves a beautiful story. Explore hand-drawn bridal, engagement, Arabic, traditional, festival, party and custom mehndi. Pooja is based in Sivasagar and primarily visits clients at home.</p>
        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:26px">
          <a class="btn" href="#book">Request appointment</a>
          <a class="btn o" href="#work">Browse designs</a>
        </div>
        <div class="facts">
          <span><b>Based in Sivasagar</b></span>
          <span><b>Home visits</b> across Assam</span>
        </div>
      </div>
      <div class="stack" aria-label="Featured work">
        ${[0,1,2].map((id,i) => {
          const w = W[id];
          const positions = [
            'left:4%;top:2%;--w:48%',
            'right:2%;top:12%;--w:38%',
            'left:40%;bottom:0;--w:34%'
          ];
          return `<button class="pol" data-id="${w.id}" style="--r:${rotations[i]}deg;--p:${w.p};${positions[i]}" aria-label="Open ${w.t}">
            <span class="im">${pic(w,true,w.id === 2)}</span><span class="cp">${w.t}</span>
          </button>`;
        }).join('')}
      </div>
    </section>

    ${vine()}

    <section class="sec">
      <div class="row">
        <div><div class="eb"><span class="hi">हमारा काम</span> · Featured designs</div><h2 style="margin-top:8px">A glimpse of the work</h2></div>
        <a class="btn o" href="#work">View all work</a>
      </div>
      <div class="grid g2">${[0,3,5,1].map(i => W[i]).map(tile).join('')}</div>
    </section>

    ${vine()}

    <section class="sec">
      <div class="eb"><span class="hi">सेवाएँ</span> · Services</div>
      <h2 style="margin:8px 0 18px">What you can book</h2>
      <div id="sv"></div>
    </section>

    <section class="sec">
      <div class="eb"><span class="hi">क्यों पूजा</span> · Why Pooja</div>
      <h2 style="margin:8px 0 24px">Calm, careful, personal</h2>
      <div id="wy"></div>
    </section>

    <section class="sec seo-links" aria-labelledby="service-areas-heading">
      <div class="eb">Service areas · Across Assam</div>
      <h2 id="service-areas-heading" style="margin:8px 0 12px">Home-visit mehndi across Assam</h2>
      <p class="lead">Based in Sivasagar, Pooja primarily visits clients at home and travels for bridal and event bookings across Assam — from Tinsukia and Dibrugarh through Jorhat to Guwahati — subject to availability and advance arrangements. Studio appointments are rare and by prior arrangement only.</p>
      <ul class="loc-chips" aria-label="Regular booking locations across Assam">
        <li><a href="/bridal-mehndi-sivasagar/">Sivasagar</a></li>
        <li><a href="/mehndi-artist-assam/#guwahati-sonapur-mehndi">Guwahati</a></li>
        <li><a href="/mehndi-artist-assam/#dibrugarh-bridal-mehndi">Dibrugarh</a></li>
        <li><a href="/mehndi-artist-assam/#jorhat-bridal-mehndi">Jorhat</a></li>
        <li><a href="/mehndi-artist-assam/#upper-assam-towns">Moran</a></li>
        <li><a href="/mehndi-artist-assam/#upper-assam-towns">Sonari</a></li>
        <li><a href="/mehndi-artist-assam/#upper-assam-towns">Nazira</a></li>
        <li><a href="/mehndi-artist-assam/#upper-assam-towns">Namti</a></li>
        <li><a href="/mehndi-artist-assam/#upper-assam-towns">Amguri</a></li>
        <li><a href="/mehndi-artist-assam/#jorhat-teok-mehndi">Teok</a></li>
        <li><a href="/mehndi-artist-assam/#guwahati-sonapur-mehndi">Sonapur</a></li>
        <li><a href="/mehndi-artist-assam/#upper-assam-towns">Demow</a></li>
        <li><a href="/mehndi-artist-assam/#upper-assam-towns">Tinsukia</a></li>
        <li><a href="/mehndi-artist-assam/#jorhat-teok-mehndi">Sarupathar</a></li>
      </ul>
      <p class="lead" style="margin-top:16px">Explore <a href="/bridal-mehndi-sivasagar/">Bridal Mehndi in Sivasagar</a> and <a href="/mehndi-artist-assam/">Mehndi bookings across Assam</a>.</p>
    </section>

    <section class="sec">
      <div class="card ig">
        <div>
          <div class="eb">Instagram</div>
          <h2 style="margin:8px 0 12px">@${IG}</h2>
          <p class="lead" style="margin:0 0 20px">See Pooja’s latest designs and recent work.</p>
          <a class="btn" href="https://www.instagram.com/${IG}/" target="_blank" rel="noopener noreferrer">View Instagram</a>
        </div>
        <div class="igs">
          ${[1,4,2].map((j,i) => `<button class="pol" data-id="${W[j].id}" style="--r:${rotations[i]}deg;--p:${W[j].p}" aria-label="Open ${W[j].t}"><span class="im" style="aspect-ratio:1">${pic(W[j])}</span></button>`).join('')}
        </div>
      </div>
    </section>

    <section class="sec">
      <div class="band">
        <div class="eb" style="color:#e6a27c"><span class="hi" style="color:#e6a27c">अपनी मेहंदी बुक करें</span></div>
        <h2 style="margin-top:8px">Tell Pooja what you have in mind</h2>
        <p>Answer a few quick questions and we’ll prepare your WhatsApp message. Pooja confirms personally. No advance payment.</p>
        <a class="btn" href="#book">Start your enquiry</a>
      </div>
    </section>`,

  work: () => `
    <section class="sec fade">
      <div class="eb"><span class="hi">हमारा काम</span> · All previous work</div>
      <h1 class="pt" style="margin:8px 0 12px">The complete archive</h1>
      <p class="lead">Browse by style and occasion. Tap any design to view it full screen.</p>
      <div class="chips" id="galleryFilters" role="group" aria-label="Filter by category">
        ${CATS.map((c,i) => `<button class="chip" aria-pressed="${i === 0}" data-c="${c}">${c}</button>`).join('')}
      </div>
      <div class="grid g2" id="gal"></div>
      <p id="none" class="lead" hidden>Photos for this style will be added soon.</p>
    </section>`,

  services: () => `
    <section class="sec fade">
      <div class="eb"><span class="hi">सेवाएँ</span> · Services &amp; pricing</div>
      <h1 class="pt" style="margin:8px 0 12px">Clear services. Flexible quotations.</h1>
      <p class="lead">Rates are shared personally once you tell Pooja what you have in mind.</p>
      <div class="grid g3" style="margin-top:28px">${SV.map(serviceCard).join('')}</div>
      <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr));margin-top:20px">
        <div class="card"><h3>What changes the quote</h3><p>Coverage, intricacy, number of sides, design reference, time required, and travel or location.</p></div>
        <div class="card"><h3>Bridal &amp; custom</h3><p>Share your event date, venue, coverage and reference ideas in the enquiry for a personal quote.</p></div>
      </div>
      <div class="notice" style="margin-top:20px"><b>Pricing on request.</b> Share your event date, location, coverage and design preferences for a personal quotation.</div>
      <p style="margin-top:24px"><a class="btn" href="#book">Start your enquiry</a></p>
    </section>`,

  book: () => `
    <section class="sec fade">
      <div class="two">
        <div>
          <div class="eb"><span class="hi">बुक करें</span> · Book appointment</div>
          <h1 class="pt" style="margin:8px 0 12px">Request first. Confirm personally on WhatsApp.</h1>
          <p class="lead">Answer one question at a time. At the end you can send the prepared message to Pooja on WhatsApp.</p>
          <div class="notice" style="margin-top:16px"><b>This is an enquiry, not a booking.</b> Sending it does not confirm an appointment. Pooja will reply personally to confirm. No advance payment is needed.</div>
        </div>
        <div><div class="chat"><div id="log" aria-live="polite"></div><div id="ctl"></div></div></div>
      </div>
    </section>`,

  about: () => `
    <section class="sec fade">
      <div class="two">
        <div>
          <div class="eb"><span class="hi">परिचय</span> · About &amp; contact</div>
          <h1 class="pt" style="margin:8px 0 16px">Meet Pooja</h1>
          <p class="lead">Pooja is a mehndi artist based in Sivasagar, Assam, offering bridal, engagement, Arabic, traditional Indian, festival, party and custom mehndi bookings.</p>
          <p class="lead">Most appointments are at the client’s home. Pooja personally travels for bookings across Assam — including Guwahati, Dibrugarh, Jorhat, Moran, Sonari, Nazira, Namti, Amguri, Teok, Sonapur, Demow, Tinsukia and Sarupathar — subject to availability and advance arrangements. Studio appointments are rare and available only by prior arrangement.</p>
          <div class="ac">
            <a class="btn" href="https://wa.me/${WA}" target="_blank" rel="noopener noreferrer">WhatsApp Pooja</a>
            <a class="btn o" href="https://www.instagram.com/${IG}/" target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
        </div>
        <div class="card">
          <h3>Booking information</h3>
          <p>Based in Sivasagar, Assam.</p>
          <p>Home visits are the usual arrangement.</p>
          <p>Bookings across Assam are subject to availability and advance arrangements.</p>
          <p>Studio appointments are rare and available only by prior arrangement.</p>
        </div>
      </div>
    </section>`
};

/* PHOTO VIEWER */

let currentPhoto = 0;
let lastPhotoTrigger = null;
let viewerList = W;
let galleryList = W;

function openPhoto(id, trigger) {
  const cat = trigger && trigger.dataset ? trigger.dataset.c : '';
  viewerList = trigger && trigger.closest && trigger.closest('#gal') ? galleryList : cat ? W.filter(w => w.cats.includes(cat)) : W;
  const index = viewerList.findIndex(w => w.id === Number(id));
  if (index < 0 || !viewer || !viewerStage) return;
  currentPhoto = index;
  lastPhotoTrigger = trigger || document.activeElement;
  showPhoto();
  viewer.classList.add('on');
  viewer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('lock');
  viewerClose?.focus();
}

const preloadedIds = new Set();

function preloadPhoto(w) {
  if (!w || preloadedIds.has(w.id)) return;
  preloadedIds.add(w.id);
  const link = document.createElement('link');
  link.rel = 'preload';
  link.as = 'image';
  link.type = 'image/avif';
  link.setAttribute('imagesrcset', responsiveSet(w, 'avif'));
  link.setAttribute('imagesizes', '(max-width: 600px) 86vw, 520px');
  document.head.appendChild(link);
}

function showPhoto() {
  const w = viewerList[currentPhoto];
  if (!w || !viewerStage) return;
  viewerStage.innerHTML = pic(w, true, true, '(max-width: 600px) 86vw, 520px');
  viewerCaption.textContent = `${w.t} · ${currentPhoto + 1} of ${viewerList.length}`;
  const single = viewerList.length < 2;
  if (viewerPrev) viewerPrev.disabled = single;
  if (viewerNext) viewerNext.disabled = single;
  [-1, 1].forEach(d => preloadPhoto(viewerList[(currentPhoto + d + viewerList.length) % viewerList.length]));
}

function closeV() {
  if (!viewer) return;

  viewer.classList.remove('on');
  viewer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('lock');

  if (viewerStage) viewerStage.innerHTML = '';

  if (lastPhotoTrigger && document.contains(lastPhotoTrigger)) {
    lastPhotoTrigger.focus();
  }
}

function changePhoto(direction) {
  currentPhoto = (currentPhoto + direction + viewerList.length) % viewerList.length;
  showPhoto();
}

viewerClose?.addEventListener('click', closeV);
viewerPrev?.addEventListener('click', () => changePhoto(-1));
viewerNext?.addEventListener('click', () => changePhoto(1));

viewer?.addEventListener('click', e => {
  if (e.target === viewer) closeV();
});

document.addEventListener('keydown', e => {
  if (!viewer?.classList.contains('on')) return;

  if (e.key === 'Escape') closeV();
  if (e.key === 'ArrowLeft') changePhoto(-1);
  if (e.key === 'ArrowRight') changePhoto(1);
});

/* GALLERY AND FILTERS */

function drawGallery(category) {
  const gal = document.getElementById('gal');
  const none = document.getElementById('none');
  if (!gal) return;
  galleryList = category === 'All Work' ? W : W.filter(w => w.cats.includes(category));
  gal.innerHTML = galleryList.map(tile).join('');
  if (none) none.hidden = galleryList.length !== 0;
  document.querySelectorAll('#galleryFilters .chip').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.c === category)));
}

function initWork() {
  const filters = document.getElementById('galleryFilters');
  if (!filters) return;

  /* Read and consume the category selected on the previous page. */
  let savedCategory = 'All Work';

  try {
    const stored = sessionStorage.getItem('pooja-gallery-category');
    if (stored && CATS.includes(stored)) savedCategory = stored;
    sessionStorage.removeItem('pooja-gallery-category');
  } catch (error) {
    console.warn('Gallery preference could not be restored.', error);
  }

  filters.addEventListener('click', e => {
    const button = e.target.closest('[data-c]');
    if (!button) return;
    drawGallery(button.dataset.c);
  });

  drawGallery(savedCategory);
}

/* HOMEPAGE SERVICE SELECTOR */

const serviceCategories = ['Bridal', 'Bridal', 'Arabic', 'Traditional', 'Traditional', 'Hands', 'Custom'];

function initSv() {
  const el = document.getElementById('sv');
  if (!el) return;

  let current = 0;

  function draw() {
    const service = SV[current];
    const category = serviceCategories[current];
    const photos = W.filter(w => w.cats.includes(category));

    el.innerHTML = `
      <div class="chips" role="group" aria-label="Filter services">
        ${SV.map((s,i) => `<button class="chip" type="button" aria-pressed="${i === current}" data-i="${i}">${s[0]}</button>`).join('')}
      </div>
      <div class="svb fade">
        <div class="svph">
          ${photos.slice(0,3).map(w => `
            <button class="pol" data-id="${w.id}" data-c="${category}" style="--p:${w.p}" aria-label="Open ${w.t}">
              <span class="im">${pic(w)}</span>
            </button>`).join('')}
        </div>
        <div class="sx">
          <span class="num">0${current + 1} / 07</span>
          <h3>${service[0]}</h3>
          <p>${service[1]}</p>
          <span class="pr">Price on request</span>
          <div class="ac">
            <a class="btn" href="#book" data-sv="${service[0]}">Enquire</a>
            <a class="btn o" href="#work" data-cat="${category}">See ${photos.length} design${photos.length === 1 ? '' : 's'}</a>
          </div>
        </div>
      </div>`;

    el.querySelectorAll('[data-i]').forEach(button => {
      button.addEventListener('click', () => {
        current = Number(button.dataset.i);
        draw();
        el.querySelector(`[data-i="${current}"]`)?.focus();
      });
    });
  }

  draw();
}

/* WHY POOJA */

const WY = [
  ['A personal artist','Personal service','Pooja personally handles your enquiry and mehndi appointment.','<path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>'],
  ['Home visits','At your home','Home visits are the usual arrangement. Studio appointments are rare and available only by prior arrangement.','<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'],
  ['Personal confirmation','Confirmed personally','Pooja personally reviews and confirms every request on WhatsApp.','<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>'],
  ['No advance initially','No advance','Nothing is paid to send an enquiry.','<circle cx="12" cy="12" r="9"/><path d="M8.5 7.5h7M8.5 11h7M8.5 7.5h1.8a3.2 3.2 0 0 1 0 6.4H8.5l5.2 4"/>']
];

let whyTimer = null;

function initWy() {
  const el = document.getElementById('wy');
  if (!el) return;

  let current = 0;
  let manuallySelected = false;

  el.innerHTML = `
    <div class="wyt" role="tablist" aria-label="Why Pooja">
      ${WY.map((w,i) => `
        <button class="wyb" role="tab" aria-selected="${i === 0}" data-i="${i}">
          <svg viewBox="0 0 24 24" aria-hidden="true">${w[3]}</svg><span>${w[1]}</span>
        </button>`).join('')}
    </div>
    <div class="wyp" role="tabpanel" aria-live="polite"></div>`;

  const buttons = [...el.querySelectorAll('.wyb')];
  const panel = el.querySelector('.wyp');

  function select(index) {
    current = index;

    buttons.forEach((button,i) => {
      button.setAttribute('aria-selected', String(i === index));
      button.tabIndex = i === index ? 0 : -1;
    });

    const item = WY[index];
    panel.innerHTML = `
      <span class="num">0${index + 1} / 04</span>
      <div><h3>${item[0]}</h3><p>${item[2]}</p></div>
      ${reducedMotion ? '' : '<i></i>'}`;
  }

  buttons.forEach((button,index) => {
    button.addEventListener('click', () => {
      manuallySelected = true;
      clearInterval(whyTimer);
      select(index);
    });
  });

  el.addEventListener('keydown', e => {
    if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;

    e.preventDefault();
    manuallySelected = true;
    clearInterval(whyTimer);

    const next = (current + (e.key === 'ArrowRight' ? 1 : 3)) % 4;
    select(next);
    buttons[next].focus();
  });

  select(0);

  if (!reducedMotion) {
    clearInterval(whyTimer);
    whyTimer = setInterval(() => {
      if (!document.hidden && !manuallySelected) {
        select((current + 1) % WY.length);
      }
    }, 4500);
  }
}

/* HERO ROTATION — SEPARATE FROM WHY POOJA TIMER */

let heroTimer = null;
let heroSwapTimer = null;
let heroFallbackTimer = null;
let heroPaused = false;
let heroQueue = [];
let lastHeroSlot = -1;

function stopHero() {
  clearInterval(heroTimer);
  heroTimer = null;
  clearTimeout(heroSwapTimer);
  heroSwapTimer = null;
  clearTimeout(heroFallbackTimer);
  heroFallbackTimer = null;
  clearInterval(whyTimer);
  whyTimer = null;
}

function shuffled(items) {
  const result = items.slice();

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

function nextHeroId(visibleIds) {
  if (!heroQueue.length) heroQueue = shuffled(W.map(w => w.id));

  let index = heroQueue.findIndex(id => !visibleIds.includes(id));
  if (index < 0) index = 0;

  return heroQueue.splice(index,1)[0];
}

function swapHero(element) {
  const visibleIds = [...document.querySelectorAll('.stack .pol')].map(item => Number(item.dataset.id));
  const w = W.find(item => item.id === nextHeroId(visibleIds));
  if (!w) return;
  clearTimeout(heroSwapTimer);
  clearTimeout(heroFallbackTimer);
  element.classList.add('sw');
  heroSwapTimer = setTimeout(() => {
    heroSwapTimer = null;
    if (!document.contains(element)) return;
    let done = false;
    const finish = () => { if (!done) { done = true; element.classList.remove('sw'); } };
    const imageFrame = element.querySelector('.im');
    if (imageFrame) {
      imageFrame.innerHTML = pic(w, true, false);
      const img = imageFrame.querySelector('img');
      if (img) {
        img.onload = finish;
        img.onerror = finish;
        if (img.complete) finish();
      } else {
        finish();
      }
    }
    const caption = element.querySelector('.cp');
    if (caption) caption.textContent = w.t;
    element.dataset.id = w.id;
    element.style.setProperty('--p', w.p);
    element.setAttribute('aria-label', 'Open ' + w.t);
    heroFallbackTimer = setTimeout(finish, 1200);
  }, reducedMotion ? 0 : 460);
}

function startHero() {
  clearInterval(heroTimer);
  heroTimer = null;
  lastHeroSlot = -1;

  const stack = app.querySelector('.stack');
  if (!stack || reducedMotion) return;

  const slots = [...stack.querySelectorAll('.pol')];
  if (!slots.length) return;

  stack.onpointerenter = e => { if (e.pointerType === 'mouse') heroPaused = true; };
  stack.onpointerleave = () => { heroPaused = false; };

  heroTimer = setInterval(() => {
    if (document.hidden || heroPaused) return;

    let slotIndex = Math.floor(Math.random() * slots.length);
    if (slots.length > 1 && slotIndex === lastHeroSlot) {
      slotIndex = (slotIndex + 1 + Math.floor(Math.random() * (slots.length - 1))) % slots.length;
    }
    lastHeroSlot = slotIndex;
    swapHero(slots[slotIndex]);
  }, 3200);
}

/* BOOKING ENQUIRY */

let answers = {};
let bookingStep = 0;

const QUESTIONS = [
  {
    q:'What would you like to book?',
    k:'service',
    type:'select',
    options:SV.map(s => s[0])
  },
  {q:'When is your event?',k:'date',type:'date'},
  {q:'Where will the appointment take place?',k:'location',type:'text',placeholder:'Area, town or venue'},
  {
    q:'What coverage do you need?',
    k:'coverage',
    type:'select',
    options:['Both hands','One hand','Hands and feet','Bridal full coverage','Not sure yet']
  },
  {
    q:'Do you have a design reference?',
    k:'reference',
    type:'select',
    options:['Yes, I can share it on WhatsApp','No, I need suggestions']
  },
  {q:'What is your name?',k:'name',type:'text',placeholder:'Your name'},
  {
    q:'What is your WhatsApp number?',
    k:'phone',
    type:'text',
    placeholder:'10-digit mobile number',
    validate:value => /^[6-9]\d{9}$/.test(cleanPhone(value)) || 'Enter a valid 10-digit Indian mobile number.'
  }
];

const localISO = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const prettyDate = s => /^\d{4}-\d{2}-\d{2}$/.test(s || '') ? new Date(s + 'T00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) : (s || 'Not specified');
const cleanPhone = v => String(v).replace(/[\s\-()]/g, '').replace(/^(\+?91|0)(?=\d{10}$)/, '');

function enquiryMessage() {
  return `Hello Pooja, I would like to enquire about a mehndi appointment.

Service: ${answers.service || 'Not specified'}
Event date: ${prettyDate(answers.date)}
Location: ${answers.location || 'Not specified'}
Coverage: ${answers.coverage || 'Not specified'}
Design reference: ${answers.reference || 'Not specified'}
Name: ${answers.name || 'Not specified'}
WhatsApp: ${answers.phone ? '+91 ' + answers.phone : 'Not specified'}

Please let me know your availability and quotation. I understand this is an enquiry and the appointment is confirmed only after your personal reply.`;
}

function renderBooking(focus = false) {
  const log = document.getElementById('log');
  const controls = document.getElementById('ctl');
  if (!log || !controls) return;
  log.innerHTML = '';
  controls.innerHTML = '';

  const bubble = (text, cls = '') => { const d = document.createElement('div'); d.className = ('b ' + cls).trim(); d.textContent = text; log.appendChild(d); return d; };
  const makeBtn = (cls, text, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = text; b.onclick = fn; controls.appendChild(b); return b; };
  const addBack = () => { if (bookingStep > 0) makeBtn('txt', '← Back', () => { bookingStep--; delete answers[QUESTIONS[bookingStep].k]; renderBooking(true); }); };

  QUESTIONS.slice(0, bookingStep).forEach(q => { bubble(q.q); bubble(q.type === 'date' ? prettyDate(answers[q.k]) : (answers[q.k] || 'Not specified'), 'me'); });

  if (bookingStep >= QUESTIONS.length) {
    bubble('Thank you! Here is your enquiry for Pooja. Please review it, then send it on WhatsApp.');
    bubble(enquiryMessage(), 'pre');
    const note = document.createElement('div');
    note.className = 'b';
    note.innerHTML = '<b>Not confirmed yet.</b> Your appointment is confirmed only after Pooja replies personally.';
    log.appendChild(note);

    const send = document.createElement('a');
    send.className = 'btn';
    send.textContent = 'Send enquiry on WhatsApp';
    send.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(enquiryMessage());
    send.target = '_blank';
    send.rel = 'noopener noreferrer';
    controls.appendChild(send);

    const copy = makeBtn('btn o', 'Copy message', () => {
      if (navigator.clipboard) navigator.clipboard.writeText(enquiryMessage()).then(() => { copy.textContent = 'Copied'; }).catch(() => { copy.textContent = 'Copy not available'; });
    });
    makeBtn('txt', 'Start again', () => { answers = {}; bookingStep = 0; renderBooking(); });
    addBack();
    log.scrollTop = log.scrollHeight;
    return;
  }

  const question = QUESTIONS[bookingStep];
  bubble(question.q);
  const answer = value => { answers[question.k] = value; bookingStep++; renderBooking(true); };

  if (question.type === 'select') {
    question.options.forEach(option => makeBtn('opt', option, () => answer(option)));
  } else {
    const input = document.createElement('input');
    input.type = question.type === 'date' ? 'date' : (question.k === 'phone' ? 'tel' : 'text');
    input.placeholder = question.placeholder || '';
    input.setAttribute('aria-label', question.q);
    input.required = true;
    input.autocomplete = question.k === 'phone' ? 'tel' : (question.k === 'name' ? 'name' : 'off');
    input.maxLength = question.k === 'name' ? 80 : (question.k === 'location' ? 120 : 16);
    if (question.k === 'phone') {
      input.inputMode = 'tel';
      input.maxLength = 16;
      input.autocapitalize = 'off';
    }
    if (question.type === 'date') input.min = localISO();

    const error = document.createElement('div');
    error.id = 'er';
    error.setAttribute('role', 'alert');
    input.setAttribute('aria-describedby', error.id);

    const submit = () => {
      const value = input.value.trim();
      const fail = msg => { error.textContent = msg; input.focus(); };
      if (!value) return fail('Please enter an answer.');
      if (question.type === 'date' && value < input.min) return fail('Please choose a date from today onwards.');
      if (question.validate) { const result = question.validate(value); if (result !== true) return fail(result); }
      answer(question.k === 'phone' ? cleanPhone(value) : value);
    };
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });

    const next = document.createElement('button');
    next.className = 'btn';
    next.type = 'button';
    next.textContent = 'Continue';
    next.onclick = submit;
    controls.append(input, next, error);
    if (focus) input.focus();
  }
  addBack();
  log.scrollTop = log.scrollHeight;
}

/* DECORATIVE WATERMARK */

function mandala(cls) {
  let shapes = '';

  [18,36,56,78].forEach((radius,j) => {
    const count = [8,12,16,20][j];

    for (let i = 0; i < count; i++) {
      shapes += `<ellipse cx="120" cy="${120-radius}" rx="${3+j}" ry="${7+j*1.5}" transform="rotate(${i*360/count} 120 120)"/>`;
    }

    shapes += `<circle cx="120" cy="120" r="${radius+11}"/>`;
  });

  return `<svg class="wm ${cls}" viewBox="0 0 240 240" aria-hidden="true" fill="none" stroke="currentColor" stroke-width=".8">${shapes}<circle cx="120" cy="120" r="5"/><circle cx="120" cy="120" r="110"/></svg>`;
}

function addWatermark(page) {
  const add = (element,cls) => {
    if (!element) return;
    element.classList.add('wmh');
    element.insertAdjacentHTML('afterbegin',mandala(cls));
  };

  const sections = [...app.querySelectorAll('.sec')];

  if (page === 'home') {
    add(app.querySelector('.hero'),'w1');
    add(sections[1],'w2');
    add(app.querySelector('.band'),'w3');
  } else {
    add(sections[0],'w1');
  }
}

/* PAGE NAVIGATION */

function setMenu(open) {
  if (!nv || !mn) return;
  nv.classList.toggle('open', open);
  mn.setAttribute('aria-expanded', String(open));
  mn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  mn.textContent = open ? '✕' : '☰';
}

function shutMenu() { setMenu(false); }

let firstRoute = true;

function route() {
  closeV();
  stopHero();

  const page = (location.hash || '#home').slice(1);
  const currentPage = P[page] ? page : 'home';

  app.innerHTML = P[currentPage]();

  document.querySelectorAll('a.l').forEach(link => {
    if (link.getAttribute('href') === '#' + currentPage) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  app.querySelectorAll('.vine path').forEach(path => {
    path.style.setProperty('--L', Math.ceil(path.getTotalLength()) + 2);
    if (reducedMotion) path.parentNode.classList.add('in');
    else drawObserver.observe(path.parentNode);
  });

  if (currentPage === 'work') initWork();
  addWatermark(currentPage);

  if (currentPage === 'home') { initSv(); initWy(); startHero(); }

  if (currentPage === 'book') {
    answers = {};
    bookingStep = 0;
    if (window._svc) { answers.service = window._svc; bookingStep = 1; window._svc = ''; }
    renderBooking();
  }

  setupReveal();
  shutMenu();

  if (!firstRoute) {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    app.focus({ preventScroll: true });
  }
  firstRoute = false;

  document.title = currentPage === 'home'
    ? 'Pooja Mehndi Artistry | Mehndi Artist in Sivasagar, Assam'
    : currentPage[0].toUpperCase() + currentPage.slice(1) + ' | Pooja Mehndi Artistry';

  updateBorder();
}

/* SCROLL EFFECTS: reveal, vine drawing, border vines, progress bar */

const drawObserver = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); drawObserver.unobserve(e.target); }
}), { threshold: .6 });

const revealObserver = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('rv-in'); revealObserver.unobserve(e.target); }
}), { threshold: .12, rootMargin: '0px 0px -6% 0px' });

function setupReveal() {
  if (reducedMotion) return;
  app.querySelectorAll('.sec > .eb, .sec > h1, .sec > h2, .card, .band, .svb, .chat, .row').forEach(el => {
    el.classList.add('rv');
    revealObserver.observe(el);
  });
}

let borderEls = [];

function buildBorder() {
  const bd = document.getElementById('bd');
  if (!bd) return;
  const H = innerHeight;
  const left = Math.max(20, (innerWidth - 1100) / 2 + 20);
  const w = Math.min(56, Math.max(12, left - 8));
  const cx = w / 2, amp = w * .16, l = w * .3, f = n => n.toFixed(1);
  let d = 'M' + cx + ' -4';
  for (let y = 0; y <= H + 4; y += 6) d += 'L' + f(cx + amp * Math.sin(y / 42)) + ' ' + y;
  const items = [{ d, y: 0, m: 1 }];
  for (let y = 30, k = 0; y < H - 10; y += 46, k++) {
    const s = k % 2 ? 1 : -1, x = cx + amp * Math.sin(y / 42);
    items.push({ d: `M${f(x)} ${y}q${f(s * l * .6)} -${f(l * .55)} ${f(s * l)} -${f(l * .2)}q${f(-s * l * .5)} ${f(l * .7)} ${f(-s * l)} ${f(l * .2)}z`, y, m: 0 });
  }
  const one = `<svg width="${w}" height="${H}" viewBox="0 0 ${w} ${H}" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${items.map(i => `<path d="${i.d}" data-y="${i.y}" data-m="${i.m}"/>`).join('')}</svg>`;
  bd.innerHTML = `<div class="bl">${one}</div><div class="br">${one}</div>`;
  borderEls = [...bd.querySelectorAll('path')];
  borderEls.forEach(e => { let L = 100; try { L = Math.ceil(e.getTotalLength()) + 1; } catch (x) {} e.dataset.l = L; e.style.strokeDasharray = L; });
}

function updateBorder() {
  const max = document.documentElement.scrollHeight - innerHeight;
  const p = reducedMotion ? 1 : (max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0);
  const cut = Math.max(p, .05) * (innerHeight + 20);
  borderEls.forEach(e => {
    const L = +e.dataset.l, y = +e.dataset.y;
    const q = e.dataset.m === '1' ? Math.min(1, cut / innerHeight) : Math.min(1, Math.max(0, (cut - y) / 40));
    e.style.strokeDashoffset = (L * (1 - q)).toFixed(1);
  });
}

const header = document.querySelector('header');
const progress = document.createElement('div');
progress.id = 'sp';
progress.setAttribute('aria-hidden', 'true');
document.body.appendChild(progress);

let scrollTick = 0;
function onScroll() {
  if (scrollTick) return;
  scrollTick = requestAnimationFrame(() => {
    scrollTick = 0;
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, scrollY / max) : 0) + ')';
    if (header) { if (scrollY > 80) header.classList.add('sm'); else if (scrollY < 20) header.classList.remove('sm'); }
    updateBorder();
  });
}

/* MENU, VIEWER EXTRAS AND GLOBAL CLICK HANDLING */

mn?.addEventListener('click', () => setMenu(!nv.classList.contains('open')));

let touchStartX = 0;
viewer?.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
viewer?.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 50) changePhoto(dx < 0 ? 1 : -1);
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') shutMenu();
  if (e.key !== 'Tab' || !viewer?.classList.contains('on')) return;
  const items = [viewerClose, viewerPrev, viewerNext].filter(b => b && !b.disabled);
  const i = items.indexOf(document.activeElement);
  const next = e.shiftKey ? (i <= 0 ? items.length - 1 : i - 1) : (i === items.length - 1 ? 0 : i + 1);
  e.preventDefault();
  items[next].focus();
});

document.addEventListener('click', e => {
  const photoButton = e.target.closest('[data-id]');
  if (photoButton) { openPhoto(photoButton.dataset.id, photoButton); return; }

  const serviceLink = e.target.closest('a[data-sv]');
  if (serviceLink) window._svc = serviceLink.dataset.sv;

  const categoryLink = e.target.closest('a[data-cat]');
  if (categoryLink) {
    try { sessionStorage.setItem('pooja-gallery-category', categoryLink.dataset.cat); }
    catch (error) { console.warn('Could not save gallery category.', error); }
  }

  const link = e.target.closest('a[href^="#"]');
  if (link) {
    shutMenu();
    if (link.hash === (location.hash || '#home')) window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  } else if (!e.target.closest('header')) shutMenu();
});

/* FOOTER */

const yearEl = document.getElementById('yr');
if (yearEl) yearEl.textContent = new Date().getFullYear();
document.getElementById('toTop')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' }));
const siteFooter = document.querySelector('footer');
if (siteFooter) { siteFooter.classList.add('wmh'); siteFooter.insertAdjacentHTML('afterbegin', mandala('w4')); }

/* INITIALISE */

let resizeTimer = null;
window.addEventListener('hashchange', route);
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => { buildBorder(); onScroll(); }, 150);
});

buildBorder();
route();
onScroll();
