"use client";

import { Check, ChevronDown, Globe } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@/components/providers";
import { languages } from "@/data/site";
import { cx } from "@/lib/format";

/**
 * Lists the languages the live store offers. Translations are not part of this
 * front end yet, so choosing one says so instead of pretending to switch.
 */
export function LanguageSelector() {
  const { notify } = useStore();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="language-list"
        aria-label="Language: English"
        onClick={() => setOpen(!open)}
        className="flex min-h-10 items-center gap-1.5 hover:text-ivory"
      >
        <Globe aria-hidden="true" strokeWidth={1.5} className="size-4" />
        English
        <ChevronDown
          aria-hidden="true"
          className={cx("size-3.5 transition-transform", open && "rotate-180")}
        />
      </button>
      {open && (
        <ul
          id="language-list"
          className="absolute right-0 top-full max-h-[70dvh] w-44 overflow-y-auto rounded-2xl bg-ivory p-1.5 text-sm text-ink shadow-soft"
        >
          {languages.map(({ code, label }) => (
            <li key={code}>
              <button
                type="button"
                lang={code}
                aria-current={code === "en" ? "true" : undefined}
                onClick={() => {
                  setOpen(false);
                  buttonRef.current?.focus();
                  if (code !== "en") {
                    notify(
                      `The ${label} version isn’t ready yet, so you’re still in English`,
                      "info",
                    );
                  }
                }}
                className="flex min-h-10 w-full items-center justify-between rounded-xl px-3 text-left hover:bg-sand"
              >
                {label}
                {code === "en" && (
                  <Check aria-hidden="true" className="size-4 text-bronze" />
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
