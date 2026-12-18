"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { LogoutButton } from "@/components/LogoutButton";

type NavItem = { href: string; label: string; active?: boolean };

export function MobileDashboardMenu({ nav, mode, label }: { nav: NavItem[]; mode: "admin" | "user"; label: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const id = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (previousPath.current !== pathname) {
      previousPath.current = pathname;
      setOpen(false);
    }
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (event.key === "Tab" && panelRef.current) {
        const items = [...panelRef.current.querySelectorAll<HTMLElement>("a, button:not([disabled])")];
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => { if (desktop.matches) setOpen(false); };
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button ref={toggleRef} type="button" aria-label={`${open ? "Close" : "Open"} ${label.toLowerCase()}`} aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-hairline bg-ivory/70 px-4 text-sm text-charcoal/70 transition hover:border-primary hover:text-ink">
        {label}
      </button>
      {open && createPortal(
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" aria-label="Close navigation" onClick={() => { setOpen(false); toggleRef.current?.focus(); }} className="absolute inset-0 h-full w-full bg-ink/35" />
          <div id={id} ref={panelRef} role="dialog" aria-modal="true" aria-label={`${label} navigation`} className="absolute left-0 top-0 flex h-[100dvh] w-[min(20rem,calc(100vw-2rem))] flex-col border-r border-ink/10 bg-ivory p-4 shadow-[20px_0_80px_rgba(17,17,15,0.12)]">
            <div className="flex items-center justify-between border-b border-hairline pb-3">
              <span className="text-sm font-semibold text-ink">{label}</span>
              <button type="button" onClick={() => { setOpen(false); toggleRef.current?.focus(); }} className="min-h-11 min-w-11 rounded-full border border-hairline text-ink" aria-label="Close navigation">×</button>
            </div>
            <nav className="mt-3 min-h-0 flex-1 overflow-y-auto overscroll-contain" aria-label={`${label} navigation`}>
              {nav.map((item) => {
                const active = item.active ?? (pathname === item.href || pathname.startsWith(`${item.href}/`));
                return <Link key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined} className={`block min-h-11 border-b border-ink/10 px-4 py-3 text-sm transition hover:bg-paper ${active ? "bg-primary/10 text-ink" : "text-ink"}`}>{item.label}</Link>;
              })}
            </nav>
            <div className="border-t border-hairline pt-2">
              <Link href="/" onClick={() => setOpen(false)} className="block min-h-11 px-4 py-3 text-sm text-charcoal/70">Return to website</Link>
              <LogoutButton mode={mode} className="block min-h-11 w-full px-4 py-3 text-left text-sm text-charcoal/70">Sign out</LogoutButton>
            </div>
          </div>
        </div>
      , document.body)}
    </div>
  );
}
