"use client";
import { useState } from "react";
import Link from "next/link";

const links = [
  { label: "Product", href: "/product" },
  { label: "About Me", href: "/#about-me" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-6 md:px-8 py-4 md:py-5"
      style={{ backgroundColor: "#2a2a2a" }}
    >
      <Link href="/" className="flex items-center gap-2 text-white font-semibold text-base md:text-lg tracking-wide hover:opacity-70 transition-opacity">
        <span
          className="flex items-center justify-center rounded-full text-black font-bold"
          style={{ backgroundColor: "#ffffff", width: "36px", height: "34px", fontFamily: "serif", fontSize: "35px", lineHeight: 1 }}
          aria-hidden="true"
        >
          α
        </span>
        Anmol Choudhary
      </Link>

      {/* Desktop links */}
      <ul className="hidden md:flex items-center gap-10">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              href={l.href}
              className="text-white text-sm hover:opacity-70 transition-opacity"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>

      {/* Hamburger — mobile only */}
      <button
        className="md:hidden flex flex-col gap-1.5 cursor-pointer"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        <span className="block w-6 h-0.5 bg-white" />
        <span className="block w-6 h-0.5 bg-white" />
        <span className="block w-4 h-0.5 bg-white" />
      </button>

      {/* Mobile menu */}
      {open && (
        <ul
          className="absolute top-full left-0 right-0 flex flex-col gap-4 px-8 py-6 md:hidden"
          style={{ backgroundColor: "#222" }}
        >
          {links.map((l) => (
            <li key={l.label}>
              <Link
                href={l.href}
                className="text-white text-sm hover:opacity-70 transition-opacity"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
