/* =========================================================
   LOGIQUE DU PORTFOLIO
   - intro, mise à l'échelle du tableau, fils rouges
   - jauge « Dossier complété » (remplissage progressif)
   - une transition différente pour chaque élément
   Le contenu vient de data.js, les sons de audio.js
   ========================================================= */
(function () {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = n => String(n).padStart(2, '0');

  const W = 1600, H = 900;           // taille du « décor » (mis à l'échelle de l'écran)
  const stage = $('#stage'), world = $('#world'), viewport = $('#viewport');
  const svg = $('#strings');
  const toastEl = $('#toast');

  /* ======================================================
     1. MISE À L'ÉCHELLE + ZOOM
     ====================================================== */
  function fit() {
    const w = viewport.clientWidth, h = viewport.clientHeight;
    const s = Math.min(w / W, h / H);
    stage.style.transform = `translate(${(w - W * s) / 2}px, ${(h - H * s) / 2}px) scale(${s})`;
  }
  function zoomTo(cx, cy, z) {
    world.style.transform = `translate(${W / 2 - cx * z}px, ${H / 2 - cy * z}px) scale(${z})`;
  }
  function zoomReset() { world.style.transform = 'translate(0px, 0px) scale(1)'; }
  const centerOf = el => ({ x: el.offsetLeft + el.offsetWidth / 2, y: el.offsetTop + el.offsetHeight / 2 });

  /* ======================================================
     2. CONSTRUCTION DU DÉCOR À PARTIR DE data.js
     ====================================================== */
  const POSTIT_SLOTS = [
    { l: 455,  t: 108, r: -6 },
    { l: 1020, t: 98,  r: 4 },
    { l: 458,  t: 470, r: -3 },
    { l: 1215, t: 138, r: 6 }
  ];
  const QUAL = QUALITIES.slice(0, POSTIT_SLOTS.length);

  /* Post-its = tes images ; le texte apparaît dans la zone vide au zoom */
  $('#postits').innerHTML = QUAL.map((q, i) => {
    const s = POSTIT_SLOTS[i];
    return `<div class="card postit hot" id="c-q${i}" data-action="quality" data-i="${i}" data-key="q${i}" data-r="${s.r}"
              style="left:${s.l}px;top:${s.t}px;--r:${s.r}deg;--halo:#ffb703;--pin:#f2b705">
              <div class="pin"></div>
              <img src="${esc(q.img)}" alt="${esc(q.kw)}" draggable="false">
              <div class="dt">${esc(q.text)}</div>
            </div>`;
  }).join('');

  $('#projCount').textContent = `0/${PROJECTS.length}`;

  /* ---- Rapport d'expertise : feuille propre (carton + papier + trombone + titres noirs) ---- */
  const CLIP = `<svg class="clip" viewBox="0 0 60 150" width="44" height="110" aria-hidden="true">
      <path d="M18 128 V32 a16 16 0 0 1 32 0 V108 a10 10 0 0 1 -20 0 V44" fill="none" stroke="#a9aeb5" stroke-width="5" stroke-linecap="round"/>
      <path d="M16.2 128 V32 a17.8 17.8 0 0 1 35.6 0 V108" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
    </svg>`;
  const pips = n => Array.from({ length: 5 }, (_, k) => `<i class="${k < n ? 'on' : ''}"></i>`).join('');
  $('#rapport').innerHTML = `
    <div class="dsheet rapport">
      <div class="paper-in">
        ${CLIP}
        <div class="d-bar">Rapport d'expertise</div>
        <div class="stamp-red rp-stamp">EXPERTISE<br>VALIDÉE</div>
        <p class="rp-ref">RÉF. EXP-2026-014 · ANALYSE DES INDICES TECHNIQUES</p>

        <div class="d-sub">Compétences clés</div>
        <ul class="rp-key">
          ${SKILLS.key.map((k, i) => `<li style="--i:${i}"><b>INDICE ${pad(i + 1)} :</b> <span>${esc(k)}</span></li>`).join('')}
        </ul>

        <div class="d-sub">Outils maîtrisés</div>
        <ul class="rp-tools">
          ${SKILLS.tools.map((t, i) => `
            <li style="--i:${i + SKILLS.key.length}">
              <div class="rp-name"><b>${esc(t.name)}</b><small>${esc(t.note)}</small></div>
              <div class="rp-pips" aria-label="Niveau ${t.level} sur 5">${pips(t.level)}</div>
            </li>`).join('')}
        </ul>
        <p class="rp-foot">Conclusion : profil polyvalent, à recruter.</p>
      </div>
    </div>`;

  /* ---- Dossier projets : l'image du dossier + 4 onglets cliquables + les pages ---- */
  const folderView = $('#folderView');
  const pages = PROJECTS.map((p, i) => {
    const img = document.createElement('img');
    img.className = 'f-page';
    img.src = p.img; img.alt = p.alt; img.draggable = false;
    folderView.appendChild(img);
    return img;
  });
  const tabs = PROJECTS.map((p, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'f-tab-hs';
    b.style.cssText = `left:${p.tab.l}%;width:${p.tab.w}%`;
    b.setAttribute('aria-label', `Ouvrir l'affaire ${p.n} : ${p.name}`);
    b.title = `Affaire ${p.n} — ${p.name}`;
    folderView.appendChild(b);
    return b;
  });

  /* ---- Contact : TON badge (image) + zones cliquables sur l'email et le téléphone ---- */
  $('#contactBox').innerHTML = `
    <div class="badge-wrap">
      <img src="assets/badge.webp" alt="Badge : ${esc(PROFILE.name)}" draggable="false">
      <a class="hs hs-mail" href="mailto:${esc(CONTACT.email)}" title="Écrire à ${esc(CONTACT.email)}" aria-label="Envoyer un email"></a>
      <a class="hs hs-tel" href="tel:${esc(CONTACT.phone.replace(/\s/g, ''))}" title="Appeler ${esc(CONTACT.phone)}" aria-label="Appeler"></a>
    </div>`;

  /* ---- Écran final : TON dossier complet (image) ---- */
  $('#finalBox').innerHTML = `
    <div class="final-wrap">
      <img src="assets/sujet.webp" alt="Dossier : sujet recherché — ${esc(PROFILE.name)}" draggable="false">
    </div>`;

  /* ======================================================
     3. FILS ROUGES (se dessinent à l'arrivée sur le tableau)
     ====================================================== */
  const NS = 'http://www.w3.org/2000/svg';
  function pinPos(el) {
    const r = (parseFloat(el.dataset.r) || 0) * Math.PI / 180;
    const c = centerOf(el);
    const h = el.offsetHeight / 2;
    return { x: c.x + h * Math.sin(r), y: c.y - h * Math.cos(r) };
  }
  function drawStrings() {
    svg.innerHTML = '';
    LINKS.forEach(([a, b], i) => {
      const ea = document.getElementById(a), eb = document.getElementById(b);
      if (!ea || !eb) return;
      const p1 = pinPos(ea), p2 = pinPos(eb);
      const sag = Math.min(70, Math.hypot(p2.x - p1.x, p2.y - p1.y) * 0.13);
      const d = `M${p1.x},${p1.y} Q${(p1.x + p2.x) / 2},${(p1.y + p2.y) / 2 + sag} ${p2.x},${p2.y}`;
      ['sh', 's', 'hl'].forEach(cls => {
        const p = document.createElementNS(NS, 'path');
        p.setAttribute('d', d);
        p.setAttribute('class', cls);
        svg.appendChild(p);
        const len = Math.ceil(p.getTotalLength()) + 2;
        p.style.setProperty('--len', len);
        p.style.setProperty('--d', (i * 0.09) + 's');
      });
    });
  }

  /* ======================================================
     4. JAUGE « DOSSIER COMPLÉTÉ »
     ====================================================== */
  // infos + post-its + onglets de projets + timeline + rapport d'expertise + badge de contact
  const TOTAL_ALL = 1 + QUAL.length + PROJECTS.length + 1 + 1 + 1;
  const visited = new Set();
  const gauge = $('#gauge'), gFill = $('#gFill'), gPct = $('#gPct');
  let shown = 0, raf = 0, unlocked = false;

  function toast(msg, ms) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toastEl.classList.remove('show'), ms || 3200);
  }

  function markDone(key) {
    $$('[data-key="' + key + '"]').forEach(e => e.classList.add('done'));
    if (PROJECTS.every((_, i) => visited.has('p' + i))) $('#c-proj').classList.add('done');
  }

  function visit(key) {
    if (visited.has(key)) return;
    visited.add(key);
    markDone(key);
    gaugeTo(Math.round(visited.size / TOTAL_ALL * 100));
  }

  function gaugeTo(target) {
    gFill.style.width = target + '%';
    gauge.classList.add('filling');
    const from = shown, t0 = performance.now(), dur = 1700;
    cancelAnimationFrame(raf);
    const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    (function tick(now) {
      const p = Math.min(1, (now - t0) / dur);
      shown = from + (target - from) * ease(p);
      gPct.textContent = Math.round(shown) + '%';
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        gauge.classList.remove('filling');
        if (target >= 100 && !unlocked) unlock();
      }
    })(t0);
  }

  function unlock() {
    unlocked = true;
    $('#c-me').classList.add('unlocked');
    SFX.unlock();
    toast('Dossier complété ! Clique sur le dossier du milieu.', 5000);
  }

  /* ======================================================
     5. OUVERTURE / FERMETURE DES ÉLÉMENTS
     ====================================================== */
  let active = null;                       // fonction de fermeture de l'élément ouvert
  const showOv = el => { el.classList.remove('closing'); el.classList.add('open'); };
  const hideOv = el => { el.classList.add('closing'); setTimeout(() => el.classList.remove('open', 'closing'), 380); };
  function closeActive() { if (active) { const c = active; active = null; c(); } }

  /* ---- INFOS : recul de caméra, comme si on sortait une feuille ---- */
  const ovInfo = $('#ov-info');
  function openInfo() {
    visit('info');
    SFX.typewriter();
    zoomTo(W / 2, H / 2, 0.86);
    world.classList.add('pullback');
    setTimeout(() => { SFX.paper(); showOv(ovInfo); }, 320);
    active = () => { hideOv(ovInfo); zoomReset(); world.classList.remove('pullback'); };
  }

  /* ---- QUALITÉS : zoom sur le mur, le reste s'assombrit ---- */
  const ovQuality = $('#ov-quality');
  let focusEl = null;
  function openQuality(el) {
    const i = el.dataset.i;
    visit('q' + i);
    SFX.swoosh();
    focusEl = el;
    const c = centerOf(el);
    el.classList.add('focus');
    world.classList.add('dimmed');
    zoomTo(c.x, c.y, 2.7);
    setTimeout(() => el.classList.add('open'), 520);
    showOv(ovQuality);
    active = () => {
      el.classList.remove('open');
      hideOv(ovQuality);
      zoomReset();
      world.classList.remove('dimmed');
      SFX.swoosh();
      setTimeout(() => el.classList.remove('focus'), 800);
    };
  }
  ovQuality.addEventListener('click', e => {
    if (e.target.closest('.x') || !focusEl) return;
    const r = focusEl.getBoundingClientRect();
    if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) return;
    closeActive();
  });

  /* ---- PROJETS : le dossier s'ouvre, chaque onglet « tire » sa page ---- */
  const ovProjects = $('#ov-projects');
  let zTop = 10, frontIdx = -1;
  const seen = new Set();

  function updateCount() {
    $('#projCount').textContent = `${seen.size}/${PROJECTS.length}`;
  }
  function showProject(i) {
    if (i === frontIdx) return;
    const pg = pages[i];
    pg.style.zIndex = ++zTop;
    pages.forEach((p, k) => p.classList.toggle('front', k === i));
    tabs.forEach((t, k) => t.classList.toggle('on', k === i));
    pg.classList.remove('pull'); void pg.offsetWidth; pg.classList.add('pull');
    frontIdx = i;
    $('#projHint').classList.add('off');
    if (!seen.has(i)) {                       // ouvrir le dossier ne compte pas : seul l'onglet consulté compte
      seen.add(i);
      tabs[i].classList.add('done');
      visit('p' + i);
      updateCount();
    }
    SFX.paper();
  }
  tabs.forEach((t, i) => t.addEventListener('click', e => { e.stopPropagation(); showProject(i); }));
  function openProjects() {
    SFX.paper();
    folderView.classList.remove('enter'); void folderView.offsetWidth; folderView.classList.add('enter');
    showOv(ovProjects);
    active = () => hideOv(ovProjects);
  }

  /* ---- TIMELINE : règle de caméra, viseur ---- */
  const ovTime = $('#ov-time'), ruler = $('#ruler'), track = $('#track'), vfCard = $('#vfCard'), tcEl = $('#tc');
  const GAP = 430;
  let tlIdx = -1;
  function buildTimeline() {
    const sp = Math.round(ruler.clientWidth / 2);
    track.style.width = (sp * 2 + (TIMELINE.length - 1) * GAP) + 'px';
    track.innerHTML = TIMELINE.map((t, i) =>
      `<button type="button" class="mk" data-i="${i}" style="left:${sp + i * GAP}px"><b>${esc(t.date)}</b><i></i></button>`).join('');
    $$('.mk', track).forEach(m => m.addEventListener('click', () =>
      ruler.scrollTo({ left: m.dataset.i * GAP, behavior: 'smooth' })));
    tlIdx = -1;
    ruler.scrollLeft = 0;
    onRulerScroll();
  }
  function onRulerScroll() {
    const pos = ruler.scrollLeft;
    const frames = Math.floor(pos / 4);
    tcEl.textContent = `00:${pad(Math.floor(frames / 25 / 60) % 60)}:${pad(Math.floor(frames / 25) % 60)}:${pad(frames % 25)}`;
    const idx = Math.max(0, Math.min(TIMELINE.length - 1, Math.round(pos / GAP)));
    const dist = Math.abs(pos - idx * GAP);
    if (idx !== tlIdx) {
      tlIdx = idx;
      const t = TIMELINE[idx];
      vfCard.innerHTML = `<div class="date">${esc(t.date)}</div><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p>`;
      $$('.mk', track).forEach((m, k) => m.classList.toggle('on', k === idx));
    }
    vfCard.style.opacity = String(1 - Math.min(1, dist / 200) * 0.92);
  }
  ruler.addEventListener('scroll', onRulerScroll);
  ruler.addEventListener('wheel', e => { e.preventDefault(); ruler.scrollLeft += e.deltaY + e.deltaX; }, { passive: false });
  let drag = null;
  ruler.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') { drag = { x: e.clientX, s: ruler.scrollLeft }; ruler.classList.add('grab'); } });
  window.addEventListener('pointermove', e => { if (drag) ruler.scrollLeft = drag.s - (e.clientX - drag.x); });
  window.addEventListener('pointerup', () => { drag = null; ruler.classList.remove('grab'); });

  function openTime() {
    visit('time');
    SFX.camera();
    showOv(ovTime);
    buildTimeline();
    active = () => hideOv(ovTime);
  }

  /* ---- COMPÉTENCES : rapport d'expertise, scan des indices ---- */
  const ovSkills = $('#ov-skills');
  function openSkills() {
    visit('skills');
    SFX.paper();
    ovSkills.classList.remove('scan'); void ovSkills.offsetWidth; ovSkills.classList.add('scan');
    showOv(ovSkills);
    active = () => hideOv(ovSkills);
  }

  /* ---- CONTACT : badge direct, sans zoom ---- */
  const ovContact = $('#ov-contact');
  function openContact() {
    visit('contact');
    SFX.keys();
    showOv(ovContact);
    setTimeout(() => SFX.keys(), 320);
    active = () => hideOv(ovContact);
  }

  /* ---- DOSSIER CENTRAL : le dossier complet ---- */
  const ovFinal = $('#ov-final');
  function openMe() {
    const me = $('#c-me');
    if (!unlocked) {
      me.classList.remove('shake'); void me.offsetWidth; me.classList.add('shake');
      SFX.stamp();
      toast(`Dossier verrouillé — encore ${TOTAL_ALL - visited.size} indice(s) à consulter.`);
      return;
    }
    SFX.swoosh();
    const c = centerOf(me);
    world.classList.add('dimmed');
    zoomTo(c.x, c.y, 2.1);
    setTimeout(() => { showOv(ovFinal); setTimeout(() => SFX.stamp(), 900); }, 750);
    active = () => { hideOv(ovFinal); zoomReset(); world.classList.remove('dimmed'); SFX.swoosh(); };
  }

  /* ======================================================
     6. ÉVÉNEMENTS GÉNÉRAUX
     ====================================================== */
  world.addEventListener('click', e => {
    const t = e.target.closest('[data-action]');
    if (!t || active) return;
    switch (t.dataset.action) {
      case 'info': openInfo(); break;
      case 'quality': openQuality(t); break;
      case 'projects': openProjects(); break;
      case 'time': openTime(); break;
      case 'skills': openSkills(); break;
      case 'contact': openContact(); break;
      case 'me': openMe(); break;
    }
  });

  let lastHot = null;
  world.addEventListener('mouseover', e => {
    const t = e.target.closest('[data-action]');
    if (t && t !== lastHot) { lastHot = t; if (!active) SFX.hover(); }
    else if (!t) lastHot = null;
  });
  folderView.addEventListener('mouseover', e => { if (e.target.closest('.f-tab-hs')) SFX.hover(); });

  document.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeActive(); });
  [ovInfo, ovProjects, ovTime, ovSkills, ovContact, ovFinal].forEach(ov =>
    ov.addEventListener('click', e => { if (e.target === ov) closeActive(); }));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeActive();
    if (ovTime.classList.contains('open')) {
      if (e.key === 'ArrowRight') ruler.scrollBy({ left: GAP, behavior: 'smooth' });
      if (e.key === 'ArrowLeft') ruler.scrollBy({ left: -GAP, behavior: 'smooth' });
    }
  });

  $('#mute').addEventListener('click', () => {
    const m = SFX.toggleMute();
    $('#mute').textContent = m ? '🔇' : '🔊';
  });

  /* ---- Démarrage : page noire → tableau ---- */
  $('#start').addEventListener('click', () => {
    SFX.init();
    SFX.swoosh();
    $('#intro').classList.add('hide');
    $('#topbar').classList.remove('hidden');
    viewport.classList.remove('hidden');
    fit();
    drawStrings();
    setTimeout(() => svg.classList.add('drawn'), 700);
    setTimeout(() => toast('Clique sur les éléments qui pulsent pour mener l\'enquête.', 5500), 1800);
  });

  window.addEventListener('resize', fit);
  fit();
  drawStrings();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawStrings);
})();
