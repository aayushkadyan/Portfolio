'use strict';

/* ============================================================
   THREE.JS — HERO PARTICLE SCENE
   ============================================================ */
(function initThree() {
  if (typeof THREE === 'undefined') return;
  if (window.matchMedia('(max-width: 720px)').matches) return;

  const canvas = document.getElementById('hero-canvas');
  const hero   = document.querySelector('.hero');
  if (!canvas || !hero) return;

  const W = window.innerWidth;
  const H = window.innerHeight;

  /* Renderer */
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(W, H);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  /* Scene & camera */
  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 100);
  camera.position.z = 6;

  /* ---- Particle cloud ---- */
  const COUNT     = 3000;
  const positions = new Float32Array(COUNT * 3);
  const colors    = new Float32Array(COUNT * 3);

  const palette = [
    new THREE.Color('#5B7CFA'),
    new THREE.Color('#5B7CFA'),
    new THREE.Color('#7B96FF'),
    new THREE.Color('#F2B84B'),
    new THREE.Color('#EDEEF0'),
  ];

  for (let i = 0; i < COUNT; i++) {
    const i3    = i * 3;
    const r     = 3 + Math.random() * 7;
    const theta = Math.random() * Math.PI * 2;
    const phi   = Math.acos(2 * Math.random() - 1);

    positions[i3]     = r * Math.sin(phi) * Math.cos(theta);
    positions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i3 + 2] = r * Math.cos(phi) - 2;

    const col = palette[Math.floor(Math.random() * palette.length)];
    colors[i3]     = col.r;
    colors[i3 + 1] = col.g;
    colors[i3 + 2] = col.b;
  }

  const ptGeo = new THREE.BufferGeometry();
  ptGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  ptGeo.setAttribute('color',    new THREE.BufferAttribute(colors, 3));

  const ptMat = new THREE.PointsMaterial({
    size: 0.022,
    vertexColors: true,
    transparent: true,
    opacity: 0.78,
    sizeAttenuation: true,
  });

  const particles = new THREE.Points(ptGeo, ptMat);
  scene.add(particles);

  /* ---- Wireframe decorations ---- */
  const torus = new THREE.Mesh(
    new THREE.TorusGeometry(2.8, 0.55, 12, 48),
    new THREE.MeshBasicMaterial({ color: 0x5B7CFA, wireframe: true, transparent: true, opacity: 0.045 })
  );
  torus.position.set(4.5, -1.2, -6);
  scene.add(torus);

  const ico = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.5, 1),
    new THREE.MeshBasicMaterial({ color: 0xF2B84B, wireframe: true, transparent: true, opacity: 0.065 })
  );
  ico.position.set(-5, 1.8, -5);
  scene.add(ico);

  /* ---- Mouse ---- */
  const mouse  = { x: 0, y: 0 };
  const smooth = { x: 0, y: 0 };

  window.addEventListener('mousemove', e => {
    mouse.x =  (e.clientX / window.innerWidth  - 0.5) * 2;
    mouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;
  });

  /* ---- Resize ---- */
  window.addEventListener('resize', () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
  });

  /* ---- Animation loop ---- */
  let active = true;

  function animate() {
    if (!active) return;
    requestAnimationFrame(animate);

    const t = performance.now() * 0.001;

    smooth.x += (mouse.x - smooth.x) * 0.045;
    smooth.y += (mouse.y - smooth.y) * 0.045;

    particles.rotation.y = t * 0.04  + smooth.x * 0.28;
    particles.rotation.x = t * 0.024 + smooth.y * 0.13;

    torus.rotation.x = t * 0.11;
    torus.rotation.y = t * 0.08;

    ico.rotation.x = t * 0.17;
    ico.rotation.z = t * 0.12;

    renderer.render(scene, camera);
  }

  /* Pause when hero leaves viewport (save GPU) */
  new IntersectionObserver(entries => {
    entries.forEach(e => {
      active = e.isIntersecting;
      if (active) animate();
    });
  }).observe(hero);

  animate();
})();


/* ============================================================
   TYPED TEXT
   ============================================================ */
(function initTyped() {
  const el = document.getElementById('typed-text');
  if (!el) return;

  const phrases = [
    'role_target > Software Engineer',
    'role_target > Java Developer',
    'role_target > Full Stack (MERN)',
    'role_target > AI-Powered Systems',
    'role_target > SDE Opportunities',
  ];

  let pi = 0, ci = 0, del = false;

  function tick() {
    const phrase = phrases[pi];
    if (del) {
      ci--;
      el.textContent = phrase.slice(0, ci);
      if (ci === 0) {
        del = false;
        pi  = (pi + 1) % phrases.length;
        setTimeout(tick, 380);
        return;
      }
      setTimeout(tick, 34);
    } else {
      ci++;
      el.textContent = phrase.slice(0, ci);
      if (ci === phrase.length) {
        setTimeout(() => { del = true; tick(); }, 2300);
        return;
      }
      setTimeout(tick, 62);
    }
  }

  setTimeout(tick, 700);
})();


