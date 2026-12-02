"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, MessageCircle, X } from "lucide-react";
import { CemiqueLogo } from "@/components/cemique-logo";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

type NavItem = { label: string; href: string };

export function MobileNav({
  items,
  enrollLabel,
  enrollHref,
  contactLabel,
  contactHref,
  menuLabel,
  closeLabel,
  appName,
}: {
  items: NavItem[];
  enrollLabel: string;
  enrollHref: string;
  contactLabel: string;
  contactHref: string;
  menuLabel: string;
  closeLabel: string;
  appName: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label={menuLabel}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-riso-paper/30 bg-transparent text-riso-paper transition-colors hover:bg-riso-yellow hover:text-riso-ink lg:hidden"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-[min(90vw,380px)] border-l border-riso-paper/15 bg-riso-navy p-0 text-riso-paper [&>button]:hidden"
      >
        <div className="flex h-full flex-col overflow-y-auto">
          <SheetTitle className="sr-only">Menu do {appName}</SheetTitle>
          <div className="flex items-center justify-between border-b border-riso-paper/15 px-5 py-4">
            <CemiqueLogo imageClassName="h-10 w-auto" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={closeLabel}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-riso-paper/30 text-riso-paper transition-colors hover:bg-riso-yellow hover:text-riso-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label={appName} className="flex flex-col px-6 py-4">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-riso-paper/15 py-4 font-medium text-lg text-riso-paper transition-colors hover:text-riso-yellow"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto space-y-3 border-t border-riso-paper/15 px-6 py-6">
            <Link
              href={enrollHref}
              onClick={() => setOpen(false)}
              className="flex items-center justify-center rounded-full bg-riso-yellow px-5 py-3 font-medium text-sm text-riso-ink transition-colors hover:bg-riso-paper"
            >
              {enrollLabel}
            </Link>
            <a
              href={contactHref}
              target={contactHref.startsWith("http") ? "_blank" : undefined}
              rel={contactHref.startsWith("http") ? "noreferrer" : undefined}
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full border border-riso-paper/30 px-5 py-3 font-medium text-sm text-riso-paper transition-colors hover:bg-riso-paper hover:text-riso-ink"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {contactLabel}
            </a>
            <p className="pt-1 text-center text-xs text-riso-paper/60">Ateliê de pintura e encontros</p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
