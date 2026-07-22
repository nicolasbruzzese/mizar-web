"use client";

import Link from "next/link";
import { useEffect, useRef, type RefObject } from "react";
import { ArrowRight } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
  id: string;
}

const mobileLinks = [
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#que-te-ofrece", label: "Qué te ofrece" },
  { href: "#para-quien", label: "Para quién es" },
];

export function MobileMenu({ open, onClose, triggerRef, id }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const panel = panelRef.current;
    const focusable = panel?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    focusable?.[0]?.focus();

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
        "fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-hidden transition-opacity duration-200 lg:hidden",
        open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
      )}
      aria-hidden={!open}
      inert={!open}
    >
      <button
        type="button"
        aria-label="Cerrar menú"
        className="absolute inset-0 bg-navy-950/25 backdrop-blur-[2px]"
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
          "relative ml-auto flex h-full w-[min(88vw,360px)] flex-col border-l border-border bg-surface p-6 shadow-2xl transition-transform duration-200 ease-out",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
          {mobileLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => {
                onClose();
                triggerRef.current?.focus();
              }}
              className="rounded-xl px-4 py-3 text-base font-semibold text-navy-900 transition-colors hover:bg-teal-50 hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto grid gap-3 border-t border-border pt-6">
          <ButtonLink
            href="/registro"
            className="w-full"
            trailingIcon={<ArrowRight aria-hidden="true" size={17} />}
            onClick={onClose}
          >
            Empezar
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
