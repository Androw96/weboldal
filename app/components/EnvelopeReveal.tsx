"use client";

import { useEffect, useState } from "react";

export default function EnvelopeReveal() {
  const [isHoverOpen, setIsHoverOpen] = useState(false);
  const [isTouchOpen, setIsTouchOpen] = useState(false);
  const [isEnvelopeVisible, setIsEnvelopeVisible] = useState(false);
  const isOpen = isHoverOpen || isTouchOpen;
  const canUseHover = () =>
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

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
        aria-label="Boríték kinyitása"
        aria-pressed={isOpen}
        aria-hidden={!isEnvelopeVisible}
        onMouseEnter={() => {
          if (canUseHover()) {
            setIsHoverOpen(true);
          }
        }}
        onMouseLeave={() => setIsHoverOpen(false)}
        onClick={() => setIsTouchOpen((open) => !open)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setIsTouchOpen((open) => !open);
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
    </div>
  );
}
