import { contactContent, siteMeta } from "@/data/siteContent";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer__top">
          <p className="site-footer__note">{contactContent.footerStatement}</p>

          <div className="site-footer__contact">
            <a
              href={`mailto:${contactContent.emailValue}`}
              className="site-footer__link"
            >
              {contactContent.emailValue}
            </a>
            <a
              href={`tel:${contactContent.phoneValue.replace(/\s+/g, "")}`}
              className="site-footer__link"
            >
              {contactContent.phoneValue}
            </a>
          </div>
        </div>

        <a
          href="#top"
          className="site-footer__wordmark"
          aria-label={`${siteMeta.brandName} — return to top of page`}
        >
          <img
            src={siteMeta.logoImage}
            alt={siteMeta.brandName}
            width={1024}
            height={240}
            className="site-footer__logo-img"
            loading="lazy"
            decoding="async"
          />
        </a>

        <div className="site-footer__bottom">
          <p className="site-footer__copyright">
            © 2026 {siteMeta.brandName}. All rights reserved.
          </p>

          <nav className="site-footer__links" aria-label="Footer navigation">
            {siteMeta.navigation.map((item) => (
              <a key={item.href} href={item.href} className="site-footer__link">
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
