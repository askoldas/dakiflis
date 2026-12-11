import { contactContent, siteMeta } from "@/data/siteContent";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer__top">
          <p className="site-footer__note">{contactContent.prototypeNote}</p>

          <nav className="site-footer__links" aria-label="Footer navigation">
            {siteMeta.navigation.map((item) => (
              <a key={item.href} href={item.href} className="site-footer__link">
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <a
          href="#top"
          className="site-footer__wordmark"
          aria-label="Return to top of page"
        >
          {siteMeta.workingBrandName}
        </a>
      </div>
    </footer>
  );
}
