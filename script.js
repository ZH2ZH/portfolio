/* ============================================================
   ZHANG HAN — PORTFOLIO BEHAVIOUR
   Vanilla JS. No build step. No dependencies.
   ============================================================ */

(() => {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Live Guangzhou clock (China Standard Time) ---------- */

  const clockTargets = $$(".js-clock");
  const clockFormat = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Shanghai",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  });

  const tickClock = () => {
    const time = clockFormat.format(new Date());
    clockTargets.forEach((el) => {
      el.textContent = el.dataset.format === "hm" ? time.slice(0, 5) : time;
    });
  };

  if (clockTargets.length) {
    tickClock();
    setInterval(tickClock, 1000);
  }

  /* ---------- Invert theme ---------- */

  const body = document.body;
  const invertBtn = $("#invertBtn");

  const setInverted = (on) => {
    body.classList.toggle("inverted", on);
    invertBtn.textContent = on ? "RESET" : "INVERT";
    invertBtn.setAttribute("aria-pressed", String(on));
    try { localStorage.setItem("zh-inverted", on ? "1" : "0"); } catch (_) {}
  };

  try {
    if (localStorage.getItem("zh-inverted") === "1") setInverted(true);
  } catch (_) {}

  invertBtn.addEventListener("click", () => {
    setInverted(!body.classList.contains("inverted"));
  });

  /* ---------- Mobile menu ---------- */

  const menuBtn = $("#menuBtn");
  const nav = $("#primaryNav");
  const menuLabel = $(".menu-label", menuBtn);

  const setMenu = (open) => {
    body.classList.toggle("nav-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuLabel.textContent = open ? "CLOSE" : "MENU";
  };

  menuBtn.addEventListener("click", () => setMenu(!body.classList.contains("nav-open")));
  $$("a", nav).forEach((link) => link.addEventListener("click", () => setMenu(false)));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && body.classList.contains("nav-open")) setMenu(false);
  });

  const desktopQuery = window.matchMedia("(min-width: 901px)");
  desktopQuery.addEventListener("change", (event) => {
    if (event.matches) setMenu(false);
  });

  /* ---------- Scroll progress ---------- */

  const progressBar = $("#progressBar");
  let scrollQueued = false;

  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
    progressBar.style.transform = `scaleX(${ratio})`;
    scrollQueued = false;
  };

  const onScroll = () => {
    if (!scrollQueued) {
      scrollQueued = true;
      requestAnimationFrame(updateProgress);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  updateProgress();

  /* ---------- Scroll reveal ---------- */

  const revealItems = $$(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -4% 0px" }
    );

    revealItems.forEach((item) => observer.observe(item));

    // Safety net: content must never stay invisible.
    window.setTimeout(() => {
      revealItems.forEach((item) => item.classList.add("in-view"));
    }, 6000);
  } else {
    revealItems.forEach((item) => item.classList.add("in-view"));
  }

  /* ---------- Work filters ---------- */

  const filters = $$(".filter");
  const workCards = $$(".work-card");
  const workCta = $(".work-cta");

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      filters.forEach((item) => {
        item.classList.toggle("is-active", item === button);
      });

      workCards.forEach((card) => {
        const visible = filter === "all" || card.dataset.category === filter;
        card.hidden = !visible;

        if (visible && !reduceMotion) {
          card.animate(
            [
              { opacity: 0, transform: "translateY(10px)" },
              { opacity: 1, transform: "translateY(0)" }
            ],
            { duration: 280, easing: "ease-out" }
          );
        }
      });

      // Keep the grid full: the CTA tile is shown only when the
      // visible cards occupy an odd number of grid cells.
      const occupied = workCards.reduce((total, card) => {
        if (card.hidden) return total;
        return total + (card.classList.contains("is-featured") ? 2 : 1);
      }, 0);

      workCta.hidden = occupied % 2 === 0;
    });
  });

  /* ---------- Project dialog ---------- */

  const dialog = $("#projectDialog");
  const dialogImage = $("#dialogImage");
  const dialogEyebrow = $("#dialogEyebrow");
  const dialogTitle = $("#dialogTitle");
  const dialogDesc = $("#dialogDesc");
  const dialogClient = $("#dialogClient");
  const dialogRole = $("#dialogRole");
  const dialogYear = $("#dialogYear");
  const dialogIndex = $("#dialogIndex");
  let activeProject = 0;

  const paintProject = (index) => {
    const card = workCards[index];
    if (!card) return;

    activeProject = index;
    const number = String(index + 1).padStart(2, "0");
    const image = $(".card-media img", card);
    const category = (card.dataset.category || "work").toUpperCase();

    dialogImage.src = image.getAttribute("src");
    dialogImage.alt = image.getAttribute("alt") || "";
    dialogEyebrow.textContent = `PROJECT ${number} — ${category}`;
    dialogTitle.textContent = $("h3", card).textContent;
    dialogDesc.textContent = $(".card-desc", card).textContent.trim();
    dialogClient.textContent = card.dataset.client || "—";
    dialogRole.textContent = card.dataset.role || "—";
    dialogYear.textContent = card.dataset.year || "—";
    dialogIndex.textContent = `${number} / ${String(workCards.length).padStart(2, "0")}`;
  };

  const openProject = (index) => {
    paintProject(index);
    if (!dialog.open) {
      dialog.showModal();
      body.classList.add("dialog-open");
    }
  };

  $$(".card-open").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      const card = trigger.closest(".work-card");
      openProject(workCards.indexOf(card));
    });
  });

  const stepProject = (direction) => {
    const next = (activeProject + direction + workCards.length) % workCards.length;
    paintProject(next);
  };

  $("#dialogPrev").addEventListener("click", () => stepProject(-1));
  $("#dialogNext").addEventListener("click", () => stepProject(1));
  $("#dialogClose").addEventListener("click", () => dialog.close());

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") stepProject(-1);
    if (event.key === "ArrowRight") stepProject(1);
  });

  dialog.addEventListener("close", () => {
    body.classList.remove("dialog-open");
  });

  /* ---------- Copy email ---------- */

  const copyBtn = $("#copyEmail");
  const toast = $("#toast");
  let toastTimer;

  const showToast = (message) => {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2000);
  };

  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch (_) {}
      field.remove();
      return ok;
    }
  };

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const ok = await copyText(copyBtn.dataset.copy);
      showToast(ok ? "EMAIL COPIED — 邮箱已复制" : "COPY FAILED — 请手动复制");
    });
  }

  /* ---------- Custom cursor ---------- */

  const cursor = $(".cursor");

  if (cursor && window.matchMedia("(pointer: fine)").matches && !reduceMotion) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let cursorX = mouseX;
    let cursorY = mouseY;

    window.addEventListener("mousemove", (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      cursor.classList.add("is-visible");
    });

    document.addEventListener("mouseleave", () => cursor.classList.remove("is-visible"));

    document.addEventListener("mouseover", (event) => {
      if (event.target.closest("a, button, .work-card, dialog")) cursor.classList.add("is-active");
    });

    document.addEventListener("mouseout", (event) => {
      if (event.target.closest("a, button, .work-card, dialog")) cursor.classList.remove("is-active");
    });

    const follow = () => {
      cursorX += (mouseX - cursorX) * 0.18;
      cursorY += (mouseY - cursorY) * 0.18;
      cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(follow);
    };

    follow();
  }
})();
