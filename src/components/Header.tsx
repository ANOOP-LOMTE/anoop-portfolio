"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Magnetic from "./Magnetic";
import { cn } from "@/utils/cn";
import { ThemeToggle } from "./ThemeToggle";

export default function Header() {
  const pathname = usePathname();

  const links = [
    { name: "Work", path: "/work" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full p-6 md:p-10 flex justify-between items-center z-[50]">
      <div className="flex items-center gap-2 group cursor-pointer text-lg font-medium">
        <Magnetic>
          <div className="flex items-center relative overflow-hidden h-6">
            <span className="group-hover:-translate-y-full transition-transform duration-500 block">
              © Code by Anoop
            </span>
            <span className="absolute top-full left-0 group-hover:-translate-y-full transition-transform duration-500 block">
              © Code by Anoop
            </span>
          </div>
        </Magnetic>
      </div>

      <nav className="flex items-center gap-6">
        {links.map((link) => (
          <Magnetic key={link.name}>
            <Link
              href={link.path}
              className="relative group text-lg font-medium"
            >
              <div className="flex items-center relative overflow-hidden h-6">
                <span className="group-hover:-translate-y-full transition-transform duration-500 block">
                  {link.name}
                </span>
                <span className="absolute top-full left-0 group-hover:-translate-y-full transition-transform duration-500 block">
                  {link.name}
                </span>
              </div>
              <div
                className={cn(
                  "absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-foreground rounded-full scale-0 transition-transform duration-300",
                  pathname === link.path && "scale-100"
                )}
              />
            </Link>
          </Magnetic>
        ))}
        <div className="ml-4 border-l border-foreground/20 pl-4">
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
