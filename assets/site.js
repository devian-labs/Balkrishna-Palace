/* ══════════════════════════════════════════════════════════════════════════
   The Balkrishna Palace — shared behaviour
   Plain browser JS, no build step. Loaded by index.html and rooms/*.html;
   every block below no-ops on pages that lack the markup it drives.
   ══════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ── Icons ─────────────────────────────────────────────────────────── */
  if (window.lucide) lucide.createIcons();

  /* ── Scroll reveal ───────────────────────────────────────────────────
     AOS starts every [data-aos] element at opacity 0 and reveals it on
     scroll. With once:true that is a one-way door: if its throttled scroll
     handler never evaluates an element while it is in view — a fast flick,
     an anchor jump, or a lazily-loaded image shifting the offsets AOS cached
     at init — the element stays invisible for good. Content must not depend
     on an animation firing, so sweep up anything the reader has already
     scrolled past.                                                          */
  if (window.AOS) {
    AOS.init({ duration: 800, once: true, offset: 70, easing: 'ease-out-cubic' });

    var settle = function () {
      AOS.refresh();
      var fold = window.scrollY + window.innerHeight;
      document.querySelectorAll('[data-aos]:not(.aos-animate)').forEach(function (el) {
        var top = el.getBoundingClientRect().top + window.scrollY;
        if (top < fold) el.classList.add('aos-animate');
      });
    };

    var settleTimer;
    var scheduleSettle = function () {
      clearTimeout(settleTimer);
      settleTimer = setTimeout(settle, 250);
    };

    window.addEventListener('load', function () { settle(); setTimeout(settle, 1200); });
    window.addEventListener('scroll', scheduleSettle, { passive: true });
    window.addEventListener('resize', scheduleSettle, { passive: true });
  }

  /* ── Navbar background on scroll ───────────────────────────────────── */
  var navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      navbar.classList.toggle('nav-scrolled', window.scrollY > 50);
    }, { passive: true });
  }

  /* ── Mobile menu ───────────────────────────────────────────────────── */
  var menuToggle = document.getElementById('menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');
  var menuIconEl = document.getElementById('menu-icon-svg');

  function closeMob() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove('open');
    if (menuIconEl) {
      menuIconEl.setAttribute('data-lucide', 'menu');
      if (window.lucide) lucide.createIcons();
    }
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      var open = mobileMenu.classList.toggle('open');
      if (menuIconEl) {
        menuIconEl.setAttribute('data-lucide', open ? 'x' : 'menu');
        if (window.lucide) lucide.createIcons();
      }
    });
    mobileMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMob);
    });
  }

  /* ── Smooth scroll, offset for the fixed navbar ────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var href = a.getAttribute('href');
      if (href === '#') return;
      var tgt = document.querySelector(href);
      if (!tgt) return;
      e.preventDefault();
      window.scrollTo({ top: tgt.offsetTop - 76, behavior: 'smooth' });
    });
  });

  /* ── Testimonial carousel ──────────────────────────────────────────── */
  if (window.Swiper && document.querySelector('.testimonialSwiper')) {
    new Swiper('.testimonialSwiper', {
      slidesPerView: 1,
      spaceBetween: 24,
      loop: true,
      autoplay: { delay: 5500, disableOnInteraction: false },
      pagination: { el: '.swiper-pagination', clickable: true },
      breakpoints: {
        768:  { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      },
    });
  }

  /* ── Lightbox ───────────────────────────────────────────────────────
     Driven off the markup rather than a hardcoded list, so the gallery and
     a room's photo strip can share one viewer. Any element carrying
     data-lb-src joins the sequence named by its data-lb-group.            */
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lightbox-img');

  if (lb && lbImg) {
    var groups = {};
    var active = [];
    var cursor = 0;

    document.querySelectorAll('[data-lb-src]').forEach(function (el) {
      var name = el.getAttribute('data-lb-group') || 'default';
      if (!groups[name]) groups[name] = [];
      var i = groups[name].length;
      groups[name].push({
        src: el.getAttribute('data-lb-src'),
        alt: el.getAttribute('data-lb-alt') || '',
      });
      el.addEventListener('click', function () {
        active = groups[name];
        show(i);
        lb.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    function show(i) {
      if (!active.length) return;
      cursor = (i + active.length) % active.length;
      lbImg.src = active[cursor].src;
      lbImg.alt = active[cursor].alt;
    }
    function close() {
      lb.classList.remove('active');
      document.body.style.overflow = '';
    }
    function step(d) { show(cursor + d); }

    lb.addEventListener('click', close);
    lbImg.addEventListener('click', function (e) { e.stopPropagation(); });
    lb.querySelectorAll('[data-lb-action]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var action = btn.getAttribute('data-lb-action');
        if (action === 'close') close();
        if (action === 'prev') step(-1);
        if (action === 'next') step(1);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('active')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });
  }

  /* ── OTA booking links ──────────────────────────────────────────────
     Each platform wants its dates in a different format, so the links are
     built at page load instead of being written into the HTML. Hardcoded
     dates silently rot into the past and drop guests on an empty results
     page — which is exactly what the old baked-in 22/06/2026 links did.

     The href in the markup is the bare property page and stays a working
     fallback if this never runs.                                          */
  function todayInIndia() {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric', month: '2-digit', day: '2-digit',
    }).format(new Date());
  }
  function addDays(iso, days) {
    var d = new Date(iso + 'T00:00:00Z');
    d.setUTCDate(d.getUTCDate() + days);
    return d.toISOString().slice(0, 10);
  }

  // Tomorrow, one night. Guests pick real dates on the platform itself; this
  // only seeds enough for the property page to render live prices.
  var checkIn = addDays(todayInIndia(), 1);
  var checkOut = addDays(checkIn, 1);

  function parts(iso) {
    var p = iso.split('-');
    return { y: p[0], m: p[1], d: p[2] };
  }
  var fmt = {
    iso: function (s) { return s; },                                    // 2026-07-31
    ymd: function (s) { return s.replace(/-/g, ''); },                  // 20260731
    dmy: function (s) { var p = parts(s); return p.d + p.m + p.y; },    // 31072026
    mdy: function (s) { var p = parts(s); return p.m + p.d + p.y; },    // 07312026
    slashedDmy: function (s) {
      var p = parts(s);
      return encodeURIComponent(p.d + '/' + p.m + '/' + p.y);           // 31%2F07%2F2026
    },
  };

  var ota = {
    makemytrip: function () {
      return 'https://www.makemytrip.com/hotels/hotel-details/?hotelId=202304112224393540' +
        '&checkin=' + fmt.mdy(checkIn) + '&checkout=' + fmt.mdy(checkOut) +
        '&city=CTJEY&country=IN&roomStayQualifier=2e0e&rsc=1e2e0e';
    },
    goibibo: function () {
      return 'https://www.goibibo.com/hotels/hotel-details/?' +
        'checkin=' + fmt.ymd(checkIn) + '&checkout=' + fmt.ymd(checkOut) +
        '&roomString=1-2-0&searchText=Balkrishna%20palace&locusId=CTJEY' +
        '&locusType=city&cityCode=CTJEY&cc=IN' +
        '&giHotelId=2955103442769612792&mmtId=202304112224393540' +
        '&topHtlId=202304112224393540&sType=hotel';
    },
    agoda: function () {
      return 'https://www.agoda.com/en-in/balkrishna-palace-h56135110/hotel/jeypore-in.html' +
        '?countryId=35&currencyCode=INR&checkIn=' + fmt.iso(checkIn) + '&los=1';
    },
    cleartrip: function () {
      return 'https://www.cleartrip.com/hotels/details/4279322' +
        '?c=' + fmt.dmy(checkIn) + '|' + fmt.dmy(checkOut) + '&r=2,0';
    },
    easemytrip: function () {
      return 'https://www.easemytrip.com/hotel-new/details?e=1781892814085' +
        '&city=JEYPORE,%20INDIA' +
        '&cin=' + fmt.slashedDmy(checkIn) + '&cOut=' + fmt.slashedDmy(checkOut) +
        '&Hotel=NA&Rooms=1&pax=2&ecid=EMTHOTEL-4378788&hid=EMTHOTEL-4378788';
    },
    ixigo: function () {
      return 'https://www.ixigo.com/hotels/1750460/details?hotelInfoToken=true|2022|1' +
        '&checkinDate=' + fmt.dmy(checkIn) + '&checkoutDate=' + fmt.dmy(checkOut) +
        '&adultCount=2&roomCount=1&childCount=0&hName=The%20Balkrishna%20Palace';
    },
    tripcom: function () {
      return 'https://in.trip.com/hotels/jeypore-hotel-detail-110508067/balkrishna-palace/' +
        '?checkin=' + fmt.iso(checkIn) + '&checkout=' + fmt.iso(checkOut) + '&curr=INR';
    },
    hotelscom: function () {
      return 'https://in.hotels.com/ho3723810976' +
        '?chkin=' + fmt.iso(checkIn) + '&chkout=' + fmt.iso(checkOut);
    },
  };

  document.querySelectorAll('[data-ota]').forEach(function (a) {
    var build = ota[a.getAttribute('data-ota')];
    if (build) a.href = build();
  });

  /* Re-draw icons once Swiper has cloned its slides. */
  window.addEventListener('load', function () {
    if (window.lucide) lucide.createIcons();
  });
})();
