import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "EQ Feeds - Premium Horse Pellet Feeds | Taylorville, Illinois",
  description: "EQ Feeds offers the finest horse pellet feeds and supplements. Our locked formulas provide optimum nutrition for your horses - from foals to seniors. Located in Taylorville, IL.",
  keywords: "horse feed, horse pellets, equine nutrition, EQ Feeds, Taylorville IL, baby bloom, summit, thrive, silver, renu, horse supplements",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="bg-background">
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  )
}
