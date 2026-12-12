import { siteMeta } from "@/data/siteContent";
import { DakiflisLogo } from "@/components/DakiflisLogo";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer__stage">
          <a
            href="#top"
            className="site-footer__wordmark"
            aria-label={`${siteMeta.brandName} — return to top of page`}
          >
            <DakiflisLogo className="site-footer__logo-svg" />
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
          <div className="site-footer__legal">
            <p className="site-footer__copyright">
              © 2026 {siteMeta.brandName}. All rights reserved.
            </p>
            <span className="site-footer__org">{siteMeta.orgNumber}</span>
          </div>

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
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
