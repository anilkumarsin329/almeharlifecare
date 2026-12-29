"use client";

import { AnimatePresence, m, type Variants } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";
import { cx } from "@/lib/format";

type Placement = "right" | "left" | "top" | "center";

const panelClass: Record<Placement, string> = {
  right: "ml-auto h-full w-full max-w-[27rem]",
  left: "mr-auto h-full w-[88%] max-w-[24rem]",
  top: "w-full self-start",
  center: "m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-4xl rounded-card",
};

const panelMotion: Record<Placement, Variants> = {
  right: { closed: { x: "100%" }, open: { x: 0 } },
  left: { closed: { x: "-100%" }, open: { x: 0 } },
  top: { closed: { y: "-100%" }, open: { y: 0 } },
  center: {
    closed: { opacity: 0, y: 24, scale: 0.98 },
    open: { opacity: 1, y: 0, scale: 1 },
  },
};

const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

/** Locks scroll, traps focus, closes on Escape and restores focus after. */
function Panel({
  label,
  placement,
  onClose,
  className,
  children,
}: OverlayProps) {
  const ref = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const panel = ref.current;
    if (!panel) return;
    const previous = document.activeElement as HTMLElement | null;
    const { overflow, paddingRight } = document.body.style;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    (panel.querySelector<HTMLElement>("[data-autofocus]") ?? panel).focus({
      preventScroll: true,
    });

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const focusable = [
        ...panel.querySelectorAll<HTMLElement>(FOCUSABLE),
      ].filter((element) => element.offsetParent !== null);
      const first = focusable[0];
      const last = focusable.at(-1);
      if (!first || !last) return;
      const active = document.activeElement;
      if (!panel.contains(active)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && (active === first || active === panel)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      previous?.focus({ preventScroll: true });
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex">
      <m.div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-deep/55"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      />
      <m.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        variants={panelMotion[placement]}
        initial="closed"
        animate="open"
        exit="closed"
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={cx(
          "relative overflow-y-auto overscroll-contain bg-ivory shadow-soft outline-none",
          panelClass[placement],
          className,
        )}
      >
        {children}
      </m.div>
    </div>
  );
}

type OverlayProps = {
  label: string;
  placement: Placement;
  onClose: () => void;
  className?: string;
  children: ReactNode;
};

export function Overlay({ open, ...props }: OverlayProps & { open: boolean }) {
  return <AnimatePresence>{open && <Panel {...props} />}</AnimatePresence>;
}
