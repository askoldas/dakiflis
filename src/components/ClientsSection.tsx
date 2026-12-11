"use client";

import { useState } from "react";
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

  const visibleProjects =
    activeFilter === "all"
      ? clientsContent.projects
      : clientsContent.projects.filter(
          (project) => project.category === activeFilter
        );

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

        <div className="projects-grid">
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

        <RevealBlock className="clients-bottom">
          <div>
            <h3 className="type-subhead" style={{ marginBottom: "1.5rem" }}>
              Client references
            </h3>
            <div className="client-slots">
              {clientsContent.clientPlaceholders.map((item) => (
                <div key={item.slot} className="client-slot">
                  <p className="client-slot__name">{item.slot}</p>
                  <p className="client-slot__status">{item.status}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="type-subhead" style={{ marginBottom: "1.5rem" }}>
              Client feedback
            </h3>
            <div className="testimonials-stack">
              {clientsContent.testimonials.map((entry) => (
                <article key={entry.id} className="testimonial-card">
                  <blockquote>“{entry.quote}”</blockquote>
                  <div className="testimonial-card__footer">
                    <span>{entry.attribution}</span>
                    <span>{entry.projectType}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
