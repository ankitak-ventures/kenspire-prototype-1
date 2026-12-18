"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";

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

const CLIENTS = [
  "Thangamayil Jewellery",
  "Idhayam",
  "Besmak",
  "Navio",
  "Pothys",
  "Venus Water Heaters",
  "Astratech Steels",
  "Gee Gee Kay",
  "Calcimag Chemicals",
  "Chella Software",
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
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
    setName("");
    setPhone("");
  };

  return (
    <footer
      id="contact"
      className="overflow-hidden bg-[#141D14] pt-[10px] pb-8 sm:pt-20"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        {/* Top Row: Display Title + Callback Form Card */}
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
          <div>
            <div className="text-[15px] font-semibold tracking-[0.12em] text-[#39ff14] !font-sans">
              Request a call back
            </div>

            <Link
              href="#contact"
              className="mt-5 block font-heading text-[clamp(56px,10vw,136px)] font-extrabold leading-[0.9] tracking-[-0.04em] text-[#F2F5F0]"
            >
              <span className="block">LET&apos;S</span>
              <span className="block text-[#39FF14]">TALK↗</span>
            </Link>
          </div>

          <div className="w-full max-w-[440px] rounded-2xl border border-[#2C3A2C] bg-[#1A241A]/90 p-6 sm:p-7">
            <h2 className="font-heading text-xl font-bold text-[#F2F5F0]">
              We&apos;ll call you back
            </h2>

            {submitted ? (
              <div className="mt-4 rounded-xl border border-[#39FF14]/40 bg-[#141D14] p-4 text-sm text-[#39FF14]">
                Thank you! Our team will reach out to you shortly.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3.5">
                <input
                  type="text"
                  placeholder="Your name"
                  aria-label="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full rounded-xl border border-[#2C3A2C] bg-[#141D14]/80 px-4 py-3 text-sm text-[#F2F5F0] placeholder-[#7C8A7C] outline-none transition-colors focus:border-[#39FF14]"
                />
                <input
                  type="tel"
                  placeholder="Phone number"
                  aria-label="Phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="w-full rounded-xl border border-[#2C3A2C] bg-[#141D14]/80 px-4 py-3 text-sm text-[#F2F5F0] placeholder-[#7C8A7C] outline-none transition-colors focus:border-[#39FF14]"
                />
                <button
                  type="submit"
                  className="kenspire-cta-btn mt-1 w-full cursor-pointer rounded-[12px] bg-[#39FF14] px-6 py-3.5 text-sm font-bold text-[#141D14]"
                >
                  Request call back
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Office Locations */}
        <div className="mt-14 grid grid-cols-1 gap-8 pt-[10px] sm:grid-cols-2 sm:pt-10 lg:grid-cols-4">
          {OFFICES.map((office) => (
            <div key={office.city}>
              <div className="font-heading text-xs font-bold uppercase tracking-[0.08em] text-[#39FF14]">
                {office.city}
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A7B4A7]">
                {office.address}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Client Marquee */}
      <div
        aria-label="Some of our clients"
        className="mt-14 overflow-hidden border-y border-[#2C3A2C] bg-[#182218]"
      >
        <div className="animate-kenspire-marquee flex w-max items-center gap-8 py-4 text-lg font-bold whitespace-nowrap text-[#D5DDD5] sm:text-xl">
          {[...CLIENTS, ...CLIENTS].map((client, idx) => (
            <span key={`${client}-${idx}`} className="flex items-center gap-8">
              <span>{client}</span>
              <span aria-hidden="true" className="text-sm text-[#D4B44C]">
                •
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-5 pt-6 text-xs text-[#9BA89B] sm:px-8">
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="#top"
            aria-label="Kenspire home"
            className="inline-flex items-center rounded-xl bg-white px-3 py-1.5"
          >
            <Image
              src="/images/kenspire-logo.png"
              alt="Kenspire, Inspired by Knowledge"
              width={116}
              height={30}
              className="h-[30px] w-auto object-contain"
            />
          </Link>
          <span>© 2026 Kenspire Advisors</span>
        </div>

        <div className="font-heading flex flex-wrap items-center gap-6">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#39FF14]"
            >
              {link.label}
            </a>
          ))}
          <Link
            href="#top"
            className="transition-colors hover:text-[#9ECC8D]"
          >
            Back to top ↑
          </Link>
        </div>
      </div>
    </footer>
  );
}
