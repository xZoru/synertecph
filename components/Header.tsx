"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { nav } from "@/lib/content";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const els = nav
      .map((n) => document.querySelector(n.href))
      .filter((e): e is Element => e !== null);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive("#" + e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur-md">
      <div className="wrap flex h-[72px] items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3 font-head text-xl font-bold text-primary no-underline">
          <Image src="/images/adfvars.png" alt="" width={42} height={42} className="h-[42px] w-auto" priority />
          Synertec OPC
        </a>

        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
          className="grid h-11 w-11 place-items-center rounded-[10px] border border-line text-primary md:hidden"
        >
          <span className="relative block h-0.5 w-5 bg-current before:absolute before:-top-1.5 before:h-0.5 before:w-5 before:bg-current after:absolute after:top-1.5 after:h-0.5 after:w-5 after:bg-current" />
        </button>

        <ul
          id="menu"
          className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-[72px] flex-col gap-1 border-b border-line bg-white px-5 pb-6 pt-4 md:static md:flex md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0`}
        >
          {nav.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                onClick={() => setOpen(false)}
                className={`block rounded-full px-4 py-2 text-[.95rem] font-medium no-underline transition-colors hover:text-primary ${
                  active === n.href ? "bg-mist text-primary" : "text-muted"
                }`}
              >
                {n.label}
              </a>
            </li>
          ))}
          <li className="md:ml-2">
            <a href="/Synertec_Company_Profile.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-primary !py-2.5 text-sm">
              Company Profile
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