/* ============================================================
   GSAP SCROLL ANIMATIONS
   ============================================================ */
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);

  /* --- Hero entrance --- */
  gsap.fromTo('.hero-h1 .word',
    { y: 80, opacity: 0, rotateX: -55, transformPerspective: 1200 },
    {
      y: 0, opacity: 1, rotateX: 0, transformPerspective: 1200,
      duration: 1.0,
      stagger: 0.13,
      ease: 'power3.out',
      delay: 0.45,
    }
  );

  gsap.fromTo(['.hero-sub', '.hero-pitch', '.hero-actions'],
    { y: 32, opacity: 0 },
    {
      y: 0, opacity: 1,
      duration: 0.9,
      stagger: 0.14,
      ease: 'power2.out',
      delay: 0.95,
    }
  );

  gsap.fromTo('.stat-strip',
    { y: 22, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out', delay: 1.45 }
  );

  /* --- Count-up stats --- */
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count, 10);
    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      once: true,
      onEnter() {
        gsap.to({ val: 0 }, {
          val: target,
          duration: 1.9,
          ease: 'power2.out',
          onUpdate() {
            el.textContent = Math.round(this.targets()[0].val);
          },
          onComplete() {
            el.textContent = target;
          },
        });
      },
    });
  });

  /* --- Generic section reveals --- */
  gsap.utils.toArray('.gsap-reveal').forEach(el => {
    gsap.fromTo(el,
      { y: 60, opacity: 0 },
      {
        y: 0, opacity: 1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 83%',
          toggleActions: 'play none none none',
        },
      }
    );
  });

  /* --- Skills cards stagger --- */
  gsap.fromTo('.skill-block',
    { y: 44, opacity: 0, scale: 0.95 },
    {
      y: 0, opacity: 1, scale: 1,
      duration: 0.7,
      stagger: 0.10,
      ease: 'power2.out',
      scrollTrigger: { trigger: '.skills-grid', start: 'top 82%' },
    }
  );

  /* --- Tags pop in --- */
  gsap.fromTo('.tag',
    { scale: 0.65, opacity: 0 },
    {
      scale: 1, opacity: 1,
      duration: 0.38,
      stagger: 0.038,
      ease: 'back.out(2)',
      scrollTrigger: { trigger: '.skills-grid', start: 'top 74%' },
    }
  );

  /* --- Cert items slide in --- */
  gsap.fromTo('.cert-item',
    { x: 45, opacity: 0 },
    {
      x: 0, opacity: 1,
      duration: 0.6,
      stagger: 0.13,
      ease: 'power2.out',
      scrollTrigger: { trigger: '.cert-list', start: 'top 82%' },
    }
  );

  /* --- Education border line reveal --- */
  ScrollTrigger.create({
    trigger: '.edu-entry',
    start: 'top 76%',
    once: true,
    onEnter() {
      const entry = document.querySelector('.edu-entry');
      if (entry) entry.classList.add('line-in');
    },
  });
}


/* ============================================================
   CUSTOM CURSOR
   ============================================================ */
(function initCursor() {
  const dot  = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;
  if (window.matchMedia('(hover: none)').matches) return; // touch devices

  document.body.classList.add('custom-cursor');

  let mx = -200, my = -200;
  let rx = -200, ry = -200;

  window.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
  });

  function lerp(a, b, t) { return a + (b - a) * t; }

  (function loop() {
    dot.style.transform  = `translate(${mx - 4}px,${my - 4}px)`;
    rx = lerp(rx, mx, 0.12);
    ry = lerp(ry, my, 0.12);
    ring.style.transform = `translate(${rx - 20}px,${ry - 20}px)`;
    requestAnimationFrame(loop);
  })();

  document.querySelectorAll('a, button, .tilt-card, input, textarea').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hover'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
  });
})();


/* ============================================================
   3D CARD TILT
   ============================================================ */
document.querySelectorAll('.tilt-card').forEach(card => {
  /* Inject shine overlay */
  const shine = document.createElement('div');
  shine.className = 'card-shine';
  card.appendChild(shine);

  card.addEventListener('mousemove', e => {
    const r  = card.getBoundingClientRect();
    const x  = e.clientX - r.left;
    const y  = e.clientY - r.top;
    const cx = r.width  / 2;
    const cy = r.height / 2;

    const rotX = ((y - cy) / cy) * -9;
    const rotY = ((x - cx) / cx) *  9;

    card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(10px)`;
    shine.style.background =
      `radial-gradient(circle at ${(x / r.width) * 100}% ${(y / r.height) * 100}%,
        rgba(255,255,255,0.08) 0%, transparent 55%)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform   = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    shine.style.background = 'transparent';
  });
});


/* ============================================================
   SCROLL — HEADER & ACTIVE NAV
   ============================================================ */
const header   = document.getElementById('siteHeader');
const navLinks = document.querySelectorAll('[data-nav]');
const sections = document.querySelectorAll('main section[id]');

function onScroll() {
  header.classList.toggle('scrolled', window.scrollY > 8);

  let current = '';
  sections.forEach(sec => {
    const r = sec.getBoundingClientRect();
    if (r.top <= 120 && r.bottom >= 120) current = sec.id;
  });

  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* Mobile nav toggle */
const navToggle = document.getElementById('navToggle');
if (navToggle) {
  navToggle.addEventListener('click', () => header.classList.toggle('open'));
  navLinks.forEach(link => link.addEventListener('click', () => header.classList.remove('open')));
}
