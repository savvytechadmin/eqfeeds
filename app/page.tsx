import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { ProductsSidebar } from "@/components/products-sidebar"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="max-w-6xl mx-auto w-full border border-border">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row">
          <div className="flex-1">
            <Header />
          </div>
          <ProductsSidebar />
        </div>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row bg-white border-t border-border">
          <Sidebar />
          
          <main className="flex-1 p-6">
            <div className="grid md:grid-cols-3 gap-6">
              {/* Welcome Section */}
              <div className="md:col-span-2 bg-muted p-6 rounded">
                <Image
                  src="/images/welcome-banner.jpg"
                  alt="Welcome to EQ Feeds and Farm Supply"
                  width={311}
                  height={54}
                  className="mx-auto mb-4"
                />
                
                <h2 className="text-4xl italic font-bold text-accent text-center mb-4">
                  EQ Feeds
                </h2>
                
                <h3 className="text-2xl font-bold text-accent text-center mb-6">
                  Offering the finest Pellet Horse Feeds and Horse Supplements!
                </h3>

                <div className="space-y-4 text-sm">
                  <p>
                    At <span className="italic font-bold text-accent">EqFeeds</span>&trade;, we want your horse to not only shine on the outside, but also on the inside. Our main goal is not merely to provide a line of horse feed, but to provide optimum nutrition for your horses!
                  </p>
                  
                  <p>
                    <span className="italic font-bold text-accent">EqFeeds</span>&trade; horse feeds are formulated to be fed in a manner most compatible with and most beneficial for the digestive tract of the horse - a grazing animal. Because of their quality, <span className="italic font-bold text-accent">EqFeeds</span>&trade; products are fed in smaller amounts than most other horse feeds.
                  </p>

                  <p>
                    Want healthy hooves and a coat that glistens? Concerned about health problems related to age or weight concerns? From foal to mature horse, <span className="italic font-bold text-accent">EqFeeds</span>&trade; has the superior formula for you!
                  </p>

                  <p>
                    <span className="italic font-bold text-accent">EqFeeds</span>&trade; are manufactured with &quot;locked&quot; formulas, which means the SAME top quality ingredients in every bag. Horses stay on feed easier with fewer digestive upsets; most other brands do not have locked formulas.
                  </p>

                  <p>
                    We are continually reviewing and evaluating our product formulas as equine science grows its knowledge base.
                  </p>
                </div>

                <div className="mt-6 text-center">
                  <a
                    href="https://www.facebook.com/pages/Equine-Farm-Supply/122683641096046"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block"
                  >
                    <Image
                      src="/images/facebook-badge.jpg"
                      alt="Find us on Facebook"
                      width={231}
                      height={85}
                      className="border border-border"
                    />
                  </a>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                <div className="text-center">
                  <Link href="/why-feed-eq" className="block">
                    <div className="bg-accent text-white font-bold py-3 px-4 rounded hover:bg-accent/90 transition-colors">
                      Why Feed EQ Feeds?
                    </div>
                  </Link>
                </div>

                <div className="bg-muted p-4 rounded text-center">
                  <Image
                    src="/images/horse-balanced.jpg"
                    alt="Balanced Nutrition"
                    width={200}
                    height={150}
                    className="mx-auto mb-4"
                  />
                  <p className="font-black text-sm">
                    BALANCED NUTRITION<br />
                    PURE AND NATURAL
                  </p>
                </div>

                <div className="text-center">
                  <p className="text-sm mb-2">Click on picture to enlarge.</p>
                  <Image
                    src="/images/feed-pellets.jpg"
                    alt="EQ Feeds Pellets"
                    width={175}
                    height={233}
                    className="mx-auto border-2 border-border"
                  />
                </div>

                <p className="text-center font-bold italic text-accent text-lg">
                  FEED LESS AND<br />SAVE MONEY!
                </p>
              </div>
            </div>

            {/* Brochures Section */}
            <div className="mt-8 grid md:grid-cols-3 gap-6 bg-muted p-6 rounded">
              <div className="text-center">
                <p className="text-sm mb-2">
                  Click here to see our brochure or to print out our brochure.
                </p>
                <Link href="/brochure" className="block">
                  <Image
                    src="/images/brochure-thumb.jpg"
                    alt="EQ Feeds Brochure"
                    width={105}
                    height={207}
                    className="mx-auto border-2 border-border"
                  />
                </Link>
              </div>

              <div className="text-center">
                <p className="text-sm mb-2">
                  Click here to see our supplement brochure or to print out our supplement brochure.
                </p>
                <Link href="/supplement-brochure" className="block">
                  <Image
                    src="/images/supplement-brochure-thumb.jpg"
                    alt="EQ Feeds Supplement Brochure"
                    width={105}
                    height={208}
                    className="mx-auto border-2 border-border"
                  />
                </Link>
              </div>

              <div className="text-center space-y-4">
                <a
                  href="http://www.redmondnatural.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src="/images/redmond.jpg"
                    alt="Redmond Minerals"
                    width={100}
                    height={41}
                    className="mx-auto"
                  />
                </a>
                <a
                  href="http://www.diamondv.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src="/images/diamondv.jpg"
                    alt="Diamond V"
                    width={100}
                    height={41}
                    className="mx-auto"
                  />
                </a>
              </div>
            </div>
          </main>
        </div>
      </div>

      <Footer />
    </div>
  )
}
