/* =========================================================
   PRISTINE O2 WORLD — INTERACTIONS & VALIDATION
========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------
     1. STICKY HEADER & ACTIVE NAV LINK
  --------------------------------------------------------- */
  const header = document.getElementById("siteHeader");
  const backToTop = document.getElementById("backToTop");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  const handleScroll = () => {
    const scrollY = window.scrollY;
    if (scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    if (scrollY > 500) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }

    // Subtle parallax on hero image if motion is allowed
    if (!prefersReducedMotion && scrollY < window.innerHeight) {
      const heroImg = document.querySelector(".hero-bg-img");
      if (heroImg) {
        heroImg.style.transform = `scale(1.06) translateY(${scrollY * 0.12}px)`;
      }
    }

    // Highlight active section in nav
    let currentId = "home";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (scrollY >= top) {
        currentId = sec.getAttribute("id");
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });

  /* ---------------------------------------------------------
     2. MOBILE MENU TOGGLE
  --------------------------------------------------------- */
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  const closeMenu = () => {
    menuToggle.classList.remove("open");
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  /* ---------------------------------------------------------
     3. SCROLL REVEAL & VERIFIED COUNTERS
  --------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");
  const counterEls = document.querySelectorAll(".counter");

  const animateCounter = (el) => {
    const target = parseInt(el.dataset.target, 10);
    if (isNaN(target) || el.dataset.animated === "true") return;
    el.dataset.animated = "true";

    if (prefersReducedMotion) {
      el.textContent = target.toLocaleString("en-IN");
      return;
    }

    const duration = 1200;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const value = Math.floor(progress * target);
      el.textContent = value.toLocaleString("en-IN");
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toLocaleString("en-IN");
      }
    };
    requestAnimationFrame(step);
  };

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            const innerCounters = entry.target.querySelectorAll(".counter");
            innerCounters.forEach(animateCounter);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    counterEls.forEach(animateCounter);
  }

  /* ---------------------------------------------------------
     4. AMENITIES CATEGORY FILTER
  --------------------------------------------------------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const amenityCards = document.querySelectorAll(".amenity-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });

      amenityCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden-card", !match);
      });
    });
  });

  /* ---------------------------------------------------------
     5. MASTER PLAN ZOOM & LIGHTBOX
  --------------------------------------------------------- */
  const mpImage = document.getElementById("mpImage");
  let mpScale = 1;

  const updateMpZoom = (newScale) => {
    mpScale = Math.min(2.4, Math.max(1, newScale));
    mpImage.style.transform = `scale(${mpScale})`;
  };

  document.getElementById("mpZoomIn").addEventListener("click", () => updateMpZoom(mpScale + 0.25));
  document.getElementById("mpZoomOut").addEventListener("click", () => updateMpZoom(mpScale - 0.25));
  document.getElementById("mpZoomReset").addEventListener("click", () => updateMpZoom(1));

  /* ---------------------------------------------------------
     6. FLOOR PLANS TABS & ZOOM
  --------------------------------------------------------- */
  const floorPlansData = {
    "2bhk": {
      title: "2 BHK Signature Residence",
      img: "assets/images/floor-plans/2-bhk.png",
      alt: "Pristine O2 World Unit Plan - 2 BHK",
      desc: "Thoughtfully planned 2-bedroom home featuring a spacious living-dining area, attached balcony deck, modular kitchen layout, and well-proportioned bedrooms."
    },
    "25bhk": {
      title: "2.5 BHK Signature Residence",
      img: "assets/images/floor-plans/2-5-bhk.png",
      alt: "Pristine O2 World Unit Plan - 2.5 BHK",
      desc: "Flexible 2.5 BHK layout offering two generous bedrooms plus an adaptable study or home-office room alongside an airy living-dining space."
    },
    "3bhk": {
      title: "3 BHK Signature Residence",
      img: "assets/images/floor-plans/3-bhk.png",
      alt: "Pristine O2 World Unit Plan - 3 BHK",
      desc: "Expansive 3-bedroom residence designed for growing families, featuring dual-aspect ventilation, generous balcony, and distinct private bedroom wings."
    },
    "35bhk": {
      title: "3.5 BHK Signature Residence",
      img: "assets/images/floor-plans/3-5-bhk.png",
      alt: "Pristine O2 World Unit Plan - 3.5 BHK",
      desc: "Grand 3.5 BHK home combining three spacious bedrooms, a dedicated study/utility room, and an extended deck overlooking landscaped greens."
    },
    "4bhk": {
      title: "4 BHK Signature Residence",
      img: "assets/images/floor-plans/4-bhk.png",
      alt: "Pristine O2 World Unit Plan - 4 BHK",
      desc: "Our flagship 4-bedroom residence crafted for slow luxury — offering expansive living zones, four private bedrooms, and wide sun-lit terraces."
    }
  };

  const fpTabs = document.querySelectorAll(".fp-tab");
  const fpImage = document.getElementById("fpImage");
  const fpTitle = document.getElementById("fpTitle");
  const fpDesc = document.getElementById("fpDesc");
  let fpScale = 1;

  const updateFpZoom = (newScale) => {
    fpScale = Math.min(2.2, Math.max(1, newScale));
    fpImage.style.transform = `scale(${fpScale})`;
  };

  fpTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.dataset.plan;
      const data = floorPlansData[key];
      if (!data) return;

      fpTabs.forEach((t) => {
        t.classList.toggle("active", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });

      fpImage.src = data.img;
      fpImage.alt = data.alt;
      fpTitle.textContent = data.title;
      fpDesc.textContent = data.desc;
      updateFpZoom(1);
    });
  });

  document.getElementById("fpZoomIn").addEventListener("click", () => updateFpZoom(fpScale + 0.25));
  document.getElementById("fpZoomOut").addEventListener("click", () => updateFpZoom(fpScale - 0.25));
  document.getElementById("fpZoomReset").addEventListener("click", () => updateFpZoom(1));

  /* ---------------------------------------------------------
     7. LIGHTBOX (GALLERY, MASTER PLAN, FLOOR PLAN, LOCATION MAP)
  --------------------------------------------------------- */
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbCaption = document.getElementById("lbCaption");
  const lbPrev = document.getElementById("lbPrev");
  const lbNext = document.getElementById("lbNext");
  const lbClose = document.getElementById("lbClose");

  const galleryItems = Array.from(document.querySelectorAll(".gallery-item")).map((item) => ({
    src: item.querySelector("img").getAttribute("src"),
    alt: item.querySelector("img").getAttribute("alt"),
    caption: item.querySelector("figcaption").textContent
  }));

  let currentGalleryIndex = 0;
  let isGalleryMode = false;

  const openLightbox = (src, caption, galleryMode = false, index = 0) => {
    isGalleryMode = galleryMode;
    currentGalleryIndex = index;
    lbImg.src = src;
    lbImg.alt = caption;
    lbCaption.textContent = caption;
    lbPrev.style.display = galleryMode ? "grid" : "none";
    lbNext.style.display = galleryMode ? "grid" : "none";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  };

  const showGalleryImage = (index) => {
    const total = galleryItems.length;
    currentGalleryIndex = (index + total) % total;
    const item = galleryItems[currentGalleryIndex];
    lbImg.src = item.src;
    lbImg.alt = item.alt;
    lbCaption.textContent = item.caption;
  };

  document.querySelectorAll(".gallery-item").forEach((el, idx) => {
    el.addEventListener("click", () => {
      const item = galleryItems[idx];
      openLightbox(item.src, item.caption, true, idx);
    });
  });

  document.getElementById("mpLightboxBtn").addEventListener("click", () => {
    openLightbox("assets/images/project/master-plan.jpg", "Pristine O2 World — Master Plan", false);
  });

  document.getElementById("fpLightboxBtn").addEventListener("click", () => {
    openLightbox(fpImage.src, fpTitle.textContent, false);
  });

  const locMapTrigger = document.getElementById("locationMapTrigger");
  locMapTrigger.addEventListener("click", () => {
    openLightbox("assets/images/location/location-map.jpg", "Pristine O2 World — Location & Connectivity Map", false);
  });
  locMapTrigger.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openLightbox("assets/images/location/location-map.jpg", "Pristine O2 World — Location & Connectivity Map", false);
    }
  });

  lbPrev.addEventListener("click", () => showGalleryImage(currentGalleryIndex - 1));
  lbNext.addEventListener("click", () => showGalleryImage(currentGalleryIndex + 1));
  lbClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (isGalleryMode && e.key === "ArrowLeft") showGalleryImage(currentGalleryIndex - 1);
    if (isGalleryMode && e.key === "ArrowRight") showGalleryImage(currentGalleryIndex + 1);
  });

  /* ---------------------------------------------------------
     8. LOCATION LANDMARK TABS
  --------------------------------------------------------- */
  const landmarksData = {
    itparks: [
      ["Barclays", "1.2 km"],
      ["EON IT Park Phase 2", "2 km"],
      ["EON IT Park", "2.8 km"],
      ["World Trade Centre", "2.8 km"],
      ["Pristine AP4", "3 km"],
      ["International Tech Park", "3.4 km"],
      ["Gigaspace", "7.5 km"],
      ["Weikfield Tech Park", "8 km"]
    ],
    schools: [
      ["Podar International School", "150 metre"],
      ["Euphoria School", "160 metre"],
      ["Dhole Patil College", "650 metres"],
      ["Euro Kids School", "1 km"],
      ["Oxford World School", "1 km"],
      ["Wellington School", "2.3 km"],
      ["Phoenix World School", "3 km"],
      ["Victorious Kids Educares", "4 km"],
      ["Kothari International School", "4 km"],
      ["Symbiosis College", "5.4 km"],
      ["Saraswati English Medium School", "5.5 km"],
      ["Lexicon School", "6.8 km"]
    ],
    hospitals: [
      ["Balaji Hospital", "4.3 km"],
      ["Motherhood Hospital", "4.4 km"],
      ["Jeewan Jyot Hospital", "4.5 km"],
      ["Manipal Hospital", "5 km"],
      ["Vatsalya Hospital", "5 km"],
      ["Medipoint Hospital", "5.3 km"]
    ],
    shopping: [
      ["Kapila Resorts", "1 km"],
      ["Life Of Dorrance", "1.3 km"],
      ["Flour Works / Gatti Chutney / Westburg / Region Punjab", "1.4 km"],
      ["Reliance Mall & Enthrall Mall", "3.8 km"],
      ["Amanora Mall & Seasons Mall", "7 km"],
      ["Phoenix Market City", "8.2 km"]
    ],
    connectivity: [
      ["Nagar Road", "1 km"],
      ["Radisson Blu Hotel", "4.7 km"],
      ["Pune Airport", "6.5 km"],
      ["Novotel & Hyatt Regency", "7.8 km"],
      ["Pune Railway Station", "12 km"]
    ]
  };

  const lmTabs = document.querySelectorAll(".lm-tab");
  const landmarkContent = document.getElementById("landmarkContent");

  lmTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.dataset.lm;
      const items = landmarksData[key] || [];
      lmTabs.forEach((t) => {
        t.classList.toggle("active", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });
      const listHtml = items
        .map(([name, dist]) => `<li><span>${name}</span><strong>${dist}</strong></li>`)
        .join("");
      landmarkContent.innerHTML = `<ul class="landmark-list">${listHtml}</ul>`;
    });
  });

  /* ---------------------------------------------------------
     9. PRIVACY MODAL
  --------------------------------------------------------- */
  const privacyModal = document.getElementById("privacyModal");
  document.getElementById("privacyBtn").addEventListener("click", () => {
    privacyModal.hidden = false;
  });
  document.getElementById("privacyClose").addEventListener("click", () => {
    privacyModal.hidden = true;
  });
  privacyModal.addEventListener("click", (e) => {
    if (e.target === privacyModal) privacyModal.hidden = true;
  });

  /* ---------------------------------------------------------
     10. CONTACT FORM VALIDATION (INDIAN PHONE + EMAIL)
  --------------------------------------------------------- */
  const enquiryForm = document.getElementById("enquiryForm");
  const fullNameInput = document.getElementById("fullName");
  const phoneInput = document.getElementById("phone");
  const emailInput = document.getElementById("email");
  const configSelect = document.getElementById("configuration");
  const formStatus = document.getElementById("formStatus");

  const setError = (input, errorId, msg) => {
    const errEl = document.getElementById(errorId);
    if (msg) {
      input.classList.add("invalid");
      errEl.textContent = msg;
      return false;
    }
    input.classList.remove("invalid");
    errEl.textContent = "";
    return true;
  };

  const validatePhoneIndia = (value) => {
    const cleaned = value.replace(/[\s\-()]/g, "");
    return /^(\+91|91|0)?[6-9]\d{9}$/.test(cleaned);
  };

  const validateEmail = (value) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  };

  enquiryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formStatus.className = "form-status";
    formStatus.textContent = "";

    const validName = setError(
      fullNameInput,
      "fullNameError",
      fullNameInput.value.trim().length >= 2 ? "" : "Please enter your full name."
    );

    const validPhone = setError(
      phoneInput,
      "phoneError",
      validatePhoneIndia(phoneInput.value)
        ? ""
        : "Please enter a valid 10-digit Indian mobile number (e.g. +91 98XXXXXXXX)."
    );

    const validEmail = setError(
      emailInput,
      "emailError",
      validateEmail(emailInput.value) ? "" : "Please enter a valid email address."
    );

    const validConfig = setError(
      configSelect,
      "configurationError",
      configSelect.value ? "" : "Please select an apartment configuration."
    );

    if (validName && validPhone && validEmail && validConfig) {
      formStatus.className = "form-status success";
      formStatus.textContent =
        `Thank you, ${fullNameInput.value.trim()}. Your enquiry for ${configSelect.value} at Pristine O2 World has been validated. For immediate assistance, please call +91 920 909 0022.`;
      enquiryForm.reset();
    } else {
      formStatus.className = "form-status error";
      formStatus.textContent = "Please correct the highlighted fields above.";
    }
  });

  /* ---------------------------------------------------------
     11. SCOPED 3D APARTMENT SPECIFICATIONS CAROUSEL
  --------------------------------------------------------- */
  (() => {
    const specsSection = document.getElementById("specifications");
    if (!specsSection) return;

    const specsHeader = specsSection.querySelector(".specs-header");
    const carousel = document.getElementById("specsCarousel");
    const viewport = document.getElementById("specsViewport");
    const track = document.getElementById("specsTrack");
    const prevBtn = document.getElementById("specsPrev");
    const nextBtn = document.getElementById("specsNext");
    const dotsContainer = document.getElementById("specsDots");
    const progressBar = document.getElementById("specsProgressBar");
    const parallaxEls = specsSection.querySelectorAll("[data-parallax]");
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    if (!carousel || !viewport || !track) return;

    const originalCards = Array.from(track.querySelectorAll(".spec-3d-card"));
    const totalCards = originalCards.length;
    const AUTOPLAY_MS = 3200;

    let visibleCount = 3;
    let totalPages = 12;
    let currentIndex = 0; // index in track including leading clones
    let isTransitioning = false;
    let inViewport = true;
    let isHovered = false;
    let hasFocus = false;
    let isDragging = false;
    let autoplayTimer = null;
    let progressRaf = null;
    let progressStart = 0;

    const getVisibleCount = () => {
      if (window.innerWidth <= 680) return 1;
      if (window.innerWidth <= 1100) return 2;
      return 3;
    };

    const bind3DTilt = (card) => {
      if (!finePointer || prefersReducedMotion) return;
      const maxTilt = 4.5;
      let rafId = null;

      card.addEventListener("mouseenter", () => {
        if (!isDragging) card.classList.add("is-tilting");
      });

      card.addEventListener("mousemove", (e) => {
        if (isDragging) return;
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const px = x / rect.width;
          const py = y / rect.height;
          const rotateY = (px - 0.5) * (maxTilt * 2);
          const rotateX = (0.5 - py) * (maxTilt * 2);
          card.style.setProperty("--mx", `${x}px`);
          card.style.setProperty("--my", `${y}px`);
          card.style.transform =
            `translate3d(0, -6px, 0) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
        });
      });

      card.addEventListener("mouseleave", () => {
        if (rafId) cancelAnimationFrame(rafId);
        card.classList.remove("is-tilting");
        card.style.transform = "";
      });
    };

    const getStepPx = () => {
      const firstCard = track.children[0];
      if (!firstCard) return 0;
      const gap = parseFloat(getComputedStyle(track).gap || "24");
      return firstCard.getBoundingClientRect().width + gap;
    };

    const setTrackPosition = (instant = false) => {
      if (instant || prefersReducedMotion) {
        track.classList.add("no-transition");
      } else {
        track.classList.remove("no-transition");
      }
      const offset = -currentIndex * getStepPx();
      track.style.transform = `translate3d(${offset}px, 0, 0)`;
      if (instant) {
        track.offsetHeight; // force reflow
        track.classList.remove("no-transition");
      }
    };

    const updateDots = () => {
      const logicalIdx = ((currentIndex - visibleCount) % totalCards + totalCards) % totalCards;
      Array.from(dotsContainer.children).forEach((dot, idx) => {
        const active = idx === logicalIdx;
        dot.classList.toggle("active", active);
        dot.setAttribute("aria-selected", String(active));
      });
    };

    const renderDots = () => {
      dotsContainer.innerHTML = "";
      totalPages = totalCards;
      for (let i = 0; i < totalPages; i++) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "specs-dot";
        dot.setAttribute("role", "tab");
        dot.setAttribute("aria-label", `View specification ${i + 1}`);
        dot.addEventListener("click", () => {
          goToIndex(visibleCount + i);
          restartAutoplay();
        });
        dotsContainer.appendChild(dot);
      }
      updateDots();
    };

    const buildTrack = () => {
      visibleCount = getVisibleCount();
      track.innerHTML = "";

      const headClones = originalCards.slice(-visibleCount).map((card) => {
        const clone = card.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        clone.querySelectorAll("a, button").forEach((el) => el.setAttribute("tabindex", "-1"));
        return clone;
      });

      const tailClones = originalCards.slice(0, visibleCount).map((card) => {
        const clone = card.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        clone.querySelectorAll("a, button").forEach((el) => el.setAttribute("tabindex", "-1"));
        return clone;
      });

      [...headClones, ...originalCards, ...tailClones].forEach((card) => {
        track.appendChild(card);
        bind3DTilt(card);
      });

      currentIndex = visibleCount;
      renderDots();
      setTrackPosition(true);
    };

    const goToIndex = (targetIdx) => {
      if (isTransitioning) return;
      isTransitioning = !prefersReducedMotion;
      currentIndex = targetIdx;
      setTrackPosition(false);
      updateDots();
    };

    track.addEventListener("transitionend", (e) => {
      if (e.target !== track || e.propertyName !== "transform") return;
      isTransitioning = false;
      if (currentIndex >= visibleCount + totalCards) {
        currentIndex -= totalCards;
        setTrackPosition(true);
      } else if (currentIndex < visibleCount) {
        currentIndex += totalCards;
        setTrackPosition(true);
      }
      updateDots();
    });

    const stopAutoplay = () => {
      clearTimeout(autoplayTimer);
      cancelAnimationFrame(progressRaf);
      if (progressBar) progressBar.style.width = "0%";
    };

    const startAutoplay = () => {
      stopAutoplay();
      if (prefersReducedMotion || !inViewport || isHovered || hasFocus || isDragging) return;

      progressStart = performance.now();
      const tickProgress = (now) => {
        const pct = Math.min(((now - progressStart) / AUTOPLAY_MS) * 100, 100);
        if (progressBar) progressBar.style.width = `${pct}%`;
        if (pct < 100) {
          progressRaf = requestAnimationFrame(tickProgress);
        }
      };
      progressRaf = requestAnimationFrame(tickProgress);

      autoplayTimer = setTimeout(() => {
        goToIndex(currentIndex + 1);
        startAutoplay();
      }, AUTOPLAY_MS);
    };

    const restartAutoplay = () => {
      stopAutoplay();
      startAutoplay();
    };

    prevBtn.addEventListener("click", () => {
      goToIndex(currentIndex - 1);
      restartAutoplay();
    });

    nextBtn.addEventListener("click", () => {
      goToIndex(currentIndex + 1);
      restartAutoplay();
    });

    carousel.addEventListener("mouseenter", () => {
      isHovered = true;
      stopAutoplay();
    });
    carousel.addEventListener("mouseleave", () => {
      isHovered = false;
      startAutoplay();
    });
    carousel.addEventListener("focusin", () => {
      hasFocus = true;
      stopAutoplay();
    });
    carousel.addEventListener("focusout", (e) => {
      if (!carousel.contains(e.relatedTarget)) {
        hasFocus = false;
        startAutoplay();
      }
    });

    // Mouse Drag & Touch Swipe
    let dragStartX = 0;
    let dragDeltaX = 0;
    let baseOffset = 0;

    const onPointerDown = (clientX) => {
      if (isTransitioning) return;
      isDragging = true;
      dragStartX = clientX;
      dragDeltaX = 0;
      baseOffset = -currentIndex * getStepPx();
      viewport.classList.add("is-dragging");
      track.classList.add("no-transition");
      stopAutoplay();
    };

    const onPointerMove = (clientX) => {
      if (!isDragging) return;
      dragDeltaX = clientX - dragStartX;
      track.style.transform = `translate3d(${baseOffset + dragDeltaX}px, 0, 0)`;
    };

    const onPointerUp = () => {
      if (!isDragging) return;
      isDragging = false;
      viewport.classList.remove("is-dragging");
      track.classList.remove("no-transition");
      if (dragDeltaX < -50) {
        goToIndex(currentIndex + 1);
      } else if (dragDeltaX > 50) {
        goToIndex(currentIndex - 1);
      } else {
        setTrackPosition(false);
      }
      startAutoplay();
    };

    viewport.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;
      onPointerDown(e.clientX);
    });
    window.addEventListener("mousemove", (e) => onPointerMove(e.clientX));
    window.addEventListener("mouseup", onPointerUp);

    viewport.addEventListener("touchstart", (e) => onPointerDown(e.touches[0].clientX), { passive: true });
    viewport.addEventListener("touchmove", (e) => onPointerMove(e.touches[0].clientX), { passive: true });
    viewport.addEventListener("touchend", onPointerUp);

    // Build & Resize handling
    buildTrack();
    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const nextCount = getVisibleCount();
        if (nextCount !== visibleCount) {
          buildTrack();
        } else {
          setTrackPosition(true);
        }
      }, 150);
    });

    // Visibility & Header Reveal via IntersectionObserver
    if ("IntersectionObserver" in window) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.target === specsSection) {
              inViewport = entry.isIntersecting;
              if (inViewport) {
                if (specsHeader) specsHeader.classList.add("is-revealed");
                carousel.classList.add("is-revealed");
                startAutoplay();
              } else {
                stopAutoplay();
              }
            }
          });
        },
        { threshold: 0.15 }
      );
      sectionObserver.observe(specsSection);
    } else {
      if (specsHeader) specsHeader.classList.add("is-revealed");
      carousel.classList.add("is-revealed");
      inViewport = true;
      startAutoplay();
    }

    // Subtle Scroll Parallax for Background 3D Elements
    if (!prefersReducedMotion && parallaxEls.length) {
      let ticking = false;
      const updateSpecsParallax = () => {
        ticking = false;
        const rect = specsSection.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        const offset = rect.top - window.innerHeight * 0.5;
        parallaxEls.forEach((el) => {
          const factor = parseFloat(el.dataset.parallax || "0");
          el.style.marginTop = `${(offset * factor).toFixed(1)}px`;
        });
      };

      window.addEventListener(
        "scroll",
        () => {
          if (!ticking) {
            ticking = true;
            requestAnimationFrame(updateSpecsParallax);
          }
        },
        { passive: true }
      );
    }
  })();
});
