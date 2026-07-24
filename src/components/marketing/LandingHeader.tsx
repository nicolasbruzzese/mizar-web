"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useId, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";

import { MobileMenu } from "@/components/marketing/MobileMenu";
import { Button } from "@/components/ui/Button";
import { useStartRegistration } from "@/hooks/useStartRegistration";

const navigation = [
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#que-te-ofrece", label: "Qué te ofrece" },
  { href: "#para-quien", label: "Para quién es" },
];

export function LandingHeader() {
  const startRegistration = useStartRegistration();
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const handleStart = useCallback(() => {
    setMenuOpen(false);
    startRegistration({ source: "header" });
  }, [startRegistration]);

  return (
    <>
      <header className="sticky top-0 z-50 h-[72px] border-b border-border/80 bg-surface/90 backdrop-blur-md">
      <a
        href="#contenido-principal"
        className="pointer-events-none fixed left-4 top-3 z-[60] inline-flex min-h-11 -translate-y-[160%] items-center rounded-lg bg-navy-950 px-4 py-2.5 font-semibold text-white opacity-0 transition-[opacity,transform] duration-200 focus:pointer-events-auto focus:translate-y-0 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
      >
        Saltar al contenido
      </a>
      <div className="container-landing flex h-full items-center justify-between gap-6 px-5 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="Mizar, ir al inicio"
          className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
        >
          <Image
            src="/brand/mizar-logo.png.png"
            alt="Mizar"
            width={1583}
            height={489}
            priority
            className="h-auto w-[118px] sm:w-[132px]"
          />
        </Link>

        <nav aria-label="Navegación principal" className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-1 py-2 text-sm font-semibold text-text-secondary transition-colors hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Button
            type="button"
            size="sm"
            onClick={handleStart}
            trailingIcon={<ArrowRight aria-hidden="true" size={16} />}
          >
            Empezar
          </Button>
        </div>

        <button
          ref={triggerRef}
          type="button"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen((current) => !current)}
          className="inline-flex size-11 items-center justify-center rounded-xl border border-border bg-surface text-navy-900 transition-colors hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 lg:hidden"
        >
          {menuOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
        </button>
      </div>
      </header>
      <MobileMenu
        open={menuOpen}
        onClose={closeMenu}
        onStart={handleStart}
        triggerRef={triggerRef}
        id={menuId}
      />
    </>
  );
}
