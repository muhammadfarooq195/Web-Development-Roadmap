const servicesCenter = document.querySelector(".services-center");
const secondRowServiceCards = document.querySelectorAll(
  ".services-column-left .service-card:nth-child(2), .services-column-right .service-card:nth-child(2)"
);
const desktopServicesQuery = window.matchMedia("(min-width: 1024px)");

if (servicesCenter) {
  const markServicesCenterReady = (event) => {
    if (
      event.target !== servicesCenter ||
      event.propertyName !== "transform" ||
      !servicesCenter.classList.contains("aos-animate")
    ) {
      return;
    }

    servicesCenter.classList.add("services-center-ready");
    servicesCenter.removeEventListener("transitionend", markServicesCenterReady);
  };

  servicesCenter.addEventListener("transitionend", markServicesCenterReady);
}

const revealDesktopServicesCenter = () => {
  if (
    !servicesCenter ||
    secondRowServiceCards.length === 0 ||
    !desktopServicesQuery.matches ||
    servicesCenter.classList.contains("aos-animate")
  ) {
    return;
  }

  const secondRowIsEntering = Array.from(secondRowServiceCards).some(
    (card) => card.getBoundingClientRect().top <= window.innerHeight
  );

  if (secondRowIsEntering) {
    servicesCenter.classList.add("aos-animate");
  }
};

AOS.init({
  delay: 0,
  duration: 900,
  easing: "ease-in-out",
  mirror: false,
  once: true,
});

const refreshAosPositions = () => {
  window.setTimeout(() => {
    AOS.refreshHard();
    revealDesktopServicesCenter();
  }, 100);
};

window.addEventListener("load", refreshAosPositions, { once: true });
window.addEventListener("hashchange", refreshAosPositions);
window.addEventListener("scroll", revealDesktopServicesCenter, {
  passive: true,
});
window.addEventListener("resize", revealDesktopServicesCenter);
revealDesktopServicesCenter();

const progressSection = document.querySelector(".progress-section");

if (progressSection) {
  const counters = Array.from(
    progressSection.querySelectorAll(".progress-value")
  );
  const targets = counters.map((counter) => Number(counter.dataset.target));

  if (
    counters.length > 0 &&
    targets.every((target) => Number.isFinite(target) && target >= 0)
  ) {
    const totalSteps = 50;
    const duration = 2000;
    let currentStep = 0;
    const sectionHeight = progressSection.getBoundingClientRect().height;
    const maxVisibleRatio = Math.min(1, window.innerHeight / sectionHeight);
    const threshold = Math.min(0.5, maxVisibleRatio * 0.9);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          return;
        }

        observer.disconnect();

        const counterInterval = window.setInterval(() => {
          currentStep += 1;

          counters.forEach((counter, index) => {
            const value = Math.min(
              Math.ceil((targets[index] * currentStep) / totalSteps),
              targets[index]
            );
            counter.textContent = String(value);
          });

          if (currentStep >= totalSteps) {
            window.clearInterval(counterInterval);
          }
        }, duration / totalSteps);
      },
      { threshold }
    );

    observer.observe(progressSection);
  }
}

const siteHeader = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");

if (siteHeader && menuToggle) {
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    menuToggle.textContent = "☰";
  };

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    const shouldExpand = !isExpanded;

    menuToggle.setAttribute("aria-expanded", String(shouldExpand));
    menuToggle.setAttribute(
      "aria-label",
      shouldExpand ? "Close navigation menu" : "Open navigation menu"
    );
    menuToggle.textContent = shouldExpand ? "×" : "☰";
  });

  siteHeader
    .querySelectorAll("a, .main-nav button, .nav-actions button")
    .forEach((item) => {
      item.addEventListener("click", closeMenu);
    });

  document.addEventListener("click", (event) => {
    if (
      menuToggle.getAttribute("aria-expanded") === "true" &&
      !siteHeader.contains(event.target)
    ) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      menuToggle.getAttribute("aria-expanded") === "true"
    ) {
      closeMenu();
      menuToggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1023) {
      closeMenu();
    }
  });
}

window.addEventListener("load", () => {
  if (typeof Flickity === "undefined") {
    return;
  }

  const carouselElement = document.querySelector(".testimonials-carousel");

  if (!carouselElement) {
    return;
  }

  const carousel = Flickity.data(carouselElement);
  const previousButton = document.querySelector(".testimonial-arrow-previous");
  const nextButton = document.querySelector(".testimonial-arrow-next");
  const dots = Array.from(document.querySelectorAll(".testimonials-dot"));

  if (!carousel || !previousButton || !nextButton || dots.length === 0) {
    return;
  }

  const lastIndex = dots.length - 1;
  const selectNext = () => {
    const nextIndex =
      carousel.selectedIndex === lastIndex ? 0 : carousel.selectedIndex + 1;
    carousel.select(nextIndex);
  };
  const selectPrevious = () => {
    carousel.select(carousel.selectedIndex === 0 ? lastIndex : carousel.selectedIndex - 1);
  };
  const updateDots = () => {
    dots.forEach((dot, index) => {
      const isSelected = index === carousel.selectedIndex;
      dot.classList.toggle("is-selected", isSelected);
      dot.setAttribute("aria-current", String(isSelected));
    });
  };

  previousButton.addEventListener("click", selectPrevious);
  nextButton.addEventListener("click", selectNext);
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => carousel.select(index));
  });
  carousel.on("select", updateDots);
  updateDots();

  const autoplayInterval = window.setInterval(selectNext, 5000);
  window.addEventListener(
    "pagehide",
    () => window.clearInterval(autoplayInterval),
    { once: true }
  );
});
