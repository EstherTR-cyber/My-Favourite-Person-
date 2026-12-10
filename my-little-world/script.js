/* ============================================================
   EDIT YOUR MESSAGES HERE  ❤️
   (Photo captions are edited in index.html, inside <figcaption>)
   ============================================================ */
const CONTENT = {
  letter: `Dear Achachaa,

Sometimes words are not enough to explain how special someone is.

I just wanted to remind you that you are very special to me.

Thank you for all the beautiful little moments, your care, your smile and your presence.

Whenever you see this page, remember that someone made this with love and a smile.

Stay happy and keep smiling always. Now I'm taking to time to say sorry for when I'm hearting you Achachaaa!

 Love You Lots ❤️`,

  gift: `If I could give you one thing, it would be the ability to see yourself through my eyes. Then you would understand how special you truly are. ❤️`
};
/* ============================================================ */

(function () {
  const $ = (id) => document.getElementById(id);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- floating hearts ---------- */
  const heartsBox = $('hearts');
  const symbols = ['❤️', '💗', '💕', '🩷'];
  function spawnHeart(x) {
    if (reduceMotion) return;
    const h = document.createElement('span');
    h.className = 'heart';
    const i = document.createElement('i');
    i.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    h.appendChild(i);
    h.style.left = (x !== undefined ? x : Math.random() * 100) + '%';
    h.style.fontSize = (14 + Math.random() * 26) + 'px';
    h.style.setProperty('--drift', (Math.random() * 120 - 60) + 'px');
    h.style.setProperty('--sw', (1.5 + Math.random() * 2) + 's');
    h.style.animationDuration = (6 + Math.random() * 6) + 's';
    heartsBox.appendChild(h);
    h.addEventListener('animationend', () => h.remove());
  }
  // heart burst where the person taps / clicks
  function burst(px, py) {
    if (reduceMotion) return;
    for (let k = 0; k < 8; k++) {
      const s = document.createElement('span');
      s.className = 'spark';
      s.textContent = ['💖', '✨', '💗', '💕'][k % 4];
      s.style.left = px + 'px'; s.style.top = py + 'px';
      const ang = (Math.PI * 2 * k) / 8, d = 40 + Math.random() * 50;
      s.style.setProperty('--dx', Math.cos(ang) * d + 'px');
      s.style.setProperty('--dy', Math.sin(ang) * d + 'px');
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 950);
    }
  }
  document.addEventListener('pointerdown', (e) => burst(e.clientX, e.clientY));
  // opening shower
  for (let k = 0; k < 14; k++) setTimeout(() => spawnHeart(), k * 220);
  // scroll reveal
  const targets = document.querySelectorAll('.section h2, .lead, .card, .envelope, #readLetter, .gift, #openGift');
  targets.forEach((el, n) => { el.classList.add('reveal'); el.style.setProperty('--d', (el.classList.contains('card') ? (Array.from(document.querySelectorAll('.card')).indexOf(el) * 0.15) : 0) + 's'); });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.15 });
    targets.forEach((el) => io.observe(el));
  } else targets.forEach((el) => el.classList.add('in'));
  setInterval(() => { if (!document.hidden) spawnHeart(); }, 600);

  /* ---------- welcome ---------- */
  $('openWorld').addEventListener('click', () => {
    $('gallery').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    for (let i = 0; i < 6; i++) setTimeout(() => spawnHeart(30 + Math.random() * 40), i * 120);
  });

  /* ---------- lightbox ---------- */
  const cards = Array.from(document.querySelectorAll('.card'));
  const lb = $('lightbox'), lbImg = $('lbImg'), lbCap = $('lbCap');
  let current = 0, lastFocus = null;

  function show(i) {
    current = (i + cards.length) % cards.length;
    const img = cards[current].querySelector('img');
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = cards[current].querySelector('figcaption').textContent;
  }
  function openLB(i) { lastFocus = document.activeElement; show(i); lb.hidden = false; document.body.style.overflow = 'hidden'; $('lbClose').focus(); }
  function closeLB() { lb.hidden = true; document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }

  cards.forEach((c, i) => {
    c.tabIndex = 0;
    c.setAttribute('role', 'button');
    c.addEventListener('click', () => openLB(i));
    c.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLB(i); } });
  });
  $('lbClose').addEventListener('click', closeLB);
  $('lbPrev').addEventListener('click', () => show(current - 1));
  $('lbNext').addEventListener('click', () => show(current + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLB(); });
  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLB();
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });

  /* ---------- letter ---------- */
  $('letter').textContent = CONTENT.letter;
  const readBtn = $('readLetter'), wrap = $('letterWrap'), env = $('envelope');
  readBtn.addEventListener('click', () => {
    const opening = !wrap.classList.contains('show');
    wrap.classList.toggle('show', opening);
    env.classList.toggle('open', opening);
    readBtn.setAttribute('aria-expanded', opening);
    readBtn.textContent = opening ? 'Close My Letter' : 'Read My Letter';
    if (opening) setTimeout(() => $('letter').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' }), 500);
  });

  /* ---------- gift ---------- */
  const gift = $('gift'), msg = $('giftMessage'), giftBtn = $('openGift');
  giftBtn.addEventListener('click', () => {
    if (gift.classList.contains('open')) return;
    gift.classList.add('open');
    msg.textContent = CONTENT.gift;
    msg.classList.add('show');
    giftBtn.textContent = 'Surprise opened ❤️';
    giftBtn.disabled = true;
    for (let i = 0; i < 40; i++) setTimeout(() => spawnHeart(Math.random() * 100), i * 80);
  });
})();
