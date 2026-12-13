import { SiteDictionary } from "@/data/siteContent";
import { RevealBlock } from "@/components/RevealBlock";

interface AboutSectionProps {
  aboutContent: SiteDictionary["aboutContent"];
}

export function AboutSection({ aboutContent }: AboutSectionProps) {
  return (
    <section id="about" className="about" aria-labelledby="about-heading">
      <div className="wrap about__grid">
        <div className="about__left">
          <h2 id="about-heading" className="type-head">
            {aboutContent.headingLine1}
            <br />
            {aboutContent.headingLine2}
          </h2>

          <figure className="about__portrait" style={{ margin: 0 }}>
            <img
              src={aboutContent.image}
              alt={aboutContent.imageAlt}
              width={960}
              height={1280}
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>

        <RevealBlock className="about__right">
          <p className="type-lead about__lead">{aboutContent.leadStatement}</p>

          <div className="about__narrative">
            {aboutContent.paragraphs.map((paragraph, index) => (
              <p key={index} className="type-body">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="about__principles">
            {aboutContent.principles.map((item) => (
              <div key={item.title} className="about__principle">
                <h3 className="about__principle-title">{item.title}</h3>
                <p className="about__principle-detail">{item.detail}</p>
              </div>
            ))}
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
