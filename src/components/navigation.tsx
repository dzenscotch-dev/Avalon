import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoMark } from "./visualizer-placeholder";

const links = [
  { href: "/", label: "Home" },
  { href: "/architecture", label: "Архитектура" },
  { href: "/commandments", label: "Заповеди" },
  { href: "/simulator", label: "Симулятор" },
  { href: "/research", label: "Исследования" },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <header className="border-b border-neutral-800 bg-neutral-950/70 backdrop-blur-lg">
      <div className="container-shell flex items-center justify-between py-5">
        <Link href="/" className="flex items-center gap-3 text-lg font-display tracking-[0.2em] uppercase">
          <LogoMark />
          <span className="text-primary-400">Avalon</span>
        </Link>
        <nav className="flex items-center gap-3 text-sm font-semibold">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-xl transition-all duration-200 ${
                  isActive
                    ? "bg-primary-600 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_8px_25px_rgba(72,149,239,0.35)]"
                    : "text-gray-300 hover:bg-neutral-800 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
