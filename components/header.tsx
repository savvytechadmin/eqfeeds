"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"

const navItems = [
  { href: "/", label: "HOME" },
  { href: "/about", label: "ABOUT US" },
  { href: "/testimonials", label: "TESTIMONIALS" },
  { href: "/dealers", label: "DEALERS" },
  { href: "/contact", label: "CONTACT" },
]

export function Header() {
  const pathname = usePathname()

  return (
    <header className="bg-white border-b border-border">
      <div className="max-w-6xl mx-auto px-4 py-6 text-center">
        <h1 className="text-secondary text-2xl md:text-3xl font-bold mb-4">
          EQ Feeds, Offering The Finest Horse Pellet
        </h1>
        
        <div className="mb-4">
          <Image
            src="/images/logo.jpg"
            alt="EQ Feeds Logo"
            width={400}
            height={100}
            className="mx-auto"
            priority
          />
        </div>

        <nav className="flex flex-wrap justify-center gap-4 md:gap-6 mb-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-bold transition-colors hover:text-primary ${
                pathname === item.href ? "text-primary" : "text-accent"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="text-accent font-bold text-xl md:text-2xl">
          Phone: 1-217-824-7897
        </div>
      </div>
    </header>
  )
}
