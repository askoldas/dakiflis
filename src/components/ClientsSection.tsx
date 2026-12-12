"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ClientReferenceEntry,
  clientsContent,
  ServiceCategoryId,
} from "@/data/siteContent";
import { RevealBlock } from "@/components/RevealBlock";

type FilterOption = "all" | ServiceCategoryId;

const FILTER_OPTIONS: { id: FilterOption; label: string }[] = [
  { id: "all", label: "All disciplines" },
  { id: "industrial-commercial", label: "Industrial & Commercial" },
  { id: "residential", label: "Residential" },
  { id: "specialist-feature", label: "Bespoke & Feature" },
  { id: "bathroom-renovations", label: "Bathroom Renovations" },
];

function PartnerLogo({
  logoId,
  name,
}: {
  logoId: ClientReferenceEntry["logoId"];
  name: string;
}) {
  if (logoId === "skande") {
    return (
      <svg
        viewBox="0 0 240 56"
        width="240"
        height="56"
        role="img"
        aria-label={name}
        className="client-logo-svg"
      >
        <g fill="currentColor">
          <rect x="0" y="10" width="16" height="36" />
          <rect x="20" y="10" width="16" height="16" />
          <rect x="20" y="30" width="16" height="16" fillOpacity="0.32" />
          <text
            x="50"
            y="36"
            fontFamily="inherit"
            fontSize="22"
            fontWeight="800"
            letterSpacing="-0.04em"
          >
            SKANDE
          </text>
        </g>
      </svg>
    );
  }

  if (logoId === "fjord") {
    return (
      <svg
        viewBox="0 0 240 56"
        width="240"
        height="56"
        role="img"
        aria-label={name}
        className="client-logo-svg"
      >
        <g fill="currentColor">
          <polygon points="0,46 18,10 34,10 16,46" />
          <polygon points="22,46 36,18 44,18 30,46" fillOpacity="0.38" />
          <text
            x="56"
            y="31"
            fontFamily="inherit"
            fontSize="24"
            fontWeight="700"
            letterSpacing="0.06em"
          >
            FJORD
          </text>
          <text
            x="57"
            y="45"
            fontFamily="inherit"
            fontSize="10"
            fontWeight="500"
            letterSpacing="0.14em"
            fillOpacity="0.65"
          >
            BYGG &amp; ANLEGG
          </text>
        </g>
      </svg>
    );
  }

  if (logoId === "atelier") {
    return (
      <svg
        viewBox="0 0 240 56"
        width="240"
        height="56"
        role="img"
        aria-label={name}
        className="client-logo-svg"
      >
        <g fill="none" stroke="currentColor" strokeWidth="1.75">
          <rect x="1" y="10" width="36" height="36" />
          <line x1="1" y1="28" x2="37" y2="28" />
          <line x1="19" y1="10" x2="19" y2="46" />
          <path d="M19 28 A18 18 0 0 1 37 46" />
        </g>
        <text
          x="51"
          y="35"
          fill="currentColor"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontSize="23"
          fontWeight="400"
          letterSpacing="0.02em"
        >
          Atelier Vest
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 240 56"
      width="240"
      height="56"
      role="img"
      aria-label={name}
      className="client-logo-svg"
    >
      <g fill="currentColor">
        <polygon points="18,6 35,16 18,26 1,16" />
        <polygon points="1,20 16,29 16,46 1,37" fillOpacity="0.42" />
        <polygon points="35,20 20,29 20,46 35,37" />
        <text
          x="48"
          y="35"
          fontFamily="inherit"
          fontSize="20"
          letterSpacing="-0.02em"
        >
          <tspan fontWeight="700">nordic</tspan>
          <tspan fontWeight="300" fillOpacity="0.78">
            eiendom
          </tspan>
        </text>
      </g>
    </svg>
  );
}

const padIndex = (n: number) => String(n).padStart(2, "0");

export function ClientsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(1);
  const [feedbackIndex, setFeedbackIndex] = useState(0);

  const visibleProjects =
    activeFilter === "all"
      ? clientsContent.projects
      : clientsContent.projects.filter(
          (project) => project.category === activeFilter
        );

  const testimonials = clientsContent.testimonials;
  const activeTestimonial = testimonials[feedbackIndex] ?? testimonials[0];

  const updateScrollBounds = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const tolerance = 4;
    setCanScrollPrev(track.scrollLeft > tolerance);
    setCanScrollNext(
      track.scrollLeft + track.clientWidth < track.scrollWidth - tolerance
    );

    const firstCard = track.querySelector<HTMLElement>(".project-card");
    if (firstCard && visibleProjects.length > 0) {
      const computedGap = parseFloat(getComputedStyle(track).columnGap || "24");
      const step = firstCard.offsetWidth + computedGap;
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);

      if (maxScroll > 0 && track.scrollLeft >= maxScroll - tolerance) {
        setCurrentSlide(visibleProjects.length);
      } else {
        const index = Math.round(track.scrollLeft / step) + 1;
        setCurrentSlide(
          Math.min(visibleProjects.length, Math.max(1, index))
        );
      }
    } else {
      setCurrentSlide(1);
    }
  }, [visibleProjects.length]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    track.scrollTo({ left: 0, behavior: "auto" });
    setCurrentSlide(1);
    const raf = requestAnimationFrame(updateScrollBounds);

    const resizeObserver = new ResizeObserver(() => {
      updateScrollBounds();
    });
    resizeObserver.observe(track);

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
    };
  }, [activeFilter, updateScrollBounds]);

  const scrollCarousel = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;

    const firstCard = track.querySelector<HTMLElement>(".project-card");
    const computedGap = parseFloat(getComputedStyle(track).columnGap || "24");
    const step = firstCard
      ? firstCard.offsetWidth + computedGap
      : track.clientWidth * 0.8;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    track.scrollBy({
      left: direction * step,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  const handleTrackKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollCarousel(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollCarousel(-1);
    }
  };

  const stepFeedback = (direction: -1 | 1) => {
    setFeedbackIndex((current) => {
      const next = current + direction;
      if (next < 0) return 0;
      if (next >= testimonials.length) return testimonials.length - 1;
      return next;
    });
  };

  return (
    <section id="clients" className="clients" aria-labelledby="clients-heading">
      <div className="wrap">
        <div className="clients__header">
          <h2 id="clients-heading" className="type-head">
            {clientsContent.headingLine1}
            <br />
            {clientsContent.headingLine2}
          </h2>
          <p className="type-lead clients__intro">{clientsContent.intro}</p>
        </div>

        <div className="clients__controls">
          <div
            className="filter-row"
            role="group"
            aria-label="Filter projects by service category"
          >
            {FILTER_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                className="filter-btn"
                aria-pressed={activeFilter === option.id}
                onClick={() => setActiveFilter(option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>

          <div
            className="carousel-nav"
            role="group"
            aria-label="Browse selected projects"
          >
            <span className="carousel-counter" aria-live="polite">
              {padIndex(currentSlide)} / {padIndex(visibleProjects.length)}
            </span>
            <button
              type="button"
              className="carousel-arrow"
              aria-label="Previous projects"
              disabled={!canScrollPrev}
              onClick={() => scrollCarousel(-1)}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12.5 4.5L7 10L12.5 15.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="square"
                />
              </svg>
            </button>
            <button
              type="button"
              className="carousel-arrow"
              aria-label="Next projects"
              disabled={!canScrollNext}
              onClick={() => scrollCarousel(1)}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M7.5 4.5L13 10L7.5 15.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="square"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        className="projects-carousel"
        role="region"
        aria-roledescription="carousel"
        aria-label="Selected projects"
        tabIndex={0}
        onScroll={updateScrollBounds}
        onKeyDown={handleTrackKeyDown}
      >
        {visibleProjects.map((project) => (
          <article key={project.id} className="project-card">
            <figure className="project-card__media" style={{ margin: 0 }}>
              <img
                src={project.image}
                alt={project.imageAlt}
                width={1200}
                height={900}
                loading="lazy"
                decoding="async"
              />
            </figure>

            <div className="project-card__meta">
              <span>{project.categoryLabel}</span>
              <span>{project.format}</span>
            </div>

            <h3 className="project-card__title">{project.title}</h3>
            <p className="project-card__summary">{project.summary}</p>
          </article>
        ))}
      </div>

      <div className="wrap">
        {/* Row 1: Trusted by (minimalist hairline-divided monochrome strip) */}
        <RevealBlock className="clients-references-row">
          <h3 className="clients-row-label">Trusted by</h3>
          <div className="client-strip">
            {clientsContent.clientReferences.map((item) => (
              <div key={item.id} className="client-strip__item">
                <div className="client-strip__logo">
                  <PartnerLogo logoId={item.logoId} name={item.name} />
                </div>
                <p className="client-strip__sector">{item.sector}</p>
              </div>
            ))}
          </div>
        </RevealBlock>

        {/* Row 2: Client feedback (editorial endorsement layout) */}
        <RevealBlock className="feedback-row">
          <div className="feedback-bar">
            <h3 className="clients-row-label">Client feedback</h3>

            <div className="feedback-controls">
              <span className="feedback-counter" aria-live="polite">
                {padIndex(feedbackIndex + 1)} / {padIndex(testimonials.length)}
              </span>
              <button
                type="button"
                className="feedback-arrow"
                aria-label="Previous client feedback"
                disabled={feedbackIndex === 0}
                onClick={() => stepFeedback(-1)}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M15.5 10H4.5M4.5 10L9 5.5M4.5 10L9 14.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="square"
                  />
                </svg>
              </button>
              <button
                type="button"
                className="feedback-arrow"
                aria-label="Next client feedback"
                disabled={feedbackIndex === testimonials.length - 1}
                onClick={() => stepFeedback(1)}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4.5 10H15.5M15.5 10L11 5.5M15.5 10L11 14.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="square"
                  />
                </svg>
              </button>
            </div>
          </div>

          <div className="feedback-stage">
            <div className="feedback-author">
              <p className="feedback-author__name">
                {activeTestimonial.attribution}
              </p>
              <p className="feedback-author__role">
                {activeTestimonial.projectType}
              </p>
            </div>

            <blockquote className="feedback-quote">
              {activeTestimonial.quote}
            </blockquote>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
