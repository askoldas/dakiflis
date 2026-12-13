"use client";

import { useEffect, useState } from "react";
import { siteMeta } from "@/data/siteContent";
import { DakiflisLogo } from "@/components/DakiflisLogo";

export function SiteHeader() {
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
            aria-label={`${siteMeta.brandName} — return to top`}
          >
            <DakiflisLogo className="site-header__logo-svg" />
          </a>

          <nav className="site-header__nav" aria-label="Primary navigation">
            {siteMeta.navigation.map((item) => (
              <a key={item.href} href={item.href} className="site-header__link">
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="site-header__menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMenuOpen(true)}
          >
            Menu
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="mobile-drawer__top">
            <a
              href="#top"
              className="site-header__logo"
              aria-label={`${siteMeta.brandName} — return to top`}
              onClick={() => setMenuOpen(false)}
            >
              <DakiflisLogo className="site-header__logo-svg site-header__logo-svg--inverted" />
            </a>
            <button
              type="button"
              className="mobile-drawer__close"
              onClick={() => setMenuOpen(false)}
            >
              Close
            </button>
          </div>

          <nav className="mobile-drawer__body" aria-label="Mobile sections">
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

          <p className="type-small mobile-drawer__footer">
            Specialist tiling &amp; bathroom renovations across Oslo &amp;
            Akershus.
          </p>
        </div>
      )}
    </>
  );
}
