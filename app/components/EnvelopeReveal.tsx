"use client";

import { useEffect, useState } from "react";

export default function EnvelopeReveal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isEnvelopeVisible, setIsEnvelopeVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsEnvelopeVisible(true);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className={`envelope-reveal ${isOpen ? "has-open-envelope" : ""}`}>
      <p className="arrival-message">Leveled érkezett Katalintól és Zsombortól!</p>
      <div
        className={`envelope-stage ${isEnvelopeVisible ? "envelope-is-visible" : ""} ${
          isOpen ? "is-open" : ""
        }`}
        role="button"
        tabIndex={isEnvelopeVisible ? 0 : -1}
        aria-label={isOpen ? "A boríték nyitva van" : "Boríték kinyitása"}
        aria-pressed={isOpen}
        aria-hidden={!isEnvelopeVisible}
        onMouseEnter={() => setIsOpen(true)}
        onClick={() => setIsOpen(true)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setIsOpen(true);
          }
        }}
      >
        <div className="envelope-scene" aria-hidden="true">
          <div className="save-card">
            <div className="monogram card-monogram-image" />
            <p className="save-card-names">Katalin &amp; Zsombor</p>
            <p className="save-card-invitation">
              Kedves Meghívottak!
              Szeretettel meghívunk benneteket, hogy velünk együtt ünnepeljétek
              szerelmünk és közös életünk egyik legszebb napját. Gyertek el, különben lemaradtok egy fergeteges buliról! hihi
            </p>
            <strong className="save-card-date">2027.08.14.</strong>
            <em className="save-card-place">Esztergom</em>
          </div>

          <div className="envelope">
            <div className="envelope-back" />
            <div className="envelope-pocket-shadow" />
            <div className="envelope-front" />
            <div className="envelope-body-floral envelope-body-floral-left" />
            <div className="envelope-body-floral envelope-body-floral-right" />
            <div className="envelope-flap" />
            <div className="envelope-seal">
              <div className="seal-monogram-image" />
            </div>
          </div>
        </div>
      </div>
      <a
        className="envelope-scroll-cue"
        href="#reszletek"
        aria-label="Tovább az esküvő részleteihez"
        aria-hidden={!isOpen}
        tabIndex={isOpen ? 0 : -1}
      >
        <span aria-hidden="true">⌄</span>
      </a>
    </div>
  );
}
