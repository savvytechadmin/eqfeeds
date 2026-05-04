import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-muted py-6 text-center">
      <div className="max-w-6xl mx-auto px-4">
        <p className="text-muted-foreground mb-2">
          We accept payment by cash, check, or money order.
        </p>
        
        <div className="mb-4">
          <a
            href="mailto:info@eqfeeds.com"
            className="text-accent font-bold hover:text-primary"
          >
            Email Us: info@eqfeeds.com
          </a>
        </div>

        <Link href="/sitemap" className="text-accent text-sm hover:text-primary block mb-4">
          SITE MAP
        </Link>

        <p className="text-secondary text-sm font-bold">
          &copy; {new Date().getFullYear()} EQ Feeds - All Rights Reserved
        </p>
      </div>
    </footer>
  )
}
