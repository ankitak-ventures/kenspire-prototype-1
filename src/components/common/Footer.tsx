"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const OFFICES = [
  {
    city: "CHENNAI · HQ",
    address:
      "2nd Floor, 2B, Shyams Garden, No.10, KNK Road, Nungambakkam, Chennai – 600006",
  },
  {
    city: "BANGALORE",
    address:
      "ClayWorks South End, No 38/C/23, South End Road, Bangalore – 560004",
  },
  {
    city: "MADURAI",
    address:
      "Indiqube Sangam, 5th Floor, 115/2, 120 Feet Road, K. Pudur, Madurai – 625007",
  },
  {
    city: "TUTICORIN",
    address:
      "22/5, Seelan Sixer, Masilamanipuram 3rd Street, Tuticorin – 628008",
  },
];

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/kenspire-advisors-private-limited/",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/c/KenspireAdvisors",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/Kenspireadvisors/",
  },
];

export default function Footer() {
  const pathname = usePathname();
  const isHome2 = pathname?.startsWith("/home2");

  return (
    <footer
      id="contact"
      className={`${isHome2 ? "home2-footer " : ""}overflow-hidden bg-[#141D14] pt-16 pb-8 sm:pt-20`}
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        {/* Let's Talk Box (from call-back-section.html) */}
        <div className="flex flex-wrap items-center justify-between gap-8 rounded-[32px] border border-[#2C3A2E] bg-[#182419] p-7 sm:p-12 lg:p-[60px]">
          <div>
            <p className="m-0 text-[clamp(13px,1.4vw,17px)] font-bold tracking-[0.09em] text-[rgb(184, 216, 107)]">
              Request a call back
            </p>
            <h2 className="mt-3 font-heading text-[clamp(36px,5.5vw,68px)] font-normal leading-[1.15] text-[#E3F0E4]">
              Let&apos;s{" "}
              <em className="italic text-[rgb(184, 216, 107)] drop-shadow-[0_0_28px_rgba(184, 216, 107,0.35)]">
                talk
              </em>
              .
            </h2>
            <p className="mt-3.5 max-w-[480px] text-base leading-[1.6] text-white">
              Tell us about your business on WhatsApp and ask for a call back
              from the Kenspire team.
            </p>
          </div>

          <a
            href="https://wa.me/91XXXXXXXXXX?text=Hi%20Kenspire%2C%20I%20would%20like%20to%20request%20a%20call%20back."
            target="_blank"
            rel="noopener noreferrer"
            className="kenspire-cta-btn inline-flex w-full items-center justify-center gap-3 rounded-[12px] bg-[rgb(184,216,107)] px-6 py-3.5 text-sm font-bold text-[#141D14] no-underline sm:w-auto"
          >
            Chat on WhatsApp
            <svg
              className="h-[18px] w-[18px]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 12h16M14 6l6 6-6 6" />
            </svg>
          </a>
        </div>

        {/* Office Locations */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#2C3A2C] pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {OFFICES.map((office) => (
            <div key={office.city}>
              <div className="font-heading text-xs font-bold uppercase tracking-[0.08em] text-[rgb(184, 216, 107)]">
                {office.city}
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#fff]">
                {office.address}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-5 pt-12 text-xs text-[#9BA89B] sm:px-8">
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="#top"
            aria-label="Kenspire home"
            className="inline-flex items-center rounded-xl bg-white px-3 py-1.5"
          >
            <Image
              src="/images/kenspire-logo.png"
              alt="Kenspire, Inspired by Knowledge"
              width={160}
              height={42}
              className="h-[42px] w-auto object-contain"
            />
          </Link>
          <span>© 2026 Kenspire Advisors</span>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[rgb(184, 216, 107)]"
            >
              {link.label}
            </a>
          ))}
          <Link
            href="#top"
            className="transition-colors hover:text-[rgb(184, 216, 107)]"
          >
            Back to top ↑
          </Link>
        </div>
      </div>
    </footer>
  );
}
