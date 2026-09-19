import { useEffect, useRef, useState } from "react";
import { useScroll } from "framer-motion";
import "./v3.css";
import AmbientField from "./components/AmbientField.jsx";
import LightningFlash from "./components/LightningFlash.jsx";
import NavbarV3 from "./components/NavbarV3.jsx";
import MediaGalleryV3 from "./components/MediaGalleryV3.jsx";
import FooterV3 from "./components/FooterV3.jsx";

const THEME_STORAGE_KEY = "v3-theme";

function getInitialTheme() {
  if (typeof window === "undefined") return "dark";
  const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
  return saved === "light" ? "light" : "dark";
}

export default function MediaV3() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [thunderEnabled, setThunderEnabled] = useState(false);
  const audioContextRef = useRef(null);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    document.title = "Media · The Moisture Conference";
  }, []);

  useEffect(() => {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  }

  function toggleThunder() {
    if (!thunderEnabled) {
      audioContextRef.current ??= new (
        window.AudioContext || window.webkitAudioContext
      )();
      if (audioContextRef.current.state === "suspended") {
        audioContextRef.current.resume();
      }
    }
    setThunderEnabled((v) => !v);
  }

  return (
    <div className="v3-page" data-theme={theme}>
      <AmbientField progress={scrollYProgress} />
      <LightningFlash
        progress={scrollYProgress}
        thunderEnabled={thunderEnabled}
        audioContextRef={audioContextRef}
      />
      <NavbarV3
        theme={theme}
        onToggleTheme={toggleTheme}
        thunderEnabled={thunderEnabled}
        onToggleThunder={toggleThunder}
      />
      <main>
        <MediaGalleryV3 />
      </main>
      <FooterV3 />
    </div>
  );
}
