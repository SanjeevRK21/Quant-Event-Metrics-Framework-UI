"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/demo", label: "Demo" },
  { href: "/about", label: "About" },
];

export default function Nav() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <nav className="sticky top-0 z-50 bg-zinc-950/90 backdrop-blur border-b border-zinc-800">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
        <Link href="/" className="text-indigo-400 font-bold text-lg tracking-tight shrink-0">
          QEMF
        </Link>

        <div className="hidden sm:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 text-sm rounded-lg transition-colors border-b-2 ${
                  active
                    ? "text-indigo-400 border-indigo-500"
                    : "text-zinc-400 hover:text-zinc-200 border-transparent"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <button
          onClick={() => router.push("/")}
          className="shrink-0 bg-indigo-600 hover:bg-indigo-500 active:scale-95 transition-all px-4 py-1.5 rounded-lg text-sm font-medium"
        >
          Analyze →
        </button>
      </div>
    </nav>
  );
}
