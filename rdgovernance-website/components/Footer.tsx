import Link from "next/link";
import { CATEGORIES, NAV_LINKS, SITE } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-indigo-deep text-white">
      <div className="mx-auto grid max-w-wrap gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-heading text-lg font-semibold">
            rdgovernance<span className="text-teal-tint">.com</span>
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/70">
            {SITE.tagline}
          </p>
          <a
            href={`mailto:${SITE.email}`}
            className="tap-target mt-2 font-mono text-sm text-teal-tint underline-offset-4 hover:underline"
          >
            {SITE.email}
          </a>
        </div>

        <nav aria-label="Footer">
          <p className="kicker text-teal-tint">Site</p>
          <ul className="mt-3">
            <li>
              <Link href="/" className="tap-target text-sm text-white/80 hover:text-white">
                Home
              </Link>
            </li>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="tap-target text-sm text-white/80 hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="kicker text-teal-tint">Practice areas</p>
          <ul className="mt-3 grid grid-cols-1 gap-x-4">
            {CATEGORIES.map((category) => (
              <li key={category} className="flex min-h-8 items-center text-sm text-white/80">
                {category}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-wrap flex-wrap items-center justify-between gap-2 px-4 py-5 sm:px-6">
          <p className="text-xs text-white/60">
            © {year} {SITE.author.name}. All rights reserved.
          </p>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-white/60">
            {SITE.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
