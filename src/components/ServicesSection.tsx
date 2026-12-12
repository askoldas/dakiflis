"use client";

import { useState } from "react";
import { servicesContent } from "@/data/siteContent";
import { RevealBlock } from "@/components/RevealBlock";

function GeometryDiagram({
  pattern,
}: {
  pattern: "herringbone" | "mitered" | "mosaic" | "bookmatched";
}) {
  if (pattern === "herringbone") {
    return (
      <svg
        viewBox="0 0 240 240"
        width="240"
        height="240"
        role="img"
        aria-label="Herringbone 45-degree axial tile layout diagram"
      >
        <g fill="none" stroke="#F4F4F3" strokeWidth="1.5">
          <rect x="20" y="20" width="200" height="200" stroke="#525250" />
          <path d="M40 120 L80 80 L100 100 L60 140 Z" fill="#1E1E1D" />
          <path d="M80 80 L120 120 L100 140 L60 100 Z" fill="#2A2A28" />
          <path d="M100 100 L140 60 L160 80 L120 120 Z" fill="#1E1E1D" />
          <path d="M140 60 L180 100 L160 120 L120 80 Z" fill="#2A2A28" />
          <path d="M80 160 L120 120 L140 140 L100 180 Z" fill="#1E1E1D" />
          <path d="M120 120 L160 160 L140 180 L100 140 Z" fill="#2A2A28" />
          <line x1="120" y1="20" x2="120" y2="220" stroke="#737373" strokeDasharray="4 4" />
        </g>
      </svg>
    );
  }

  if (pattern === "mitered") {
    return (
      <svg
        viewBox="0 0 240 240"
        width="240"
        height="240"
        role="img"
        aria-label="45-degree mitered corner stone joint diagram"
      >
        <g fill="none" stroke="#F4F4F3" strokeWidth="1.5">
          <polygon points="36,48 168,48 192,72 60,72" fill="#2A2A28" />
          <polygon points="168,48 192,72 192,204 168,180" fill="#1E1E1D" />
          <line x1="168" y1="48" x2="192" y2="72" stroke="#F4F4F3" strokeWidth="2.5" />
          <polygon points="36,72 168,72 168,204 36,204" stroke="#525250" />
          <line x1="36" y1="138" x2="168" y2="138" stroke="#525250" />
          <line x1="192" y1="138" x2="168" y2="120" stroke="#525250" />
        </g>
      </svg>
    );
  }

  if (pattern === "mosaic") {
    return (
      <svg
        viewBox="0 0 240 240"
        width="240"
        height="240"
        role="img"
        aria-label="Calibrated mosaic sheet stagger and radius diagram"
      >
        <g fill="none" stroke="#F4F4F3" strokeWidth="1.25">
          {Array.from({ length: 6 }).map((_, row) =>
            Array.from({ length: 6 }).map((__, col) => {
              const x = 36 + col * 28 + (row % 2 === 1 ? 6 : 0);
              const y = 36 + row * 28;
              return (
                <rect
                  key={`${row}-${col}`}
                  x={Math.min(x, 180)}
                  y={y}
                  width="22"
                  height="22"
                  fill={(row + col) % 2 === 0 ? "#242422" : "#161615"}
                />
              );
            })
          )}
          <path d="M24 210 Q120 175 216 210" stroke="#737373" strokeWidth="1.5" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 240 240"
      width="240"
      height="240"
      role="img"
      aria-label="Large-format rectified slab layout diagram"
    >
      <g fill="none" stroke="#F4F4F3" strokeWidth="1.5">
        <rect x="28" y="28" width="92" height="184" fill="#1E1E1D" />
        <rect x="120" y="28" width="92" height="184" fill="#262624" />
        <line x1="28" y1="120" x2="212" y2="120" stroke="#525250" />
        <path d="M55 48 C78 88, 92 140, 120 165" stroke="#737373" />
        <path d="M185 48 C162 88, 148 140, 120 165" stroke="#737373" />
      </g>
    </svg>
  );
}

export function ServicesSection() {
  const [activeTechniqueId, setActiveTechniqueId] = useState(
    servicesContent.featureTechniques[0].id
  );

  const commercial = servicesContent.items[0];
  const residential = servicesContent.items[1];
  const specialist = servicesContent.items[2];
  const bathroom = servicesContent.items[3];

  const techniques = servicesContent.featureTechniques;
  const activeIndex = Math.max(
    0,
    techniques.findIndex((tech) => tech.id === activeTechniqueId)
  );
  const activeTechnique = techniques[activeIndex] ?? techniques[0];

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      const next = techniques[(index + 1) % techniques.length];
      setActiveTechniqueId(next.id);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      const prev = techniques[(index - 1 + techniques.length) % techniques.length];
      setActiveTechniqueId(prev.id);
    }
  };

  return (
    <section id="services" className="services" aria-labelledby="services-heading">
      <div className="wrap services__header">
        <h2 id="services-heading" className="type-head">
          {servicesContent.headingLine1}
          <br />
          {servicesContent.headingLine2}
        </h2>
        <p className="type-lead services__intro">{servicesContent.intro}</p>
      </div>

      {/* 1. Industrial & Commercial Tiling */}
      <article
        className="service-split service-split--left-media"
        aria-labelledby="service-commercial-heading"
      >
        <figure className="service-split__media" style={{ margin: 0 }}>
          <img
            src={commercial.image}
            alt={commercial.imageAlt}
            width={commercial.imageWidth}
            height={commercial.imageHeight}
            loading="lazy"
            decoding="async"
          />
        </figure>

        <RevealBlock className="service-split__body">
          <h3 id="service-commercial-heading" className="type-subhead">
            {commercial.title}
          </h3>
          <p className="type-lead service-split__summary">
            {commercial.summary}
          </p>
          <p className="type-body service-split__positioning">
            {commercial.positioning}
          </p>
          <ul className="service-scope-list">
            {commercial.scope.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </RevealBlock>
      </article>

      {/* 2. Residential Tiling */}
      <article
        className="service-split service-split--right-media"
        aria-labelledby="service-residential-heading"
      >
        <RevealBlock className="service-split__body">
          <h3 id="service-residential-heading" className="type-subhead">
            {residential.title}
          </h3>
          <p className="type-lead service-split__summary">
            {residential.summary}
          </p>
          <p className="type-body service-split__positioning">
            {residential.positioning}
          </p>
          <ul className="service-scope-list">
            {residential.scope.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </RevealBlock>

        <figure className="service-split__media" style={{ margin: 0 }}>
          <img
            src={residential.image}
            alt={residential.imageAlt}
            width={residential.imageWidth}
            height={residential.imageHeight}
            loading="lazy"
            decoding="async"
          />
        </figure>
      </article>

      {/* 3. Bespoke & Feature Tiling — Distinctive Visual & Interactive Moment */}
      <article
        className="feature-showcase"
        aria-labelledby="service-specialist-heading"
      >
        <div className="tile-lines-dark" aria-hidden="true" />
        <div className="wrap feature-showcase__grid">
          <figure className="feature-showcase__media" style={{ margin: 0 }}>
            <img
              src={specialist.image}
              alt={specialist.imageAlt}
              width={specialist.imageWidth}
              height={specialist.imageHeight}
              loading="lazy"
              decoding="async"
            />
          </figure>

          <div className="feature-showcase__content">
            <h3 id="service-specialist-heading" className="type-head">
              {specialist.title}
            </h3>

            <p className="type-lead feature-showcase__lead">
              {specialist.summary}
            </p>

            <div
              className="technique-tabs"
              role="tablist"
              aria-label="Bespoke tiling detailing methods"
            >
              {techniques.map((tech, index) => (
                <button
                  key={tech.id}
                  id={`technique-tab-${tech.id}`}
                  type="button"
                  role="tab"
                  aria-selected={tech.id === activeTechnique.id}
                  aria-controls={`technique-panel-${tech.id}`}
                  tabIndex={tech.id === activeTechnique.id ? 0 : -1}
                  className="technique-tab"
                  onClick={() => setActiveTechniqueId(tech.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                >
                  {tech.label}
                </button>
              ))}
            </div>

            <div
              id={`technique-panel-${activeTechnique.id}`}
              className="technique-panel"
              role="tabpanel"
              aria-labelledby={`technique-tab-${activeTechnique.id}`}
              tabIndex={0}
            >
              <div className="technique-panel__info">
                <h4 className="technique-panel__title">
                  {activeTechnique.title}
                </h4>
                <p className="technique-panel__desc">
                  {activeTechnique.description}
                </p>

                <div className="technique-specs">
                  <div className="technique-spec">
                    <span className="technique-spec__label">
                      Joint tolerance
                    </span>
                    <span className="technique-spec__value">
                      {activeTechnique.jointTolerance}
                    </span>
                  </div>
                  <div className="technique-spec">
                    <span className="technique-spec__label">Preparation</span>
                    <span className="technique-spec__value">
                      {activeTechnique.substrateNote}
                    </span>
                  </div>
                  <div className="technique-spec">
                    <span className="technique-spec__label">
                      Typical application
                    </span>
                    <span className="technique-spec__value">
                      {activeTechnique.application}
                    </span>
                  </div>
                </div>
              </div>

              <div className="technique-diagram">
                <GeometryDiagram pattern={activeTechnique.patternType} />
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* 4. Bathroom Renovations (with Plumbing & Sanitary Installation) */}
      <article
        className="bathroom-chapter"
        aria-labelledby="service-bathroom-heading"
      >
        <div className="wrap bathroom-chapter__layout">
          <RevealBlock className="bathroom-chapter__copy">
            <h3 id="service-bathroom-heading" className="type-subhead">
              {bathroom.title}
            </h3>
            <p className="type-lead">{bathroom.summary}</p>
            <p className="type-body" style={{ color: "var(--muted)" }}>
              {bathroom.positioning}
            </p>
            <ul className="bathroom-chapter__scope">
              {bathroom.scope.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </RevealBlock>

          <figure className="bathroom-chapter__media" style={{ margin: 0 }}>
            <img
              src={bathroom.image}
              alt={bathroom.imageAlt}
              width={bathroom.imageWidth}
              height={bathroom.imageHeight}
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </article>
    </section>
  );
}
