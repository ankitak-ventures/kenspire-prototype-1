"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { label: "Service Offerings", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "Case Studies", href: "#cases" },
  { label: "Team", href: "#team" },
  { label: "Careers", href: "#careers" },
];

export default function Header() {
  const pathname = usePathname();
  const isHome2 = pathname?.startsWith("/home2");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showSticky, setShowSticky] = useState(false);
  const reachedFooterRef = useRef(false);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollYRef.current;

      const footer = document.querySelector("footer");
      if (footer) {
        const rect = footer.getBoundingClientRect();
        if (rect.top <= window.innerHeight + 120) {
          reachedFooterRef.current = true;
        }
      }

      if (currentY <= 120) {
        reachedFooterRef.current = false;
        setShowSticky(false);
      } else if (delta < -6 && reachedFooterRef.current) {
        setShowSticky(true);
      } else if (delta > 6) {
        setShowSticky(false);
      }

      lastScrollYRef.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const headerClasses = `${isHome2 ? "home2-header " : ""}${
    showSticky
      ? "fixed top-0 left-0 right-0 z-50 border-b border-[#2C3A2C] bg-[#141D14]/95 backdrop-blur-md transition-transform duration-300 ease-out translate-y-0"
      : "relative border-b border-[#2C3A2C] bg-[#141D14]/90 backdrop-blur-md"
  }`;

  return (
    <header id="top" className={headerClasses}>
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8"
      >
        <Link
          href="#top"
          aria-label="Kenspire home"
          className="flex shrink-0 items-center rounded-xl bg-white px-3.5 py-1.5 shadow-sm transition-transform duration-200 hover:scale-[1.02]"
        >
          <Image
            src="/images/kenspire-logo.png"
            alt="Kenspire, Inspired by Knowledge"
            width={180}
            height={46}
            priority
            className="h-[46px] w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1.5 rounded-full border border-[#2C3A2C] bg-[#1A241A]/80 px-2.5 py-1 lg:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2.5 text-[15px] font-semibold uppercase tracking-[0.05em] text-[#F2F5F0] transition-colors duration-150 hover:bg-[#2C3A2C]/70 hover:text-[rgb(184, 216, 107)]"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="#contact"
            className="kenspire-cta-btn hidden rounded-[12px] bg-[rgb(184, 216, 107)] px-5 py-2.5 text-sm font-bold text-[#141D14] sm:inline-flex"
          >
            Request a call back
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="kenspire-cta-btn inline-flex h-11 w-11 items-center justify-center rounded-[12px] border border-[#2C3A2C] bg-[#1A241A] text-[#F2F5F0] hover:border-[rgb(184, 216, 107)] lg:hidden"
          >
            <span className="sr-only">Toggle menu</span>
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {mobileOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#2C3A2C] bg-[#141D14]/95 px-5 py-5 backdrop-blur-lg lg:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-lg font-semibold uppercase tracking-[0.05em] text-[#F2F5F0] transition-colors hover:bg-[#1A241A] hover:text-[rgb(184, 216, 107)]"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-4 border-t border-[#2C3A2C] pt-4">
            <Link
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="kenspire-cta-btn flex w-full items-center justify-center rounded-[12px] bg-[rgb(184, 216, 107)] px-5 py-3 text-sm font-bold text-[#141D14]"
            >
              Request a call back
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
