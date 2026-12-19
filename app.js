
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
const IG = 'poojamehandi.sivasagar';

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

const pic = (w, priority = false) =>
  `<img src="${w.s}" alt="${w.t}" loading="${priority ? 'eager' : 'lazy'}"${priority ? ' fetchpriority="high"' : ''} decoding="async">`;

const rotations = [-2, 1.5, -1, 2];

function tile(w, i) {
  return `<button class="pol" data-id="${w.id}" style="--r:${rotations[i % 4]}deg;--p:${w.p}" aria-label="Open ${w.t}">
    <span class="im">${pic(w)}</span><span class="cp">${w.t}</span>
  </button>`;
}

const vine = () => `<div class="orn"><svg class="vine" viewBox="0 0 400 36" preserveAspectRatio="none" aria-hidden="true"><path d="M0 22C40 2 70 42 110 18S180 2 220 22 300 38 340 12 390 16 400 20" fill="none" stroke="#B4562E" stroke-width="1.4" vector-effect="non-scaling-stroke"/></svg></div>`;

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
        <h1>Every hand deserves a <em>beautiful story.</em></h1>
        <p class="hi hl">हर हाथ की अपनी एक सुंदर कहानी</p>
        <p class="lead">Hand-drawn bridal, engagement, Arabic, traditional, festival, party and custom mehndi. Pooja is based in Sivasagar and primarily visits clients at home.</p>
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
            <span class="im">${pic(w,true)}</span><span class="cp">${w.t}</span>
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

    <section class="sec">
      <div class="eb"><span class="hi">हमारी सेवाएँ</span> · Explore Mehndi Services</div>
      <h2 style="margin:8px 0 12px">Looking for a Mehndi Artist in Assam?</h2>
      <p class="lead">Explore Pooja's bridal mehndi services in Sivasagar and personalised mehndi bookings across Assam.</p>
      <div class="grid g2" style="margin-top:22px">
        <div class="card">
          <h3>Bridal Mehndi in Sivasagar</h3>
          <p>Detailed bridal designs and personalised wedding mehndi bookings in Sivasagar.</p>
          <a class="btn o" href="/bridal-mehndi-sivasagar/">Explore Bridal Mehndi</a>
        </div>
        <div class="card">
          <h3>Mehndi Artist in Assam</h3>
          <p>Bridal, engagement, Arabic, traditional, festival, party and custom mehndi bookings across Assam.</p>
          <a class="btn o" href="/mehndi-artist-assam/">Explore Assam Bookings</a>
        </div>
      </div>
    </section>

    <section class="sec">
      <div class="card ig">
        <div>
          <div class="eb">Instagram</div>
          <h2 style="margin:8px 0 12px">@${IG}</h2>
          <p class="lead" style="margin:0 0 20px">See Pooja’s latest designs and recent work.</p>
          <a class="btn" href="https://instagram.com/${IG}" target="_blank" rel="noopener">View Instagram</a>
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
      <h2 style="margin:8px 0 12px">The complete archive</h2>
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
      <h2 style="margin:8px 0 12px">Clear services. Flexible quotations.</h2>
      <p class="lead">Rates are shared personally once you tell Pooja what you have in mind.</p>
      <div class="grid g3" style="margin-top:28px">${SV.map(serviceCard).join('')}</div>
      <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr));margin-top:20px">
        <div class="card"><h3>What changes the quote</h3><p>Coverage, intricacy, number of sides, design reference, time required, and travel or location.</p></div>
        <div class="card"><h3>Bridal &amp; custom</h3><p>Share your event date, venue, coverage and reference ideas in the enquiry for a personal quote.</p></div>
      </div>
      <div class="notice" style="margin-top:20px"><b>Pricing status.</b> Approved rates have not been supplied yet, so no amounts are shown.</div>
      <p style="margin-top:24px"><a class="btn" href="#book">Start your enquiry</a></p>
    </section>`,

  book: () => `
    <section class="sec fade">
      <div class="two">
        <div>
          <div class="eb"><span class="hi">बुक करें</span> · Book appointment</div>
          <h2 style="margin:8px 0 12px">Request first. Confirm personally on WhatsApp.</h2>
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
          <h2 style="margin:8px 0 16px">Meet Pooja</h2>
          <p class="lead">Pooja is a mehndi artist based in Sivasagar, Assam, offering bridal, engagement, Arabic, traditional Indian, festival, party and custom mehndi bookings.</p>
          <p class="lead">Most appointments are at the client’s home. Pooja personally travels for bookings across Assam, from Tinsukia to Guwahati, subject to availability and advance arrangements. Studio visits are limited and should be discussed before booking.</p>
          <div class="ac">
            <a class="btn" href="https://wa.me/${WA}" target="_blank" rel="noopener">WhatsApp Pooja</a>
            <a class="btn o" href="https://instagram.com/${IG}" target="_blank" rel="noopener">Instagram</a>
          </div>
        </div>
        <div class="card">
          <h3>Booking information</h3>
          <p>Based in Sivasagar, Assam.</p>
          <p>Home visits are the usual arrangement.</p>
          <p>Bookings across Assam are subject to availability and advance arrangements.</p>
          <p>Studio visits are limited and need prior discussion.</p>
        </div>
      </div>
    </section>`
};

/* PHOTO VIEWER */

let currentPhoto = 0;
let lastPhotoTrigger = null;

function openPhoto(id, trigger) {
  const index = W.findIndex(w => w.id === Number(id));
  if (index < 0 || !viewer || !viewerStage) return;

  currentPhoto = index;
  lastPhotoTrigger = trigger || document.activeElement;
  showPhoto();

  viewer.classList.add('on');
  viewer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('lock');
  viewerClose?.focus();
}

function showPhoto() {
  const w = W[currentPhoto];
  if (!w || !viewerStage) return;

  viewerStage.innerHTML = pic(w, true);
  viewerCaption.textContent = `${w.t} · ${currentPhoto + 1} of ${W.length}`;

  if (viewerPrev) viewerPrev.disabled = W.length < 2;
  if (viewerNext) viewerNext.disabled = W.length < 2;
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
  currentPhoto = (currentPhoto + direction + W.length) % W.length;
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

  const filtered = category === 'All Work'
    ? W
    : W.filter(w => w.cats.includes(category));

  gal.innerHTML = filtered.map(tile).join('');

  if (none) none.hidden = filtered.length !== 0;

  document.querySelectorAll('#galleryFilters .chip').forEach(button => {
    const active = button.dataset.c === category;
    button.setAttribute('aria-pressed', String(active));
  });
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

const serviceCategories = [
  'Bridal', 'Bridal', 'Arabic', 'Traditional',
  'Traditional', 'Bridal', 'Custom'
];

function initSv() {
  const el = document.getElementById('sv');
  if (!el) return;

  let current = 0;

  function draw() {
    const service = SV[current];
    const category = serviceCategories[current];
    const photos = W.filter(w => w.cats.includes(category));

    el.innerHTML = `
      <div class="chips" role="tablist" aria-label="Services">
        ${SV.map((s,i) => `<button class="chip" role="tab" aria-selected="${i === current}" aria-pressed="${i === current}" data-i="${i}">${s[0]}</button>`).join('')}
      </div>
      <div class="svb fade" role="tabpanel">
        <div class="svph">
          ${photos.slice(0,3).map(w => `
            <button class="pol" data-id="${w.id}" style="--p:${w.p}" aria-label="Open ${w.t}">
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
            <a class="btn o" href="#work" data-cat="${category}">See ${photos.length} designs</a>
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
  ['A personal artist','Personal service','Pooja personally handles your enquiry and mehndi appointment.'],
  ['Home visits','At your home','Home visits are the usual arrangement. Studio visits are limited and need prior discussion.'],
  ['Personal confirmation','Confirmed personally','Pooja personally reviews and confirms every request on WhatsApp.'],
  ['No advance initially','No advance','Nothing is paid to send an enquiry.']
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
          <span>${w[1]}</span>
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
let heroPaused = false;
let heroQueue = [];

function stopHero() {
  clearInterval(heroTimer);
  heroTimer = null;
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
  const visibleIds = [...document.querySelectorAll('.stack .pol')]
    .map(item => Number(item.dataset.id));

  const w = W.find(item => item.id === nextHeroId(visibleIds));
  if (!w) return;

  element.classList.add('sw');

  setTimeout(() => {
    if (!document.contains(element)) return;

    const img = element.querySelector('img');
    if (img) {
      img.src = w.s;
      img.alt = w.t;
      img.loading = 'eager';
      img.fetchPriority = 'high';
    }

    const caption = element.querySelector('.cp');
    if (caption) caption.textContent = w.t;

    element.dataset.id = w.id;
    element.style.setProperty('--p',w.p);
    element.setAttribute('aria-label','Open ' + w.t);
    element.classList.remove('sw');
  }, reducedMotion ? 0 : 460);
}

function startHero() {
  clearInterval(heroTimer);
  heroTimer = null;

  const stack = app.querySelector('.stack');
  if (!stack || reducedMotion) return;

  const slots = [...stack.querySelectorAll('.pol')];
  if (!slots.length) return;

  stack.onpointerenter = () => { heroPaused = true; };
  stack.onpointerleave = () => { heroPaused = false; };

  heroTimer = setInterval(() => {
    if (document.hidden || heroPaused) return;

    const slot = slots[Math.floor(Math.random() * slots.length)];
    swapHero(slot);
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
    validate:value => /^[6-9]\d{9}$/.test(value) || 'Enter a valid 10-digit Indian mobile number.'
  }
];

function enquiryMessage() {
  return `Hello Pooja, I would like to enquire about a mehndi appointment.

Service: ${answers.service || 'Not specified'}
Event date: ${answers.date || 'Not specified'}
Location: ${answers.location || 'Not specified'}
Coverage: ${answers.coverage || 'Not specified'}
Design reference: ${answers.reference || 'Not specified'}
Name: ${answers.name || 'Not specified'}
WhatsApp: ${answers.phone || 'Not specified'}

Please let me know your availability and quotation. I understand this is an enquiry and the appointment is confirmed only after your personal reply.`;
}

function renderBooking() {
  const log = document.getElementById('log');
  const controls = document.getElementById('ctl');
  if (!log || !controls) return;

  log.innerHTML = '';
  controls.innerHTML = '';

  QUESTIONS.slice(0,bookingStep).forEach(question => {
    const message = document.createElement('div');
    message.className = 'b';
    message.innerHTML = `<b>${question.q}</b><br>${answers[question.k] || 'Not specified'}`;
    log.appendChild(message);
  });

  if (bookingStep >= QUESTIONS.length) {
    const ready = document.createElement('div');
    ready.className = 'b';
    ready.innerHTML = '<b>Your enquiry is ready.</b><br>Review the details and send the message to Pooja on WhatsApp.';
    log.appendChild(ready);

    const send = document.createElement('a');
    send.className = 'btn';
    send.textContent = 'Send enquiry on WhatsApp';
    send.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(enquiryMessage());
    send.target = '_blank';
    send.rel = 'noopener';
    controls.appendChild(send);

    const restart = document.createElement('button');
    restart.className = 'txt';
    restart.textContent = 'Start again';
    restart.onclick = () => {
      answers = {};
      bookingStep = 0;
      renderBooking();
    };
    controls.appendChild(restart);
    return;
  }

  const question = QUESTIONS[bookingStep];
  const prompt = document.createElement('div');
  prompt.className = 'b';
  prompt.textContent = question.q;
  log.appendChild(prompt);

  const answer = value => {
    answers[question.k] = value;
    bookingStep++;
    renderBooking();
  };

  if (question.type === 'select') {
    question.options.forEach(option => {
      const button = document.createElement('button');
      button.className = 'opt';
      button.type = 'button';
      button.textContent = option;
      button.onclick = () => answer(option);
      controls.appendChild(button);
    });
  } else {
    const input = document.createElement('input');
    input.type = question.type === 'date' ? 'date' : 'text';
    input.placeholder = question.placeholder || '';
    input.setAttribute('aria-label',question.q);

    if (question.type === 'date') {
      input.min = new Date().toISOString().slice(0,10);
    }

    if (question.k === 'phone') input.inputMode = 'tel';

    const error = document.createElement('div');
    error.id = 'er';
    error.setAttribute('role','alert');

    const submit = () => {
      const value = input.value.trim();

      if (!value) {
        error.textContent = 'Please enter an answer.';
        input.focus();
        return;
      }

      if (question.type === 'date' && value < input.min) {
        error.textContent = 'Please choose a date from today onwards.';
        input.focus();
        return;
      }

      if (question.validate) {
        const result = question.validate(value);
        if (result !== true) {
          error.textContent = result;
          input.focus();
          return;
        }
      }

      answer(value);
    };

    input.addEventListener('keydown',e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        submit();
      }
    });

    const button = document.createElement('button');
    button.className = 'btn';
    button.type = 'button';
    button.textContent = 'Continue';
    button.onclick = submit;

    controls.append(input,button,error);
    input.focus();
  }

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

function shutMenu() {
  if (!nv || !mn) return;
  nv.classList.remove('open');
  mn.setAttribute('aria-expanded','false');
}

function route() {
  closeV();
  stopHero();

  const page = (location.hash || '#home').slice(1);
  const currentPage = P[page] ? page : 'home';

  app.innerHTML = P[currentPage]();

  document.querySelectorAll('a.l').forEach(link => {
    if (link.getAttribute('href') === '#' + currentPage) {
      link.setAttribute('aria-current','page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  app.querySelectorAll('.vine path').forEach(path => {
    if (!reducedMotion) {
      path.style.setProperty('--L',Math.ceil(path.getTotalLength()) + 2);
      path.parentNode.classList.add('in');
    }
  });

  if (currentPage === 'work') initWork();

  addWatermark(currentPage);

  if (currentPage === 'home') {
    initSv();
    initWy();
    startHero();
  }

  if (currentPage === 'book') {
    answers = {};
    bookingStep = 0;

    if (window._svc) {
      answers.service = window._svc;
      bookingStep = 1;
      window._svc = '';
    }

    renderBooking();
  }

  shutMenu();
  window.scrollTo({top:0,behavior:reducedMotion ? 'auto' : 'smooth'});

  document.title = currentPage === 'home'
    ? 'Pooja Mehndi Artistry | Mehndi artist in Sivasagar, Assam'
    : currentPage[0].toUpperCase() + currentPage.slice(1) + ' · Pooja Mehndi Artistry';
}

/* MENU AND GLOBAL CLICK HANDLING */

mn?.addEventListener('click',() => {
  const open = nv.classList.toggle('open');
  mn.setAttribute('aria-expanded',String(open));
});

document.addEventListener('click',e => {
  const photoButton = e.target.closest('[data-id]');

  if (photoButton) {
    openPhoto(photoButton.dataset.id,photoButton);
    return;
  }

  const serviceLink = e.target.closest('a[data-sv]');
  if (serviceLink) {
    window._svc = serviceLink.dataset.sv;
  }

  const categoryLink = e.target.closest('a[data-cat]');
  if (categoryLink) {
    try {
      sessionStorage.setItem('pooja-gallery-category',categoryLink.dataset.cat);
    } catch (error) {
      console.warn('Could not save gallery category.',error);
    }
  }

  if (e.target.closest('a[href^="#"]')) shutMenu();
});

/* INITIALISE */

window.addEventListener('hashchange',route);

const header = document.querySelector('header');

window.addEventListener('scroll',() => {
  if (!header) return;

  if (window.scrollY > 80) header.classList.add('sm');
  else if (window.scrollY < 20) header.classList.remove('sm');
},{passive:true});

route();
