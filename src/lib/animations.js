export const slideUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      ease: [0.6, -0.05, 0.01, 0.99],
      duration: 0.7,
    },
  },
};

export const slideLeft = {
  hidden: { opacity: 0, x: -100 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      ease: [0.6, -0.05, 0.01, 0.99],
      duration: 0.8,
    },
  },
};

export const slideRight = {
  hidden: { opacity: 0, x: 100 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      ease: [0.6, -0.05, 0.01, 0.99],
      duration: 0.8,
    },
  },
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

export const buttonHover = {
  rest: {
    scale: 1,
    transition: {
      ease: "easeInOut",
      duration: 0.2,
    },
  },
  hover: {
    scale: 1.08,
    transition: {
      ease: "easeInOut",
      duration: 0.2,
    },
  },
  tap: {
    scale: 0.95,
  },
};

export const viewport = {
  once: true,
  amount: 0.1,
};

export const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      ease: "easeOut",
      duration: 0.5,
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      ease: "easeIn",
      duration: 0.3,
    },
  },
};
