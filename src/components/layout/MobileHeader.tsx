import Image from "next/image";
import Link from "next/link";

import { UserSummary } from "@/components/layout/UserSummary";

export function MobileHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/80 bg-background/95 px-5 backdrop-blur-md sm:px-6 md:px-8 lg:hidden">
      <div className="mx-auto flex h-16 max-w-[900px] items-center justify-between gap-3">
        <Link
          href="/hoy"
          aria-label="Mizar, ir a Hoy"
          className="shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-3"
        >
          <Image
            src="/brand/mizar-logo.png.png"
            alt="Mizar"
            width={1583}
            height={489}
            priority
            className="h-auto w-[108px] sm:w-[118px]"
          />
        </Link>
        <UserSummary variant="header" />
      </div>
    </header>
  );
}
