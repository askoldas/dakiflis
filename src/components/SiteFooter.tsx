import { contactContent, siteMeta } from "@/data/siteContent";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="site-footer__note">{contactContent.footerStatement}</p>

        <div className="site-footer__stage">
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

          <nav className="site-footer__links" aria-label="Footer navigation">
            {siteMeta.navigation.map((item) => (
              <a key={item.href} href={item.href} className="site-footer__link">
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copyright">
            © 2026 {siteMeta.brandName}. All rights reserved.
          </p>
          <p className="site-footer__credit">
            Website by{" "}
            <a
              href="https://askold.me"
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer__credit-link"
            >
              askold.me
            </a>
          </p>
          <a href="#top" className="site-footer__top-link">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
