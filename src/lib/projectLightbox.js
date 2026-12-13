import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Slideshow from "yet-another-react-lightbox/plugins/slideshow";
import Zoom from "yet-another-react-lightbox/plugins/zoom";

export const lightboxPlugins = [Zoom, Slideshow, Thumbnails];

export const lightboxStyles = {
  container: {
    backgroundColor: "var(--lightbox-bg)",
    backdropFilter: "blur(20px)",
    position: "fixed",
    zIndex: 9999,
    inset: 0,
  },
  slide: {
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
    padding: "20px",
  },
  button: {
    boxShadow: "0 2px 10px rgb(0 0 0 / 0.3)",
    backgroundColor: "var(--lightbox-button)",
    color: "var(--lightbox-foreground)",
    transition: "all 0.2s ease",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: "50%",
    cursor: "pointer",
    fontSize: "18px",
    display: "flex",
    height: "44px",
    border: "none",
    width: "44px",
  },
  buttonHover: {
    backgroundColor: "var(--lightbox-button-hover)",
    transform: "scale(1.05)",
  },
  buttonActive: {
    backgroundColor: "var(--lightbox-button-active)",
    transform: "scale(0.95)",
  },
  toolbar: {
    backgroundColor: "var(--lightbox-toolbar)",
    backdropFilter: "blur(10px)",
    borderRadius: "8px",
    padding: "8px",
    margin: "16px",
  },
};

export const lightboxSettings = {
  thumbnails: {
    position: "bottom",
    showToggle: false,
    borderRadius: 4,
    width: 120,
    padding: 0,
    height: 80,
    border: 1,
    gap: 16,
  },
  zoom: {
    wheelZoomDistanceFactor: 100,
    pinchZoomDistanceFactor: 100,
    keyboardMoveDistance: 50,
    doubleClickMaxStops: 2,
    doubleClickDelay: 300,
    maxZoomPixelRatio: 3,
    zoomInMultiplier: 2,
    doubleTapDelay: 300,
    scrollToZoom: true,
  },
  slideshow: {
    autoplay: false,
    delay: 5000,
  },
  controller: { closeOnBackdropClick: true },
  carousel: { finite: true, preload: 2 },
  animation: { fade: 300, swipe: 300 },
};
