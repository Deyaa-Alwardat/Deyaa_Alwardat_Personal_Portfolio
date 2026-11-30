// Small interactions used by the portfolio.
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

function setupMobileNavigation() {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".nav-links");

  if (!menuButton || !navigation) return;

  menuButton.addEventListener("click", () => {
    const menuIsOpen = menuButton.getAttribute("aria-expanded") !== "true";

    menuButton.setAttribute("aria-expanded", String(menuIsOpen));
    menuButton.setAttribute(
      "aria-label",
      menuIsOpen ? "Close navigation" : "Open navigation",
    );
    navigation.classList.toggle("open", menuIsOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("open");
    });
  });
}

function revealSectionsOnScroll() {
  const revealItems = document.querySelectorAll(".reveal");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("visible"));
    return;
  }

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  revealItems.forEach((item) => revealObserver.observe(item));
}

function highlightCurrentSection() {
  const navigationLinks = document.querySelectorAll(".nav-link");
  const pageSections = document.querySelectorAll("main section[id]");

  if (!("IntersectionObserver" in window)) return;

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const currentSection = `#${entry.target.id}`;

      navigationLinks.forEach((link) => {
        const linkIsActive = link.getAttribute("href") === currentSection;

        link.classList.toggle("active", linkIsActive);
        if (linkIsActive) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });

  pageSections.forEach((section) => sectionObserver.observe(section));
}

function showCurrentYear() {
  const yearLabel = document.getElementById("year");
  if (yearLabel) yearLabel.textContent = new Date().getFullYear();
}

function setupMouseEffect() {
  const mouseEffect = document.querySelector(".pointer-aura");
  const mouseIsAvailable = window.matchMedia(
    "(hover: hover) and (pointer: fine)",
  ).matches;

  if (!mouseEffect || !mouseIsAvailable || prefersReducedMotion) return;

  document.querySelectorAll(".skill-card, .project-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const cardBounds = card.getBoundingClientRect();
      const x = event.clientX - cardBounds.left;
      const y = event.clientY - cardBounds.top;

      card.style.setProperty("--spotlight-x", `${x}px`);
      card.style.setProperty("--spotlight-y", `${y}px`);
    }, { passive: true });
  });

  let animationIsScheduled = false;

  window.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;

    mouseEffect.style.left = `${event.clientX}px`;
    mouseEffect.style.top = `${event.clientY}px`;

    if (animationIsScheduled) return;

    animationIsScheduled = true;
    window.requestAnimationFrame(() => {
      mouseEffect.classList.add("visible");
      animationIsScheduled = false;
    });
  }, { passive: true });

  window.addEventListener("pointerleave", () => {
    mouseEffect.classList.remove("visible");
  });

  document.querySelectorAll("a, button").forEach((element) => {
    element.addEventListener("pointerenter", () => {
      mouseEffect.classList.add("pointer-link");
    });
    element.addEventListener("pointerleave", () => {
      mouseEffect.classList.remove("pointer-link");
    });
  });
}

function animateJobTitle() {
  const title = document.getElementById("typed-role");
  if (!title || prefersReducedMotion) return;

  const jobTitle = "Junior Full-Stack .NET Developer";
  let visibleCharacters = jobTitle.length;
  let isDeleting = true;

  function updateTitle() {
    visibleCharacters += isDeleting ? -1 : 1;
    title.textContent = jobTitle.slice(0, visibleCharacters);

    let nextUpdateDelay = isDeleting ? 38 : 70;

    if (isDeleting && visibleCharacters === 0) {
      isDeleting = false;
      nextUpdateDelay = 350;
    } else if (!isDeleting && visibleCharacters === jobTitle.length) {
      isDeleting = true;
      nextUpdateDelay = 2200;
    }

    window.setTimeout(updateTitle, nextUpdateDelay);
  }

  window.setTimeout(updateTitle, 2500);
}

setupMobileNavigation();
revealSectionsOnScroll();
highlightCurrentSection();
showCurrentYear();
setupMouseEffect();
animateJobTitle();
