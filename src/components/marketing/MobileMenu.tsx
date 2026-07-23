"use client";

import Link from "next/link";
import { useEffect, useRef, type RefObject } from "react";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  onStart: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
  id: string;
}

const mobileLinks = [
  { href: "#como-funciona", label: "Cómo funciona", number: "01" },
  { href: "#que-te-ofrece", label: "Qué te ofrece", number: "02" },
  { href: "#para-quien", label: "Para quién es", number: "03" },
];

export function MobileMenu({
  open,
  onClose,
  onStart,
  triggerRef,
  id,
}: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const panel = panelRef.current;
    const focusable = panel?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    focusable?.[0]?.focus({ preventScroll: true });

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        triggerRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, open, triggerRef]);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-hidden lg:hidden",
        open ? "pointer-events-auto" : "pointer-events-none",
      )}
      aria-hidden={!open}
      inert={!open}
    >
      <button
        type="button"
        aria-label="Cerrar menú"
        className={cn(
          "absolute inset-0 bg-navy-950/30 transition-opacity duration-200 ease-out motion-reduce:transition-none",
          open ? "opacity-100" : "opacity-0",
        )}
        onClick={() => {
          onClose();
          triggerRef.current?.focus();
        }}
        tabIndex={-1}
      />
      <div
        ref={panelRef}
        id={id}
        role="dialog"
        aria-modal="true"
        aria-label="Navegación principal"
        className={cn(
          "relative ml-auto max-h-full w-[min(90vw,360px)] transform-gpu overflow-y-auto overscroll-contain rounded-bl-[28px] border-b border-l border-border bg-surface p-5 shadow-[0_16px_40px_rgba(6,21,46,0.18)] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] [backface-visibility:hidden] [will-change:transform] motion-reduce:transition-none sm:p-6",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="mb-4 rounded-2xl border border-teal-600/15 bg-teal-50 p-4">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
            Menú principal
          </p>
          <p className="mt-1.5 font-heading text-lg font-semibold text-navy-950">
            Explorá Mizar
          </p>
          <p className="mt-1 text-sm leading-5 text-text-secondary">
            Conocé la propuesta y elegí por dónde seguir.
          </p>
        </div>

        <nav aria-label="Navegación móvil" className="flex flex-col gap-2">
          {mobileLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => {
                onClose();
                triggerRef.current?.focus();
              }}
              className="group flex min-h-14 items-center gap-3 rounded-2xl border border-border bg-surface px-3.5 py-3 text-base font-semibold text-navy-900 transition-[border-color,background-color,color,transform] duration-200 hover:translate-x-0.5 hover:border-teal-600/35 hover:bg-teal-50 hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 motion-reduce:transform-none"
            >
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-background text-xs font-bold text-teal-700 ring-1 ring-inset ring-border transition-colors group-hover:bg-surface"
              >
                {link.number}
              </span>
              <span>{link.label}</span>
            </Link>
          ))}
        </nav>
        <div className="mt-5 grid gap-3 border-t border-border pt-5">
          <Button
            type="button"
            className="w-full"
            trailingIcon={<ArrowRight aria-hidden="true" size={17} />}
            onClick={onStart}
          >
            Empezar
          </Button>
        </div>
      </div>
    </div>
  );
}
