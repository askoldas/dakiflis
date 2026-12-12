import { servicesContent, siteMeta } from "@/data/siteContent";

const DISCIPLINE_LINKS = [
  {
    id: "service-commercial-heading",
    title: servicesContent.items[0].title,
  },
  {
    id: "service-residential-heading",
    title: servicesContent.items[1].title,
  },
  {
    id: "service-specialist-heading",
    title: servicesContent.items[2].title,
  },
  {
    id: "service-bathroom-heading",
    title: servicesContent.items[3].title,
  },
];

export function HeroSection() {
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
              Explore services
            </a>
          </div>
        </div>
      </div>

      <div className="wrap hero__meta-row hero__fade">
        <nav className="hero__discipline-bar" aria-label="Service disciplines">
          {DISCIPLINE_LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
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
