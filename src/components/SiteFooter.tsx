import { SiteDictionary } from "@/data/siteContent";
import { DakiflisLogo } from "@/components/DakiflisLogo";

interface SiteFooterProps {
  siteMeta: SiteDictionary["siteMeta"];
  footerContent: SiteDictionary["footerContent"];
}

export function SiteFooter({ siteMeta, footerContent }: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="site-footer__note">{footerContent.statement}</p>

        <div className="site-footer__stage">
          <a
            href="#top"
            className="site-footer__wordmark"
            aria-label={siteMeta.returnToTopLabel}
          >
            <DakiflisLogo inverted className="site-footer__logo-svg" />
          </a>

          <nav
            className="site-footer__links"
            aria-label={footerContent.navAriaLabel}
          >
            {siteMeta.navigation.map((item) => (
              <a key={item.href} href={item.href} className="site-footer__link">
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copyright">{footerContent.copyright}</p>

          <p className="site-footer__credit">
            {footerContent.websiteByPrefix}{" "}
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
            {footerContent.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
