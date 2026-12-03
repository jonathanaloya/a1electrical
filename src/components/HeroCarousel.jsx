import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { HERO_SLIDES } from "../data/heroSlides.js";

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [fading, setFading] = useState(false);
  const timerRef = useRef(null);

  function restartTimer() {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setIndex((prev) => {
        const next = (prev + 1) % HERO_SLIDES.length;
        setFading(true);
        setTimeout(() => setFading(false), 300);
        return next;
      });
    }, 5000);
  }

  useEffect(() => {
    restartTimer();
    return () => clearInterval(timerRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleDotClick(i) {
    setFading(true);
    setTimeout(() => {
      setIndex(i);
      setFading(false);
    }, 300);
    restartTimer();
  }

  const slide = HERO_SLIDES[index];

  return (
    <section className="hero home-hero home-page-hero">
      <div className="home-hero-frame">
        <img
          className="home-hero-image"
          style={{ opacity: fading ? 0 : 1 }}
          src={slide.img}
          alt={slide.imageAlt || slide.heading}
          fetchPriority="high"
          decoding="async"
        />
        <div className="home-hero-image-shade" aria-hidden="true" />
        <div className="home-hero-content">
          <div className="eyebrow" style={{ opacity: fading ? 0 : 1 }}>
            {slide.eyebrow}
          </div>
          <h1 style={{ opacity: fading ? 0 : 1 }}>{slide.heading}</h1>
          <p className="lead" style={{ opacity: fading ? 0 : 1 }}>
            {slide.lead}
          </p>
          <Link
            to={slide.btnHref}
            className="btn-hero"
            style={{ opacity: fading ? 0 : 1 }}
          >
            {slide.btnText}
          </Link>
          <div
            className="home-hero-dots"
            aria-label="Choose a featured message"
          >
            {HERO_SLIDES.map((_, i) => (
              <button
                type="button"
                key={i}
                className={i === index ? "active" : ""}
                onClick={() => handleDotClick(i)}
                aria-label={`Show featured message ${i + 1}`}
                aria-pressed={i === index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
