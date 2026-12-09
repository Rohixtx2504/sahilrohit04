(() => {
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = themeToggle ? themeToggle.querySelector(".theme-icon") : null;

  // 1. Theme Toggle (persisted in localStorage)
  const savedTheme = localStorage.getItem("sr-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    htmlEl.setAttribute("data-theme", savedTheme);
  }

  function syncThemeIcon() {
    if (!themeIcon) return;
    const isLight = htmlEl.getAttribute("data-theme") === "light";
    themeIcon.textContent = isLight ? "🌙" : "☀️";
  }

  syncThemeIcon();

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = htmlEl.getAttribute("data-theme");
      const next = current === "light" ? "dark" : "light";
      htmlEl.setAttribute("data-theme", next);
      localStorage.setItem("sr-theme", next);
      syncThemeIcon();
    });
  }

  // 2. Mobile Navigation Drawer
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const drawerOverlay = document.getElementById("drawerOverlay");
  const drawerClose = document.getElementById("drawerClose");
  const drawerLinks = document.querySelectorAll(".drawer-link");

  function setDrawerOpen(isOpen) {
    if (!mobileDrawer || !drawerOverlay || !menuToggle) return;
    mobileDrawer.classList.toggle("open", isOpen);
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    drawerOverlay.hidden = !isOpen;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  if (menuToggle) menuToggle.addEventListener("click", () => setDrawerOpen(true));
  if (drawerClose) drawerClose.addEventListener("click", () => setDrawerOpen(false));
  if (drawerOverlay) drawerOverlay.addEventListener("click", () => setDrawerOpen(false));
  drawerLinks.forEach((link) => link.addEventListener("click", () => setDrawerOpen(false)));

  // 3. Project Category Filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.dataset.filter;
      filterButtons.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });

      projectCards.forEach((card) => {
        const matches = category === "all" || card.dataset.category === category;
        card.hidden = !matches;
      });
    });
  });

  // 4. Project Detail Modal
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalDismissBtn = document.getElementById("modalDismissBtn");
  const modalContactBtn = document.getElementById("modalContactBtn");
  const modalTitle = document.getElementById("modalTitle");
  const modalCategory = document.getElementById("modalCategory");
  const modalSummary = document.getElementById("modalSummary");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalStack = document.getElementById("modalStack");

  function openProjectModal(btn) {
    if (!modal) return;
    modalTitle.textContent = btn.dataset.title || "Project";
    modalCategory.textContent = btn.dataset.category || "Featured Work";
    modalSummary.textContent = btn.dataset.summary || "";

    modalHighlights.innerHTML = "";
    (btn.dataset.highlights || "")
      .split("|")
      .filter(Boolean)
      .forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        modalHighlights.appendChild(li);
      });

    modalStack.innerHTML = "";
    (btn.dataset.stack || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .forEach((tech) => {
        const span = document.createElement("span");
        span.textContent = tech;
        modalStack.appendChild(span);
      });

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalClose) modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".project-detail-btn").forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn));
  });

  if (modalClose) modalClose.addEventListener("click", closeProjectModal);
  if (modalDismissBtn) modalDismissBtn.addEventListener("click", closeProjectModal);
  if (modalContactBtn) modalContactBtn.addEventListener("click", closeProjectModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setDrawerOpen(false);
      closeProjectModal();
    }
  });

  // 5. Contact Form Validation & Feedback
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const message = document.getElementById("senderMessage").value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !email || !message) {
        formFeedback.textContent = "Please fill in your name, email, and project details.";
        formFeedback.className = "form-feedback error";
        return;
      }

      if (!emailPattern.test(email)) {
        formFeedback.textContent = "Please enter a valid email address.";
        formFeedback.className = "form-feedback error";
        return;
      }

      formFeedback.textContent = `Thanks, ${name}! Your message has been received — Sahil & Rohit will reply soon.`;
      formFeedback.className = "form-feedback success";
      contactForm.reset();
    });
  }

  // 6. Scroll Reveal & Active Nav Link Highlighting
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach((el) => revealObserver.observe(el));

    const navLinks = document.querySelectorAll(".desktop-nav .nav-link");
    const sections = document.querySelectorAll("main section[id]");
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((section) => navObserver.observe(section));
  } else {
    revealItems.forEach((el) => el.classList.add("visible"));
  }

  // 7. Dynamic Footer Year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
