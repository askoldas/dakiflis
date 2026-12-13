import { SiteDictionary } from "@/data/siteContent";

interface HeroSectionProps {
  siteMeta: SiteDictionary["siteMeta"];
  services: SiteDictionary["servicesContent"]["items"];
}

export function HeroSection({ siteMeta, services }: HeroSectionProps) {
  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <div className="hero__tile-lines" aria-hidden="true" />

      <div className="wrap hero__top-band">
        <h1 id="hero-heading" className="type-display hero__title">
          <span className="hero__line">
            <span
              className="hero__line-inner"
              style={{ "--line-i": 0 } as React.CSSProperties}
            >
              {siteMeta.heroHeadlineLine1}
            </span>
          </span>
          <span className="hero__line">
            <span
              className="hero__line-inner"
              style={{ "--line-i": 1 } as React.CSSProperties}
            >
              {siteMeta.heroHeadlineLine2}
            </span>
          </span>
        </h1>

        <div className="hero__copy-col hero__fade">
          <p className="type-lead hero__supporting">
            {siteMeta.heroSupporting}
          </p>

          <div className="hero__actions">
            <a href="#contact" className="btn-primary">
              {siteMeta.heroCta}
            </a>
            <a href="#services" className="hero__secondary-link">
              {siteMeta.heroSecondaryCta}
            </a>
          </div>
        </div>
      </div>

      <div className="wrap hero__meta-row hero__fade">
        <nav
          className="hero__discipline-bar"
          aria-label={siteMeta.disciplinesAriaLabel}
        >
          {services.map((item) => (
            <a
              key={item.id}
              href={`#${item.anchorId}`}
              className="hero__discipline-link"
            >
              {item.title}
            </a>
          ))}
        </nav>
      </div>

      <div className="wrap hero__media-wrap">
        <figure className="hero__media-col hero__media-reveal" style={{ margin: 0 }}>
          <img
            src={siteMeta.heroImage}
            alt={siteMeta.heroImageAlt}
            width={1920}
            height={1080}
            fetchPriority="high"
            decoding="async"
          />
        </figure>
      </div>
    </section>
  );
}
