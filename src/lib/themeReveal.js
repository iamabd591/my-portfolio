const paletteBackground = (theme) => {
  const name = theme === "light" ? "--palette-bg-light" : "--palette-bg-dark";
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
};

export const getRevealOrigin = (event) => {
  if (event?.currentTarget instanceof HTMLElement) {
    const rect = event.currentTarget.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
  }

  if (typeof event?.clientX === "number" && typeof event?.clientY === "number") {
    return { x: event.clientX, y: event.clientY };
  }

  return {
    x: window.innerWidth - 48,
    y: 48,
  };
};

const endRadiusFrom = (x, y) =>
  Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

const runOverlayReveal = ({ x, y, nextTheme, onDone }) => {
  const overlay = document.createElement("div");
  overlay.className = "theme-reveal-overlay";
  overlay.style.background = paletteBackground(nextTheme);

  const endRadius = endRadiusFrom(x, y);
  overlay.style.clipPath = `circle(0px at ${x}px ${y}px)`;
  document.body.appendChild(overlay);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      overlay.style.clipPath = `circle(${endRadius}px at ${x}px ${y}px)`;
    });
  });

  let settled = false;
  const finish = () => {
    if (settled) return;
    settled = true;
    overlay.removeEventListener("transitionend", finish);
    onDone();
    overlay.remove();
  };

  overlay.addEventListener("transitionend", finish);
  window.setTimeout(finish, 900);
};

const runViewTransition = ({ x, y, commit }) => {
  const transition = document.startViewTransition(commit);

  transition.ready
    .then(() => {
      const endRadius = endRadiusFrom(x, y);
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          pseudoElement: "::view-transition-new(root)",
          easing: "cubic-bezier(0.4, 0, 0.2, 1)",
          duration: 700,
        }
      );
    })
    .catch(() => {});

  return transition.finished;
};

export const revealTheme = ({ event, nextTheme, commit }) => {
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReduced) {
    commit();
    return Promise.resolve();
  }

  const { x, y } = getRevealOrigin(event);

  if (typeof document.startViewTransition === "function") {
    return runViewTransition({ x, y, commit });
  }

  return new Promise((resolve) => {
    runOverlayReveal({
      x,
      y,
      nextTheme,
      onDone: () => {
        commit();
        resolve();
      },
    });
  });
};
