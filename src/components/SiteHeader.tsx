"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Locale, SiteDictionary } from "@/data/siteContent";
import { DakiflisLogo } from "@/components/DakiflisLogo";

interface SiteHeaderProps {
  locale: Locale;
  siteMeta: SiteDictionary["siteMeta"];
}

export function SiteHeader({ locale, siteMeta }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="site-header">
        <div className="wrap site-header__inner">
          <a
            href="#top"
            className="site-header__logo"
            aria-label={siteMeta.returnToTopLabel}
          >
            <DakiflisLogo className="site-header__logo-svg" />
          </a>

          <div className="site-header__right">
            <nav
              className="site-header__nav"
              aria-label={siteMeta.primaryNavLabel}
            >
              {siteMeta.navigation.map((item) => (
                <a key={item.href} href={item.href} className="site-header__link">
                  {item.label}
                </a>
              ))}
            </nav>

            <div
              className="lang-switcher"
              role="navigation"
              aria-label={siteMeta.languageSwitcherLabel}
            >
              <Link
                href="/"
                hrefLang="nb"
                aria-current={locale === "no" ? "page" : undefined}
                className={`lang-switcher__link${
                  locale === "no" ? " is-active" : ""
                }`}
              >
                NO
              </Link>
              <span className="lang-switcher__sep" aria-hidden="true">
                /
              </span>
              <Link
                href="/en"
                hrefLang="en"
                aria-current={locale === "en" ? "page" : undefined}
                className={`lang-switcher__link${
                  locale === "en" ? " is-active" : ""
                }`}
              >
                EN
              </Link>
            </div>

            <button
              type="button"
              className="site-header__menu-btn"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMenuOpen(true)}
            >
              {siteMeta.menuLabel}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={siteMeta.mobileNavLabel}
        >
          <div className="mobile-drawer__top">
            <a
              href="#top"
              className="site-header__logo"
              aria-label={siteMeta.returnToTopLabel}
              onClick={() => setMenuOpen(false)}
            >
              <DakiflisLogo className="site-header__logo-svg site-header__logo-svg--inverted" />
            </a>
            <button
              type="button"
              className="mobile-drawer__close"
              onClick={() => setMenuOpen(false)}
            >
              {siteMeta.closeLabel}
            </button>
          </div>

          <nav
            className="mobile-drawer__body"
            aria-label={siteMeta.mobileSectionsLabel}
          >
            <ul className="mobile-drawer__links">
              {siteMeta.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="mobile-drawer__link"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mobile-drawer__bottom">
            <p className="type-small mobile-drawer__footer">
              {siteMeta.drawerTagline}
            </p>
            <div
              className="lang-switcher lang-switcher--dark"
              role="navigation"
              aria-label={siteMeta.languageSwitcherLabel}
            >
              <Link
                href="/"
                hrefLang="nb"
                aria-current={locale === "no" ? "page" : undefined}
                className={`lang-switcher__link${
                  locale === "no" ? " is-active" : ""
                }`}
                onClick={() => setMenuOpen(false)}
              >
                Norsk
              </Link>
              <span className="lang-switcher__sep" aria-hidden="true">
                /
              </span>
              <Link
                href="/en"
                hrefLang="en"
                aria-current={locale === "en" ? "page" : undefined}
                className={`lang-switcher__link${
                  locale === "en" ? " is-active" : ""
                }`}
                onClick={() => setMenuOpen(false)}
              >
                English
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
