/* ==========================================================================
   SCHOOLIVERSE | Interactive Storybook Web Engine (Offline-Ready)
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- 1. MAGICAL PRELOADER ---------- */
  (function initPreloader() {
    const pre = document.getElementById('preloader');
    const fill = document.getElementById('preFill');
    const pct = document.getElementById('prePct');
    let p = 0;
    const iv = setInterval(() => {
      p = Math.min(100, p + 20);
      if (fill) fill.style.width = p + '%';
      if (pct) pct.textContent = p + '%';
      if (p >= 100) {
        clearInterval(iv);
        setTimeout(() => pre && pre.classList.add('done'), 260);
      }
    }, 95);
  })();

  /* ---------- 2. DUAL-STATE HEADER, BACK-TO-TOP & SCROLLSPY ---------- */
  const header = document.getElementById('scHeader');
  const toTopBtn = document.getElementById('toTopBtn');
  const navLinks = [...document.querySelectorAll('.sc-nav-link')];
  const drawerLinks = [...document.querySelectorAll('.sc-drawer-link')];
  const spySections = ['home', 'characters', 'map', 'news', 'media']
    .map(id => document.getElementById(id))
    .filter(Boolean);

  function onScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-compact', y > 70);
    if (toTopBtn) toTopBtn.classList.toggle('show', y > 480);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTopBtn) {
    toTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  function setActiveNav(id) {
    navLinks.forEach(a => a.classList.toggle('active', a.dataset.section === id));
    drawerLinks.forEach(a => a.classList.toggle('active', a.dataset.section === id));
  }

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) setActiveNav(en.target.id);
      });
    }, { rootMargin: '-32% 0px -56% 0px' });
    spySections.forEach(sec => obs.observe(sec));
  }

  /* ---------- 3. MOBILE DRAWER & MODAL SCROLL LOCK ---------- */
  const mobMenuBtn = document.getElementById('mobMenuBtn');
  const mobCloseBtn = document.getElementById('mobCloseBtn');
  const scDrawer = document.getElementById('scDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');

  function syncBodyLock() {
    const anyModal = !!document.querySelector('.sc-modal.open');
    const drawerOpen = !!(scDrawer && scDrawer.classList.contains('open'));
    document.body.classList.toggle('no-scroll', anyModal || drawerOpen);
  }

  function openDrawer() {
    if (!scDrawer) return;
    scDrawer.classList.add('open');
    drawerBackdrop.classList.add('open');
    scDrawer.setAttribute('aria-hidden', 'false');
    mobMenuBtn.setAttribute('aria-expanded', 'true');
    syncBodyLock();
  }
  function closeDrawer() {
    if (!scDrawer) return;
    scDrawer.classList.remove('open');
    drawerBackdrop.classList.remove('open');
    scDrawer.setAttribute('aria-hidden', 'true');
    mobMenuBtn.setAttribute('aria-expanded', 'false');
    syncBodyLock();
  }
  if (mobMenuBtn) mobMenuBtn.addEventListener('click', openDrawer);
  if (mobCloseBtn) mobCloseBtn.addEventListener('click', closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);
  drawerLinks.forEach(a => a.addEventListener('click', closeDrawer));

  function openModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.add('open');
    m.setAttribute('aria-hidden', 'false');
    syncBodyLock();
  }
  function closeAllModals() {
    document.querySelectorAll('.sc-modal.open').forEach(m => {
      m.classList.remove('open');
      m.setAttribute('aria-hidden', 'true');
    });
    syncBodyLock();
  }
  document.querySelectorAll('[data-close-modal]').forEach(btn => btn.addEventListener('click', closeAllModals));
  document.querySelectorAll('.sc-modal').forEach(m => {
    m.addEventListener('click', (e) => { if (e.target === m) closeAllModals(); });
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeAllModals(); closeDrawer(); }
  });

  // Download / Pre-Register Modal triggers
  const dlNote = document.getElementById('dlNote');
  document.querySelectorAll('#openDownloadBtn, #drawerDownloadBtn, [data-open-dl]').forEach(el => {
    el.addEventListener('click', () => {
      closeDrawer();
      if (dlNote) dlNote.textContent = '';
      openModal('downloadModal');
    });
  });
  document.querySelectorAll('[data-fake-dl]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (dlNote) dlNote.textContent = `✨ Đã ghi nhận quan tâm bản ${btn.dataset.fakeDl}! Hẹn gặp bạn ngày 26/12/2026.`;
    });
  });

  /* ---------- 4. LIVE COUNTDOWN TO 26/12/2026 06:00 ---------- */
  (function initCountdown() {
    const target = new Date('2026-12-26T06:00:00+07:00').getTime();
    const dEl = document.getElementById('cdDays');
    const hEl = document.getElementById('cdHours');
    const mEl = document.getElementById('cdMins');
    const sEl = document.getElementById('cdSecs');
    function tick() {
      const diff = Math.max(0, target - Date.now());
      const days = Math.floor(diff / 86400000);
      const hrs = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);
      if (dEl) dEl.textContent = String(days).padStart(2, '0');
      if (hEl) hEl.textContent = String(hrs).padStart(2, '0');
      if (mEl) mEl.textContent = String(mins).padStart(2, '0');
      if (sEl) sEl.textContent = String(secs).padStart(2, '0');
    }
    tick();
    setInterval(tick, 1000);
  })();

  /* ---------- 5. CHARACTER SHOWCASE (3 Cards + Starry Spotlight + Auto-Cycle) ---------- */
  const CHAR_ORDER = ['minhtam', 'trivien', 'hadan'];
  const CHARS = {
    minhtam: {
      name: 'Minh Tâm',
      role: 'Học sinh',
      roleCls: 'student',
      subtitle: 'Cô nàng họa sĩ mơ mộng · Yêu mỹ thuật & sáng tạo',
      bio: 'Cô bạn yêu mỹ thuật, luôn có hàng tá ý tưởng và cuốn sổ đầy hình vẽ. Từ những góc sân trường rợp nắng cho đến bầu trời sao lấp lánh, Minh Tâm luôn biết cách biến mọi khoảnh khắc bình thường thành những trang tranh đầy màu sắc.',
      quote: '“Mỗi trang sách mở ra là một thế giới mới — cùng mình tô màu cho cả ngôi trường nhé!”',
      tags: ['🎨 Hội họa & phác thảo', '📒 Sổ tay ý tưởng', '🎒 Túi đeo xanh'],
      hero: 'assets/char_mt_hero.png',
      scene: 'assets/bg_hero_cosmic.webp',
      standee: 'assets/promo_standee_mt.jpg',
      standeeTitle: 'Standee Chính Thức · Minh Tâm'
    },
    trivien: {
      name: 'Trí Viễn',
      role: 'Học sinh',
      roleCls: 'student',
      subtitle: 'Nhà thiên văn học nhí · Giỏi giải đố & nhiệt tình',
      bio: 'Cậu bạn mê thiên văn, giỏi giải đố và lúc nào cũng sẵn sàng giúp đỡ bạn bè. Chiếc kính thiên văn màu xanh là người bạn đồng hành không thể thiếu của Trí Viễn mỗi khi lên Đài Thiên Văn ngắm sao và giải mã các bí ẩn trong trường.',
      quote: '“Nếu có câu đố nào làm khó cậu, cứ đưa đây — để Trí Viễn và những vì sao giúp một tay!”',
      tags: ['🔭 Kính thiên văn', '🧩 Giải đố logic', '⭐ Quan sát chòm sao'],
      hero: 'assets/char_tv_hero.png?v=4',
      scene: 'assets/scene_tv_astro.jpg?v=3',
      standee: 'assets/promo_standee_tv.jpg',
      standeeTitle: 'Standee Chính Thức · Trí Viễn'
    },
    hadan: {
      name: 'Hà Đan',
      role: 'Giáo viên',
      roleCls: 'teacher',
      subtitle: 'Cô giáo chủ nhiệm dịu dàng · Truyền cảm hứng học tập',
      bio: 'Cô giáo chủ nhiệm dịu dàng, luôn biến những bài học khó thành trò chơi vui nhộn. Với nụ cười ấm áp và cuốn sổ giáo án luôn kề bên, cô Hà Đan đồng hành cùng học sinh khám phá thử thách đồng đội khắp Schooliverse.',
      quote: '“Học tập không hề khô khan đâu nhé — thử mở cuốn sách phép xem hôm nay có mini-game gì nào!”',
      tags: ['📚 Sổ giáo án', '🎮 Mini-game học đường', '🌸 Dịu dàng & tận tâm'],
      hero: 'assets/char_ht_hero.png',
      scene: 'assets/scene_ht_class.jpg',
      standee: 'assets/promo_standee_ht.jpg',
      standeeTitle: 'Standee Chính Thức · Hà Đan'
    }
  };

  let curCharIdx = 0;
  let charTimer = null;
  let charPaused = false;

  function applyCharacter(key, animate = true) {
    const c = CHARS[key];
    if (!c) return;
    curCharIdx = CHAR_ORDER.indexOf(key);

    document.querySelectorAll('.char-card[data-char]').forEach(el => {
      el.classList.toggle('active', el.dataset.char === key);
    });
    document.querySelectorAll('.cs-av[data-char]').forEach(el => {
      el.classList.toggle('active', el.dataset.char === key);
    });

    const heroEl = document.getElementById('csHeroArt');
    const fill = () => {
      document.getElementById('csName').textContent = c.name;
      const roleEl = document.getElementById('csRole');
      roleEl.textContent = c.role;
      roleEl.className = 'role-pill ' + c.roleCls;
      document.getElementById('csSubtitle').textContent = c.subtitle;
      document.getElementById('csBio').textContent = c.bio;
      document.getElementById('csQuote').textContent = c.quote;
      document.getElementById('csTags').innerHTML = c.tags.map(t => `<span class="cs-tag">${t}</span>`).join('');
      document.getElementById('csSceneBg').src = c.scene;
      heroEl.src = c.hero;
      heroEl.alt = c.name + ' 3D';
      heroEl.classList.remove('switching');
    };

    if (!animate) {
      fill();
    } else {
      heroEl.classList.add('switching');
      setTimeout(fill, 190);
    }
  }

  function resetCharTimer() {
    if (charTimer) clearInterval(charTimer);
    charTimer = setInterval(() => {
      if (charPaused) return;
      applyCharacter(CHAR_ORDER[(curCharIdx + 1) % CHAR_ORDER.length], true);
    }, 6800);
  }

  document.querySelectorAll('.char-card[data-char], .cs-av[data-char]').forEach(btn => {
    btn.addEventListener('click', () => {
      applyCharacter(btn.dataset.char, true);
      resetCharTimer();
    });
  });
  document.getElementById('charPrev').addEventListener('click', () => {
    applyCharacter(CHAR_ORDER[(curCharIdx - 1 + CHAR_ORDER.length) % CHAR_ORDER.length], true);
    resetCharTimer();
  });
  document.getElementById('charNext').addEventListener('click', () => {
    applyCharacter(CHAR_ORDER[(curCharIdx + 1) % CHAR_ORDER.length], true);
    resetCharTimer();
  });
  document.getElementById('viewStandeeBtn').addEventListener('click', () => {
    const c = CHARS[CHAR_ORDER[curCharIdx]];
    openLightbox(c.standee, c.standeeTitle);
  });

  const charSpot = document.getElementById('charSpotlight');
  if (charSpot) {
    charSpot.addEventListener('mouseenter', () => { charPaused = true; });
    charSpot.addEventListener('mouseleave', () => { charPaused = false; });
  }
  applyCharacter('minhtam', false);
  resetCharTimer();

  /* ---------- 6. INTERACTIVE BOOK MAP + 6-ZONE EXPLORER CAROUSEL ---------- */
  const ZONES = [
    {
      num: '01',
      title: 'Trường học - Quảng trường trung tâm',
      desc: 'Nơi bắt đầu hành trình khám phá và gắn kết. Trung tâm học đường với tòa nhà xanh ngọc, ký túc xá cam ấm và quảng trường tổ chức các sự kiện cùng cô Hà Đan.',
      tags: ['🏫 Tòa học trung tâm', '🤝 Nhiệm vụ đồng đội', '🎉 Sự kiện trường'],
      img: 'assets/zone_02_plaza.jpg'
    },
    {
      num: '02',
      title: 'Phố học đường & Ký túc xá',
      desc: 'Những con phố rợp nắng nối liền lớp học, nhà ăn và khu ký túc xá sầm uất — nơi bạn có thể trò chuyện, giao lưu và tùy chỉnh phong cách mỗi ngày.',
      tags: ['🚶 Dạo phố tự do', '🏠 Khu ký túc xá', '💬 Giao lưu bạn bè'],
      img: 'assets/zone_04_canyon.jpg'
    },
    {
      num: '03',
      title: 'Đài thiên văn & Vách đá',
      desc: 'Nằm trên đỉnh vách đá vàng rực, Đài Thiên Văn mái vòm xanh là điểm hẹn yêu thích của Trí Viễn để giải đố chòm sao và ngắm toàn cảnh hòn đảo.',
      tags: ['🔭 Ngắm sao 3D', '🧩 Mini-game giải đố', '⛰️ Vách đá cao'],
      img: 'assets/zone_03_harbor.jpg'
    },
    {
      num: '04',
      title: 'Khu vui chơi - Xưởng Container',
      desc: 'Góc thư giãn rực rỡ, năng động giải trí và giao lưu sau giờ học với các nhà vòm xanh dương và dãy container đầy màu sắc để chạy nhảy, trốn tìm.',
      tags: ['🎪 Mê cung màu sắc', '🏃 Mini-game vận động', '🎨 Chụp ảnh check-in'],
      img: 'assets/zone_01_beach.jpg'
    },
    {
      num: '05',
      title: 'Sân trường & Góc mỹ thuật',
      desc: 'Khoảng sân xanh mát có bảng tin triển lãm và sân khấu ngoài trời — nơi Minh Tâm thường phác thảo ý tưởng mới và treo tranh cùng cả lớp.',
      tags: ['🌳 Bãi cỏ xanh', '🖼️ Bảng tin triển lãm', '✨ Thư giãn cùng lớp'],
      img: 'assets/zone_05_courtyard.jpg'
    },
    {
      num: '06',
      title: 'Bến cảng & Hải đăng ven biển',
      desc: 'Giáp biển xanh ngọc trong vắt là khu bến cảng container rực rỡ và ngọn hải đăng canh giữ bình minh cho toàn bộ thế giới Schooliverse.',
      tags: ['🌊 Biển xanh ngọc', '🗼 Ngọn hải đăng', '🚢 Khu cảng 3D'],
      img: 'assets/zone_06_playground.jpg'
    }
  ];

  const zoneTrack = document.getElementById('zoneTrack');
  const zoneDots = document.getElementById('zoneDots');
  zoneTrack.innerHTML = ZONES.map(z => `<img class="zone-slide" src="${z.img}" alt="${z.title}" loading="lazy" />`).join('');
  zoneDots.innerHTML = ZONES.map((_, i) => `<button class="zone-dot${i === 0 ? ' active' : ''}" type="button" data-zi="${i}" aria-label="Khu vực ${i + 1}">${i + 1}</button>`).join('');

  let curZone = 0;
  function setZone(i, scrollToCarousel = false) {
    curZone = (i + ZONES.length) % ZONES.length;
    const z = ZONES[curZone];
    zoneTrack.style.transform = `translate3d(-${curZone * 100}%, 0, 0)`;
    document.getElementById('zoneTitle').textContent = z.title;
    document.getElementById('zoneNumPill').textContent = `KHU VỰC ${z.num} / 0${ZONES.length}`;
    document.getElementById('zoneDesc').textContent = z.desc;
    document.getElementById('zoneTags').innerHTML = z.tags.map(t => `<span class="zone-tag">${t}</span>`).join('');
    document.querySelectorAll('.zone-dot').forEach((d, idx) => d.classList.toggle('active', idx === curZone));
    document.querySelectorAll('.map-pin').forEach(p => {
      p.classList.toggle('active', Number(p.dataset.zone) === curZone);
    });
    const quick = document.getElementById('mapQuickPill');
    if (quick) {
      quick.innerHTML = `<strong>#${z.num} · ${z.title}</strong><span>${z.desc}</span>`;
    }
    if (scrollToCarousel) {
      document.getElementById('zones').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
  setZone(0);

  document.getElementById('zonePrev').addEventListener('click', () => setZone(curZone - 1));
  document.getElementById('zoneNext').addEventListener('click', () => setZone(curZone + 1));
  const zonePrevMob = document.getElementById('zonePrevMob');
  const zoneNextMob = document.getElementById('zoneNextMob');
  if (zonePrevMob) zonePrevMob.addEventListener('click', () => setZone(curZone - 1));
  if (zoneNextMob) zoneNextMob.addEventListener('click', () => setZone(curZone + 1));
  document.querySelectorAll('.zone-dot').forEach(d => d.addEventListener('click', () => setZone(Number(d.dataset.zi))));
  document.querySelectorAll('.map-pin').forEach(p => {
    p.addEventListener('click', () => setZone(Number(p.dataset.zone), true));
  });
  document.getElementById('zoneZoomBtn').addEventListener('click', () => {
    const z = ZONES[curZone];
    openLightbox(z.img, `Khu vực ${z.num} · ${z.title}`);
  });

  // Touch swipe on Zone Explorer image
  const zoneFrame = document.getElementById('zoneFrame');
  let zTouchX = 0;
  zoneFrame.addEventListener('touchstart', (e) => { zTouchX = e.touches[0].clientX; }, { passive: true });
  zoneFrame.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - zTouchX;
    if (Math.abs(dx) > 38) setZone(curZone + (dx < 0 ? 1 : -1));
  });

  // Toggle Open Book Map vs Full Island 3D
  const modeBookBtn = document.getElementById('modeBookBtn');
  const modeIslandBtn = document.getElementById('modeIslandBtn');
  const mapStageImg = document.getElementById('mapStageImg');
  const bookPins = document.getElementById('bookPins');
  modeBookBtn.addEventListener('click', () => {
    modeBookBtn.classList.add('active');
    modeIslandBtn.classList.remove('active');
    mapStageImg.src = 'assets/map_book.webp';
    bookPins.classList.remove('hidden');
  });
  modeIslandBtn.addEventListener('click', () => {
    modeIslandBtn.classList.add('active');
    modeBookBtn.classList.remove('active');
    mapStageImg.src = 'assets/map_island.webp';
    bookPins.classList.add('hidden');
  });

  /* ---------- 7. NEWS SECTION (Slider + Filterable Feed) ---------- */
  const NEWS_SLIDES = [
    {
      title: 'Ra mắt chính thức Schooliverse · 26/12/2026 (06:00)',
      img: 'assets/promo_keyvisual.jpg',
      tag: 'Sự kiện',
      body: [
        'Tựa game hành động – nhập vai 3D chibi học đường Schooliverse sẽ chính thức mở cửa đón người chơi vào lúc 06:00 ngày 26/12/2026.',
        'Đồ án được thực hiện bởi nhóm sinh viên lớp GD21301 (FPT Polytechnic) dưới sự hướng dẫn của GV Hoàng Bảo Ngọc.'
      ]
    },
    {
      title: 'Spotlight: Trí Viễn & Đài Thiên Văn dưới bầu trời sao',
      img: 'assets/promo_banner_tv.jpg',
      contain: true,
      tag: 'Nhân vật',
      body: [
        'Gặp gỡ cậu bạn mê thiên văn Trí Viễn tại khu vực Đài Thiên Văn mái vòm xanh.',
        'Người chơi sẽ cùng Trí Viễn giải các câu đố chòm sao và khám phá bí mật ẩn giấu trên đỉnh vách đá.'
      ]
    },
    {
      title: 'Ra mắt bản đồ 3D 6 khu vực trong cuốn sách phép',
      img: 'assets/zone_02_plaza.jpg',
      tag: 'Bản đồ',
      body: [
        'Toàn bộ hòn đảo trường học Schooliverse gồm 6 khu vực liên thông: Quảng trường trung tâm, Phố học đường, Đài thiên văn, Khu vui chơi Container, Sân trường và Bến cảng hải đăng.'
      ]
    }
  ];

  const NEWS_ITEMS = {
    latest: [
      { cat: 'Sự kiện', title: 'Ấn định ngày ra mắt chính thức Schooliverse: 26/12/2026 · 06:00', date: '20/12', slide: 0 },
      { cat: 'Nhân vật', title: 'Ra mắt bộ 3 Standee Minh Tâm, Trí Viễn & Cô giáo Hà Đan', date: '19/12', slide: 1 },
      { cat: 'Bản đồ', title: 'Mở bản đồ tương tác sách phép với 6 khu vực 3D chibi', date: '18/12', slide: 2 },
      { cat: 'Sự kiện', title: 'Công bố bộ quà tặng & nhận diện thương hiệu lớp GD21301', date: '16/12', slide: 0 }
    ],
    event: [
      { cat: 'Sự kiện', title: 'Đếm ngược khai giảng Schooliverse ngày 26/12/2026', date: '20/12', slide: 0 },
      { cat: 'Sự kiện', title: 'Công bố bộ quà tặng: bình nước, quạt, bookmark & móc khóa', date: '16/12', slide: 0 }
    ],
    character: [
      { cat: 'Nhân vật', title: 'Hồ sơ Trí Viễn: Cậu bạn mê thiên văn và giải đố', date: '19/12', slide: 1 },
      { cat: 'Nhân vật', title: 'Hồ sơ Minh Tâm: Cô bạn yêu mỹ thuật với cuốn sổ ý tưởng', date: '18/12', slide: 0 },
      { cat: 'Nhân vật', title: 'Hồ sơ cô giáo Hà Đan: Người truyền lửa cho cả lớp', date: '17/12', slide: 0 }
    ],
    map: [
      { cat: 'Bản đồ', title: 'Tham quan Quảng trường & Trường học trung tâm', date: '18/12', slide: 2 },
      { cat: 'Bản đồ', title: 'Khám phá Bến cảng, Hải đăng & Mê cung Container', date: '15/12', slide: 2 }
    ]
  };

  const newsTrack = document.getElementById('newsSliderTrack');
  const newsDots = document.getElementById('newsDots');
  newsTrack.innerHTML = NEWS_SLIDES.map((s, i) => `<img class="news-slide${s.contain ? ' contain-slide' : ''}" src="${s.img}" alt="${s.title}" data-ns="${i}" />`).join('');
  newsDots.innerHTML = NEWS_SLIDES.map((_, i) => `<button class="news-dot${i === 0 ? ' active' : ''}" type="button" data-nd="${i}" aria-label="Tin ${i + 1}"></button>`).join('');

  let curNews = 0;
  let newsTimer = null;
  function setNews(i) {
    curNews = (i + NEWS_SLIDES.length) % NEWS_SLIDES.length;
    newsTrack.style.transform = `translate3d(-${curNews * 100}%, 0, 0)`;
    document.getElementById('newsSlideTitle').textContent = NEWS_SLIDES[curNews].title;
    document.querySelectorAll('.news-dot').forEach((d, idx) => d.classList.toggle('active', idx === curNews));
  }
  function resetNewsTimer() {
    if (newsTimer) clearInterval(newsTimer);
    newsTimer = setInterval(() => setNews(curNews + 1), 5200);
  }
  document.getElementById('newsPrev').addEventListener('click', () => { setNews(curNews - 1); resetNewsTimer(); });
  document.getElementById('newsNext').addEventListener('click', () => { setNews(curNews + 1); resetNewsTimer(); });
  document.querySelectorAll('.news-dot').forEach(d => d.addEventListener('click', () => { setNews(Number(d.dataset.nd)); resetNewsTimer(); }));
  newsTrack.querySelectorAll('.news-slide').forEach(img => img.addEventListener('click', () => {
    const s = NEWS_SLIDES[Number(img.dataset.ns)];
    openReader(s.tag, s.title, s.img, s.body);
  }));
  resetNewsTimer();

  function renderNewsList(cat) {
    const box = document.getElementById('newsList');
    box.innerHTML = (NEWS_ITEMS[cat] || NEWS_ITEMS.latest).map(r => `
      <div class="news-row" data-slide="${r.slide}">
        <div class="news-row-left">
          <span class="news-cat-pill">${r.cat}</span>
          <span class="news-row-title">${r.title}</span>
        </div>
        <span class="news-row-date">${r.date}</span>
      </div>
    `).join('');
    box.querySelectorAll('.news-row').forEach(el => {
      el.addEventListener('click', () => {
        const s = NEWS_SLIDES[Number(el.dataset.slide)] || NEWS_SLIDES[0];
        setNews(Number(el.dataset.slide) || 0);
        openReader(el.querySelector('.news-cat-pill').textContent, el.querySelector('.news-row-title').textContent, s.img, s.body);
      });
    });
  }
  renderNewsList('latest');
  document.querySelectorAll('.news-tab').forEach(t => {
    t.addEventListener('click', () => {
      document.querySelectorAll('.news-tab').forEach(x => x.classList.toggle('active', x === t));
      renderNewsList(t.dataset.ncat);
    });
  });

  function openReader(tag, title, img, paragraphs) {
    document.getElementById('readerTag').textContent = tag;
    document.getElementById('readerTitle').textContent = title;
    const rImg = document.getElementById('readerImg');
    if (img) { rImg.src = img; rImg.style.display = 'block'; } else { rImg.style.display = 'none'; }
    document.getElementById('readerBody').innerHTML = paragraphs.map(p => `<p>${p}</p>`).join('');
    openModal('readerModal');
  }

  document.getElementById('newsMoreBtn').addEventListener('click', () => {
    openReader('DỰ ÁN GD21301', 'Giới thiệu dự án Game 3D – SCHOOLIVERSE', 'assets/promo_keyvisual.jpg', [
      'Bước vào thế giới học đường đầy sắc màu với tựa game hành động – nhập vai phong cách 3D chibi dễ thương! Hóa thân thành những cô cậu học trò tinh nghịch, tự do khám phá trường học, tùy chỉnh nhân vật, tham gia mini-game và chinh phục những thử thách đồng đội thú vị.',
      'Bộ màu thương hiệu: Vàng #FEDA50 (tươi sáng, ham học hỏi) · Hồng #F16687 (gần gũi, đáng yêu) · Tím #6658A6 (chiều sâu, tò mò) · Xanh ngọc #6AC9C8 (khám phá, trưởng thành).',
      'FPT Polytechnic · Lớp GD21301 · GV: Hoàng Bảo Ngọc · Nhóm: Nguyễn Thị Khánh Ly, Bùi Thị Phương Anh, Nguyễn Thị Lan Anh, Lưu Quý Duy, Phạm Thị Ngọc Châu.'
    ]);
  });

  /* ---------- 8. MEDIA / PROMO SHOWCASE + LIGHTBOX ---------- */
  const MEDIA = [
    { group: 'key', title: 'Key Visual Tổng', badge: 'KEY VISUAL', img: 'assets/promo_keyvisual.jpg' },
    { group: 'key', title: 'Banner Trí Viễn', badge: 'BANNER', img: 'assets/promo_banner_tv.jpg' },
    { group: 'key', title: 'Poster Chính Thức', badge: 'POSTER', img: 'assets/promo_poster.jpg' },
    { group: 'standee', title: 'Standee · Minh Tâm', badge: 'STANDEE', img: 'assets/promo_standee_mt.jpg' },
    { group: 'standee', title: 'Standee · Trí Viễn', badge: 'STANDEE', img: 'assets/promo_standee_tv.jpg' },
    { group: 'standee', title: 'Standee · Hà Đan', badge: 'STANDEE', img: 'assets/promo_standee_ht.jpg' }
  ];

  function openLightbox(src, title) {
    document.getElementById('lbImg').src = src;
    document.getElementById('lbTitle').textContent = title;
    document.getElementById('lbDl').href = src;
    openModal('lightboxModal');
  }

  function renderMedia(tab) {
    const grid = document.getElementById('mediaGrid');
    const items = tab === 'all' ? MEDIA : MEDIA.filter(m => m.group === tab);
    grid.innerHTML = items.map(m => `
      <div class="media-card" data-img="${m.img}" data-title="${m.title}">
        <div class="media-card-img"><img src="${m.img}" alt="${m.title}" loading="lazy" /></div>
        <div class="media-card-cap"><span>${m.title}</span><span>${m.badge}</span></div>
      </div>
    `).join('');
    grid.querySelectorAll('.media-card').forEach(c => {
      c.addEventListener('click', () => openLightbox(c.dataset.img, c.dataset.title));
    });
  }
  renderMedia('all');
  document.querySelectorAll('.media-tab').forEach(t => {
    t.addEventListener('click', () => {
      document.querySelectorAll('.media-tab').forEach(x => x.classList.toggle('active', x === t));
      renderMedia(t.dataset.mtab);
    });
  });

  /* ---------- 9. FOOTER FORM & INFO LINKS ---------- */
  document.getElementById('subForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = document.getElementById('subEmail');
    const msg = document.getElementById('subMsg');
    const v = (inp.value || '').trim();
    if (!v || !v.includes('@')) {
      msg.textContent = 'Bạn nhập giúp một địa chỉ email hợp lệ nhé!';
      return;
    }
    msg.textContent = `💌 Cảm ơn bạn! Đã lưu email ${v} để nhận thông báo ra mắt 26/12/2026.`;
    inp.value = '';
  });

  const INFO_PAGES = {
    terms: ['Điều khoản sử dụng', ['Trang web này được xây dựng cho mục đích trưng bày và giới thiệu đồ án sinh viên Game 3D – SCHOOLIVERSE (FPT Polytechnic GD21301).']],
    privacy: ['Chính sách bảo mật', ['Biểu mẫu email đăng ký nhận tin trên bản trình diễn chỉ lưu tạm thời trên giao diện trình duyệt và không gửi ra máy chủ bên ngoài.']],
    about: ['Về Schooliverse', ['Schooliverse là tựa game hành động – nhập vai phong cách 3D chibi học đường, nơi bạn đồng hành cùng Minh Tâm, Trí Viễn và cô giáo Hà Đan khám phá hòn đảo trường học 6 khu vực.', 'Lớp: GD21301 · GV: Hoàng Bảo Ngọc · Nhóm: Nguyễn Thị Khánh Ly, Bùi Thị Phương Anh, Nguyễn Thị Lan Anh, Lưu Quý Duy, Phạm Thị Ngọc Châu.']],
    contact: ['Liên hệ Chúng tôi', ['Mọi góp ý hoặc trao đổi về đồ án xin liên hệ nhóm sinh viên lớp GD21301 — FPT Polytechnic.']]
  };
  document.querySelectorAll('[data-info]').forEach(btn => {
    btn.addEventListener('click', () => {
      const [title, paras] = INFO_PAGES[btn.dataset.info] || INFO_PAGES.about;
      openReader('THÔNG TIN', title, '', paras);
    });
  });

  /* ---------- 10. COZY MUSIC-BOX BGM ---------- */
  const bgmAudio = document.getElementById('bgmAudio');
  const bgmBtn = document.getElementById('bgmBtn');
  const bgmToast = document.getElementById('bgmToast');
  let bgmOn = false;

  function setBgm(on) {
    bgmOn = on;
    if (on) {
      bgmAudio.volume = 0.48;
      bgmAudio.play().catch(() => {
        bgmOn = false;
        bgmBtn.classList.remove('playing');
      });
      bgmBtn.classList.add('playing');
      bgmToast.classList.add('hide');
    } else {
      bgmAudio.pause();
      bgmBtn.classList.remove('playing');
    }
  }
  bgmBtn.addEventListener('click', () => setBgm(!bgmOn));
  bgmToast.addEventListener('click', () => setBgm(true));
  setTimeout(() => bgmToast.classList.add('hide'), 8500);
})();
