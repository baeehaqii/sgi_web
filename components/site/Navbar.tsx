"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/#about", label: "Tentang" },
  { href: "/#pillars", label: "Pilar Bisnis" },
  { href: "/#timeline", label: "Perjalanan" },
  { href: "/karir", label: "Karir" },
  { href: "/#contact", label: "Kontak" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
      <motion.nav
        layout
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={[
          "mx-auto flex w-full max-w-6xl items-center justify-between rounded-full border border-line px-4 py-2.5 transition-all duration-500 sm:px-6",
          scrolled
            ? "bg-paper/75 shadow-soft backdrop-blur-xl"
            : "bg-paper/40 backdrop-blur-md",
        ].join(" ")}
      >
        <Link
          href="/"
          className="group flex items-center gap-2.5"
          aria-label="Sapphire Graha Investama"
        >
          <Image
            src="/fav_sg.png"
            alt="Sapphire Graha Investama"
            width={32}
            height={32}
            className="h-8 w-8 object-contain"
          />
          <span className="flex flex-col leading-tight">
            <span className="font-display text-base font-semibold tracking-tight text-ink">
              Sapphire
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-mute">
              Graha Investama
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-ink/80 transition-colors duration-200 hover:bg-ink/5 hover:text-ink"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/#contact"
            className="hidden cursor-pointer rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-all duration-200 hover:bg-primary md:inline-flex"
          >
            Hubungi Kami
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-ink/5 text-ink transition-colors hover:bg-ink/10 md:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-2 max-w-6xl rounded-3xl border border-line bg-paper/95 p-3 shadow-card backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-4 py-3 text-sm font-medium text-ink/80 transition-colors hover:bg-ink/5 hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="/#contact"
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl bg-ink px-4 py-3 text-center text-sm font-medium text-paper"
                >
                  Hubungi Kami
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
