"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-wrap items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="tap-target gap-2 font-heading text-lg font-semibold text-indigo"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo font-mono text-sm font-medium text-white">
            RD
          </span>
          <span>
            rdgovernance<span className="text-teal">.com</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 sm:flex">
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`tap-target rounded-lg px-4 font-heading text-sm font-medium transition-colors ${
                  active ? "text-teal" : "text-indigo hover:text-teal"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link href="/contact" className="btn-primary ml-2">
            Start an inquiry
          </Link>
        </nav>

        <button
          type="button"
          className="tap-target w-12 rounded-lg text-indigo sm:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg
            aria-hidden="true"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="border-t border-line bg-paper px-4 pb-4 pt-2 sm:hidden"
        >
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="tap-target w-full justify-start font-heading text-base font-medium text-indigo"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link href="/contact" className="btn-primary w-full">
                Start an inquiry
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
