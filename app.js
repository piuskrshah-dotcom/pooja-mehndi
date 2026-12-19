const WA='918721804332',IG='poojamehandi.sivasagar';
const CATS=['All Work','Bridal','Arabic','Traditional','Minimal','Hands','Feet & Legs','Custom'];
const SV=[['Bridal Mehndi','Detailed bridal designs for wedding celebrations, with personalised elements and coverage planned around your event.'],['Engagement Mehndi','Beautiful mehndi for engagements, ring ceremonies and pre-wedding celebrations.'],['Arabic Mehndi','Flowing Arabic patterns, floral trails and contemporary designs.'],['Traditional Indian Mehndi','Intricate traditional patterns and culturally inspired designs for special occasions.'],['Festival Mehndi','Mehndi for festivals, family celebrations and festive gatherings.'],['Party & Guest Mehndi','Mehndi bookings for parties, family members and wedding guests. Group arrangements can be discussed.'],['Custom Mehndi Designs','Personalised designs based on your reference photos, names, dates and creative ideas.']];
const IMG={"a": "p01.jpg", "b": "p02.jpg", "c": "p03.jpg", "d": "p04.jpg", "e": "p05.jpg", "f": "p06.jpg", "g": "p07.jpg", "h": "p08.jpg", "i": "p09.jpg", "j": "p10.jpg", "k": "p11.jpg", "l": "p12.jpg", "m": "p13.jpg", "n": "p14.jpg", "o": "p15.jpg", "p": "p16.jpg", "q": "p17.jpg"};
const W=[
{id:0,cats:['Bridal','Custom'],t:'Bridal arms',s:IMG.a,p:'50% 24%'},
{id:1,cats:['Bridal','Custom','Hands'],t:'Bride & groom palm',s:IMG.b,p:'50% 42%'},
{id:2,cats:['Bridal','Traditional','Hands'],t:'Palace & peacock',s:IMG.c,p:'50% 52%'},
{id:3,cats:['Traditional','Custom'],t:'Lotus & cow',s:IMG.d,p:'50% 62%'},
{id:4,cats:['Traditional','Custom','Hands'],t:'Jagannath rath',s:IMG.e,p:'50% 42%'},
{id:5,cats:['Arabic','Minimal','Hands'],t:'Jhumka & birds',s:IMG.f,p:'50% 46%'},
{id:6,cats:['Bridal','Feet & Legs','Traditional'],t:'Bridal feet & legs',s:IMG.g,p:'50% 50%'},
{id:7,cats:['Bridal','Custom','Hands'],t:'Couple & initials',s:IMG.h,p:'50% 55%'},
{id:8,cats:['Bridal','Traditional','Custom'],t:'Elephant & mandala',s:IMG.i,p:'50% 45%'},
{id:9,cats:['Traditional','Hands'],t:'Peacock & lotus palms',s:IMG.j,p:'50% 45%'},
{id:10,cats:['Traditional','Hands'],t:'Hexagon swan palms',s:IMG.k,p:'50% 55%'},
{id:11,cats:['Custom','Hands'],t:'Mother & baby theme',s:IMG.l,p:'50% 60%'},
{id:12,cats:['Custom','Hands'],t:'Newborn palms',s:IMG.m,p:'50% 40%'},
{id:13,cats:['Custom','Hands'],t:'Baby celebration arms',s:IMG.n,p:'50% 50%'},
{id:14,cats:['Arabic','Hands'],t:'Floral mandala palms',s:IMG.o,p:'50% 55%'},
{id:15,cats:['Traditional','Hands'],t:'Peacock feather palm',s:IMG.p,p:'50% 58%'},
{id:16,cats:['Custom','Feet & Legs'],t:'Kids theme feet',s:IMG.q,p:'50% 55%'}];
const pic=(w,priority=false)=>`<img src="${w.s}" alt="${w.t}" loading="${priority?'eager':'lazy'}"${priority?' fetchpriority="high"':''} decoding="async">`;
const R=[-2,1.5,-1,2];
const tile=(w,i)=>`<button class="pol" data-id="${w.id}" style="--r:${R[i%4]}deg;--p:${w.p}" aria-label="Open ${w.t}"><span class="im">${pic(w)}</span><span class="cp">${w.t}</span></button>`;
const orn=(()=>{let s='';for(let k=0;k<8;k++)s+=`<ellipse cx="50" cy="15" rx="1.7" ry="6.5" transform="rotate(${k*45} 50 15)"/>`;return `<svg class="o" viewBox="0 0 100 30" aria-hidden="true"><g fill="none" stroke="#B4562E" stroke-width="1"><circle cx="50" cy="15" r="2"/>${s}<path d="M22 15c6-9 14-5 12 1s-8 4-12-1zM78 15c-6-9-14-5-12 1s8 4 12-1z"/><circle cx="8" cy="15" r="1.4"/><circle cx="92" cy="15" r="1.4"/></g></svg>`})();
const vine=()=>`<div class="orn"><svg class="vine" viewBox="0 0 400 36" preserveAspectRatio="none" aria-hidden="true"><path d="M0 22C40 2 70 42 110 18S180 2 220 22 300 38 340 12 390 16 400 20" fill="none" stroke="#B4562E" stroke-width="1.4" vector-effect="non-scaling-stroke"/></svg>${orn}</div>`;
const svc=(s,i)=>`<div class="card"><span class="num">0${i+1}</span><h3>${s[0]}</h3><p>${s[1]}</p><span class="pr">Price on request</span></div>`;
const P={
home:()=>`<section class="hero fade"><div><h1>Every hand deserves a <em>beautiful story.</em></h1><p class="hi hl">हर हाथ की अपनी एक सुंदर कहानी</p><p class="lead">Hand-drawn bridal, engagement, Arabic, traditional, festival, party and custom mehndi. Pooja is based in Sivasagar and primarily visits clients at home.</p><div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:26px"><a class="btn" href="#book">Request appointment</a><a class="btn o" href="#work">Browse designs</a></div><div class="facts"><span><b>Based in Sivasagar</b></span><span><b>Home visits</b> across Assam</span></div></div>
<div class="stack" aria-label="Featured work">${[[hs[0],'-4deg','48%','left:4%;top:2%'],[hs[1],'3deg','38%','right:2%;top:12%'],[hs[2],'-1deg','34%','left:40%;bottom:0']].map(x=>{const w=W[x[0]];return `<button class="pol" data-id="${w.id}" style="--r:${x[1]};--w:${x[2]};${x[3]};--p:${w.p}" aria-label="Open ${w.t}"><span class="im">${pic(w,true)}</span><span class="cp">${w.t}</span></button>`}).join('')}</div></section>
${vine()}
<section class="sec"><div class="row"><div><div class="eb"><span class="hi">हमारा काम</span> · Featured designs</div><h2 style="margin-top:8px">A glimpse of the work</h2></div><a class="btn o" href="#work">View all work</a></div><div class="grid g2">${[0,3,5,1].map(i=>W[i]).map(tile).join('')}</div></section>
${vine()}
<section class="sec"><div class="eb"><span class="hi">सेवाएँ</span> · Services</div><h2 style="margin:8px 0 18px">What you can book</h2><div id="sv"></div></section>
<section class="sec"><div class="eb"><span class="hi">क्यों पूजा</span> · Why Pooja</div><h2 style="margin:8px 0 24px">Calm, careful, personal</h2><div id="wy"></div></section>
<section class="sec"><div class="eb"><span class="hi">हमारी सेवाएँ</span> · Explore Mehndi Services</div><h2 style="margin:8px 0 12px">Looking for a Mehndi Artist in Assam?</h2><p class="lead">Explore Pooja's bridal mehndi services in Sivasagar and personalised mehndi bookings across Assam.</p><div class="grid g2" style="margin-top:22px"><div class="card"><h3>Bridal Mehndi in Sivasagar</h3><p>Detailed bridal designs and personalised wedding mehndi bookings in Sivasagar.</p><a class="btn o" href="/bridal-mehndi-sivasagar/">Explore Bridal Mehndi</a></div><div class="card"><h3>Mehndi Artist in Assam</h3><p>Bridal, engagement, Arabic, traditional, festival, party and custom mehndi bookings across Assam.</p><a class="btn o" href="/mehndi-artist-assam/">Explore Assam Bookings</a></div></div></section>
<section class="sec"><div class="card ig"><div><div class="eb">Instagram</div><h2 style="margin:8px 0 12px">@${IG}</h2><p class="lead" style="margin:0 0 20px">See Pooja’s latest designs and recent work.</p><a class="btn" href="https://instagram.com/${IG}" target="_blank" rel="noopener">View Instagram</a></div><div><div class="igs">${[1,4,2].map((j,i)=>`<button class="pol" data-id="${W[j].id}" style="--r:${R[i]}deg;--p:${W[j].p}" aria-label="Open ${W[j].t}"><span class="im" style="aspect-ratio:1">${pic(W[j])}</span></button>`).join('')}</div></div></div></section>
<section class="sec"><div class="band"><div class="eb" style="color:#e6a27c"><span class="hi" style="color:#e6a27c">अपनी मेहंदी बुक करें</span></div><h2 style="margin-top:8px">Tell Pooja what you have in mind</h2><p>Answer a few quick questions and we’ll prepare your WhatsApp message. Pooja confirms personally. No advance payment.</p><a class="btn" href="#book">Start your enquiry</a></div></section>`,
work:()=>`<section class="sec fade"><div class="eb"><span class="hi">हमारा काम</span> · All previous work</div><h2 style="margin:8px 0 12px">The complete archive</h2><p class="lead">Browse by style and occasion. Tap any design to view it full screen.</p><div class="chips" role="group" aria-label="Filter by category">${CATS.map((c,i)=>`<button class="chip" aria-pressed="${i==0}" data-c="${c}">${c}</button>`).join('')}</div><div class="grid g2" id="gal"></div><p id="none" class="lead" hidden>Photos for this style will be added soon.</p></section>`,
