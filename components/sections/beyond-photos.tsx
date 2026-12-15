"use client";

import { useId, useState } from "react";
import type { PortfolioMedia } from "@/content/types";
import { Gallery } from "@/components/media/gallery";

type Props = { items: PortfolioMedia[]; label?: string };

/**
 * A Beyond Code entry's photo set, collapsed by default. The toggle reveals a
 * gallery whose tiles open the shared lightbox.
 */
export function BeyondPhotos({ items, label }: Props) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="mt-5">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="group inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-[0.9375rem] transition-colors hover:border-lime hover:text-lime"
      >
        <span>
          {open ? "Hide photos" : "View photos"}
          {label && <span className="text-ink-2 group-hover:text-lime"> · {label}</span>}
          <span className="text-ink-2 group-hover:text-lime"> ({items.length})</span>
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className={`size-3.5 transition-transform duration-[var(--d-base)] ${open ? "rotate-180" : ""}`}
        >
          <path d="M3.5 6 8 10.5 12.5 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div id={panelId} hidden={!open} className="mt-6">
        {open && <Gallery items={items} />}
      </div>
    </div>
  );
}
