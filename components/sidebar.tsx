import Link from "next/link"

const feeds = [
  { href: "/products/baby-bloom", label: "Baby Bloom" },
  { href: "/products/summit", label: "Summit" },
  { href: "/products/thrive", label: "Thrive" },
  { href: "/products/silver", label: "Silver" },
  { href: "/products/renu", label: "ReNu" },
]

const supplements = [
  { href: "/products/legs-plus", label: "Legs Plus" },
  { href: "/products/only-one", label: "Only-One" },
  { href: "/products/eq-lytes", label: "EQ Lytes" },
  { href: "/products/eq-lytes-daily", label: "EQ Lytes-Daily" },
]

export function Sidebar() {
  return (
    <aside className="w-full lg:w-48 bg-white p-4 border border-border">
      <div className="mb-6">
        <Link href="/farm-store" className="text-accent font-bold text-sm hover:text-primary">
          Farm Store - Click Here
        </Link>
      </div>

      <div className="mb-6">
        <h3 className="font-bold text-sm mb-2 text-foreground">FEEDS</h3>
        <ul className="space-y-1">
          {feeds.map((feed) => (
            <li key={feed.href}>
              <Link href={feed.href} className="text-accent font-bold text-sm hover:text-primary">
                {feed.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="mb-6">
        <h3 className="font-bold text-sm mb-2 text-foreground">SUPPLEMENTS</h3>
        <ul className="space-y-1">
          {supplements.map((supp) => (
            <li key={supp.href}>
              <Link href={supp.href} className="text-accent font-bold text-sm hover:text-primary">
                {supp.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-bold text-sm mb-2 text-foreground">USEFUL LINKS</h3>
        <Link href="/links" className="text-accent font-bold text-sm hover:text-primary">
          Click Here
        </Link>
      </div>
    </aside>
  )
}
