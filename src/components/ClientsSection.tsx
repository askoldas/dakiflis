"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { clientsContent, ServiceCategoryId } from "@/data/siteContent";
import { RevealBlock } from "@/components/RevealBlock";

type FilterOption = "all" | ServiceCategoryId;

const FILTER_OPTIONS: { id: FilterOption; label: string }[] = [
  { id: "all", label: "All disciplines" },
  { id: "industrial-commercial", label: "Industrial & Commercial" },
  { id: "residential", label: "Residential" },
  { id: "specialist-feature", label: "Specialist Feature" },
  { id: "bathroom-renovations", label: "Bathroom Renovations" },
];

export function ClientsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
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
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    track.scrollTo({ left: 0, behavior: "auto" });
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
        {/* Row 1: Client references */}
        <RevealBlock className="clients-references-row">
          <h3 className="clients-row-label">Client references</h3>
          <div className="client-slots-row">
            {clientsContent.clientPlaceholders.map((item) => (
              <div key={item.slot} className="client-slot">
                <p className="client-slot__name">{item.slot}</p>
                <p className="client-slot__status">{item.status}</p>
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
                {feedbackIndex + 1} / {testimonials.length}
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
