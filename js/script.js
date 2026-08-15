'use strict';

/* ============================================================
   THREE.JS — HERO 3D PARTICLE SCENE (DESKTOP & MOBILE)
   ============================================================ */
(function initThree() {
  if (typeof THREE === 'undefined') return;

  const canvas = document.getElementById('hero-canvas');
  const hero   = document.querySelector('.hero');
  if (!canvas || !hero) return;

  function getViewport() {
    return {
      w: window.innerWidth,
      h: window.innerHeight,
      isMobile: window.innerWidth <= 720
    };
  }

  let vp = getViewport();

  /* Renderer */
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setSize(vp.w, vp.h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  /* Scene & camera */
  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, vp.w / vp.h, 0.1, 100);
  camera.position.z = vp.isMobile ? 7.5 : 6;

  /* ---- Particle cloud ---- */
  const COUNT     = vp.isMobile ? 2200 : 3200;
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
    const r     = 2.8 + Math.random() * 7.5;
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
    size: vp.isMobile ? 0.038 : 0.024,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    sizeAttenuation: true,
  });

  const particles = new THREE.Points(ptGeo, ptMat);
  scene.add(particles);

  /* ---- Wireframe 3D shapes ---- */
  const torus = new THREE.Mesh(
    new THREE.TorusGeometry(vp.isMobile ? 2.0 : 2.8, 0.5, 12, 48),
    new THREE.MeshBasicMaterial({ color: 0x5B7CFA, wireframe: true, transparent: true, opacity: 0.05 })
  );
  torus.position.set(vp.isMobile ? 1.5 : 4.5, -1.2, -6);
  scene.add(torus);

  const ico = new THREE.Mesh(
    new THREE.IcosahedronGeometry(vp.isMobile ? 1.2 : 1.6, 1),
    new THREE.MeshBasicMaterial({ color: 0xF2B84B, wireframe: true, transparent: true, opacity: 0.07 })
  );
  ico.position.set(vp.isMobile ? -2.2 : -5, 1.8, -5);
  scene.add(ico);

  /* ---- Interaction (Mouse, Touch & Gyroscope) ---- */
  const target = { x: 0, y: 0 };
  const smooth = { x: 0, y: 0 };

  // Desktop Mouse
  window.addEventListener('mousemove', e => {
    target.x =  (e.clientX / window.innerWidth  - 0.5) * 2;
    target.y = -(e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  // Mobile Touch Swipe
  window.addEventListener('touchmove', e => {
    if (e.touches.length > 0) {
      const touch = e.touches[0];
      target.x =  (touch.clientX / window.innerWidth  - 0.5) * 2.5;
      target.y = -(touch.clientY / window.innerHeight - 0.5) * 2.5;
    }
  }, { passive: true });

  // Mobile Gyroscope / Device Tilt
  if (window.DeviceOrientationEvent) {
    window.addEventListener('deviceorientation', e => {
      if (e.gamma !== null && e.beta !== null) {
        // gamma: left/right tilt [-90, 90]
        // beta: front/back tilt [-180, 180]
        target.x = (e.gamma / 45);
        target.y = ((e.beta - 45) / 45);
      }
    }, { passive: true });
  }

  /* ---- Resize ---- */
  window.addEventListener('resize', () => {
    vp = getViewport();
    renderer.setSize(vp.w, vp.h);
    camera.aspect = vp.w / vp.h;
    camera.position.z = vp.isMobile ? 7.5 : 6;
    camera.updateProjectionMatrix();
  });

  /* ---- Animation loop with organic floating motion ---- */
  let active = true;

  function animate() {
    if (!active) return;
    requestAnimationFrame(animate);

    const t = performance.now() * 0.001;

    smooth.x += (target.x - smooth.x) * 0.05;
    smooth.y += (target.y - smooth.y) * 0.05;

    // Continuous 3D rotation + mouse/touch tilt reaction
    particles.rotation.y = t * 0.05  + smooth.x * 0.32;
    particles.rotation.x = Math.sin(t * 0.3) * 0.12 + smooth.y * 0.18;
    particles.rotation.z = Math.cos(t * 0.2) * 0.05;

    torus.rotation.x = t * 0.14 + smooth.y * 0.2;
    torus.rotation.y = t * 0.10 + smooth.x * 0.2;

    ico.rotation.x = t * 0.19;
    ico.rotation.z = t * 0.15;

    renderer.render(scene, camera);
  }

  /* Pause when hero leaves viewport (save mobile battery & GPU) */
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
    { y: 70, opacity: 0, rotateX: -55, transformPerspective: 1200 },
    {
      y: 0, opacity: 1, rotateX: 0, transformPerspective: 1200,
      duration: 1.0,
      stagger: 0.12,
      ease: 'power3.out',
      delay: 0.4,
    }
  );

  gsap.fromTo(['.hero-sub', '.hero-pitch', '.hero-actions'],
    { y: 30, opacity: 0 },
    {
      y: 0, opacity: 1,
      duration: 0.9,
      stagger: 0.14,
      ease: 'power2.out',
      delay: 0.85,
    }
  );

  gsap.fromTo('.stat-strip',
    { y: 22, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out', delay: 1.35 }
  );

  /* --- Count-up stats --- */
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count, 10);
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter() {
        gsap.to({ val: 0 }, {
          val: target,
          duration: 1.8,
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
      { y: 50, opacity: 0 },
      {
        y: 0, opacity: 1,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  });

  /* --- Skills cards stagger --- */
  gsap.fromTo('.skill-block',
    { y: 40, opacity: 0, scale: 0.95 },
    {
      y: 0, opacity: 1, scale: 1,
      duration: 0.65,
      stagger: 0.08,
      ease: 'power2.out',
      scrollTrigger: { trigger: '.skills-grid', start: 'top 85%' },
    }
  );

  /* --- Tags pop in --- */
  gsap.fromTo('.tag',
    { scale: 0.7, opacity: 0 },
    {
      scale: 1, opacity: 1,
      duration: 0.35,
      stagger: 0.03,
      ease: 'back.out(2)',
      scrollTrigger: { trigger: '.skills-grid', start: 'top 80%' },
    }
  );

  /* --- Cert items slide in --- */
  gsap.fromTo('.cert-item',
    { x: 35, opacity: 0 },
    {
      x: 0, opacity: 1,
      duration: 0.55,
      stagger: 0.12,
      ease: 'power2.out',
      scrollTrigger: { trigger: '.cert-list', start: 'top 85%' },
    }
  );

  /* --- Education border line reveal --- */
  ScrollTrigger.create({
    trigger: '.edu-entry',
    start: 'top 80%',
    once: true,
    onEnter() {
      document.querySelectorAll('.edu-entry').forEach(entry => entry.classList.add('line-in'));
    },
  });
}


/* ============================================================
   CUSTOM CURSOR (DESKTOP ONLY)
   ============================================================ */
(function initCursor() {
  const dot  = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;
  if (window.matchMedia('(hover: none) or (max-width: 720px)').matches) {
    dot.style.display = 'none';
    ring.style.display = 'none';
    return;
  }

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
   3D CARD TILT (DESKTOP MOUSE + MOBILE TOUCH)
   ============================================================ */
document.querySelectorAll('.tilt-card').forEach(card => {
  const shine = document.createElement('div');
  shine.className = 'card-shine';
  card.appendChild(shine);

  function applyTilt(clientX, clientY) {
    const r  = card.getBoundingClientRect();
    const x  = clientX - r.left;
    const y  = clientY - r.top;
    const cx = r.width  / 2;
    const cy = r.height / 2;

    const rotX = ((y - cy) / cy) * -8;
    const rotY = ((x - cx) / cx) *  8;

    card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(8px)`;
    shine.style.background =
      `radial-gradient(circle at ${(x / r.width) * 100}% ${(y / r.height) * 100}%,
        rgba(255,255,255,0.08) 0%, transparent 55%)`;
  }

  function resetTilt() {
    card.style.transform   = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    shine.style.background = 'transparent';
  }

  // Mouse Move
  card.addEventListener('mousemove', e => applyTilt(e.clientX, e.clientY));
  card.addEventListener('mouseleave', resetTilt);

  // Mobile Touch
  card.addEventListener('touchmove', e => {
    if (e.touches.length > 0) {
      applyTilt(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });

  card.addEventListener('touchend', () => setTimeout(resetTilt, 400));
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
