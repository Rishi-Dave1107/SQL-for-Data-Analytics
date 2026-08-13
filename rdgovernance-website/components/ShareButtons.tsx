"use client";

import { useState } from "react";

/**
 * Share buttons for article pages: LinkedIn, X, and copy link.
 */
export default function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (older browsers): leave the button as-is.
    }
  }

  const linkClass =
    "tap-target gap-2 rounded-pill border border-line bg-white px-4 font-mono text-xs uppercase tracking-[0.12em] text-indigo transition-colors hover:border-teal hover:text-teal";

  return (
    <div className="flex flex-wrap items-center gap-3" aria-label="Share this article">
      <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Share</span>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        LinkedIn
        <span className="sr-only">(opens in a new tab)</span>
      </a>
      <a
        href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        X
        <span className="sr-only">(opens in a new tab)</span>
      </a>
      <button type="button" onClick={copyLink} className={linkClass}>
        {copied ? "Copied" : "Copy link"}
      </button>
    </div>
  );
}
