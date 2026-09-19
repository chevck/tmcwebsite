import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { IconClose, IconImage } from "../../components/icons.jsx";
import RevealV3 from "./RevealV3.jsx";
import "./MediaGalleryV3.css";

import gallery01 from "../../assets/gallery/gallery-01.jpg";
import gallery02 from "../../assets/gallery/gallery-02.jpg";
import gallery03 from "../../assets/gallery/gallery-03.jpg";
import gallery04 from "../../assets/gallery/gallery-04.jpg";
import gallery05 from "../../assets/gallery/gallery-05.jpg";
import gallery06 from "../../assets/gallery/gallery-06.jpg";
import gallery07 from "../../assets/gallery/gallery-07.jpg";
import gallery08 from "../../assets/gallery/gallery-08.jpg";
import gallery09 from "../../assets/gallery/gallery-09.jpg";
import gallery10 from "../../assets/gallery/gallery-10.jpg";
import gallery11 from "../../assets/gallery/gallery-11.jpg";
import gallery12 from "../../assets/gallery/gallery-12.jpg";
import gallery13 from "../../assets/gallery/gallery-13.jpg";

// Drop event photos in src/assets/gallery/, import them here, and add an
// entry below — { src, alt }. The grid and lightbox both work off this
// array, so that's the only thing that needs touching to publish photos.
const PHOTOS = [
  { src: gallery01, alt: "A moment from THE MOISTURE CONFERENCE" },
  { src: gallery02, alt: "A moment from THE MOISTURE CONFERENCE" },
  { src: gallery03, alt: "A moment from THE MOISTURE CONFERENCE" },
  { src: gallery04, alt: "A moment from THE MOISTURE CONFERENCE" },
  { src: gallery05, alt: "A moment from THE MOISTURE CONFERENCE" },
  { src: gallery06, alt: "A moment from THE MOISTURE CONFERENCE" },
  { src: gallery07, alt: "A moment from THE MOISTURE CONFERENCE" },
  { src: gallery08, alt: "A moment from THE MOISTURE CONFERENCE" },
  { src: gallery09, alt: "A moment from THE MOISTURE CONFERENCE" },
  { src: gallery10, alt: "A moment from THE MOISTURE CONFERENCE" },
  { src: gallery11, alt: "A moment from THE MOISTURE CONFERENCE" },
  { src: gallery12, alt: "A moment from THE MOISTURE CONFERENCE" },
  { src: gallery13, alt: "A moment from THE MOISTURE CONFERENCE" },
];

// Deters casual right-click-save / long-press-save / drag-out. Not real
// protection — anyone who opens dev tools or the network tab can still
// get the file — just removes the one-click ways to grab it.
function blockContextMenu(event) {
  event.preventDefault();
}

export default function MediaGalleryV3() {
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    if (activeIndex === null) return undefined;

    function handleKey(event) {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") {
        setActiveIndex((i) => (i + 1) % PHOTOS.length);
      }
      if (event.key === "ArrowLeft") {
        setActiveIndex((i) => (i - 1 + PHOTOS.length) % PHOTOS.length);
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex]);

  return (
    <section id="top" className="v3-section v3-media">
      <div className="v3-container">
        <RevealV3 as="div" className="v3-section-head">
          <p className="v3-eyebrow">
            <span className="v3-eyebrow-dot" />
            From The Gathering
          </p>
          <h1>The Moisture Conference, in pictures.</h1>
          <p>
            Faces, conversations, and the room itself — captured on the day.
          </p>
        </RevealV3>

        {PHOTOS.length === 0 ? (
          <div className="v3-bezel v3-media-empty">
            <div className="v3-bezel-core v3-media-empty-core">
              <div className="v3-media-empty-icon">
                <IconImage />
              </div>
              <h3>Photos are on their way.</h3>
              <p>
                We&rsquo;re still pulling the best shots from the day &mdash;
                check back soon.
              </p>
            </div>
          </div>
        ) : (
          <div className="v3-media-grid">
            {PHOTOS.map((photo, index) => (
              <RevealV3
                as="button"
                key={photo.src}
                type="button"
                className="v3-media-tile"
                delay={(index % 6) * 60}
                onClick={() => setActiveIndex(index)}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  draggable={false}
                  onContextMenu={blockContextMenu}
                />
              </RevealV3>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            className="v3-media-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setActiveIndex(null)}
          >
            <button
              type="button"
              className="v3-media-lightbox-close"
              aria-label="Close"
              onClick={() => setActiveIndex(null)}
            >
              <IconClose />
            </button>
            <motion.img
              key={PHOTOS[activeIndex].src}
              src={PHOTOS[activeIndex].src}
              alt={PHOTOS[activeIndex].alt}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              draggable={false}
              onContextMenu={blockContextMenu}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
