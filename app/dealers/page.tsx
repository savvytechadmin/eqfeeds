import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { ProductsSidebar } from "@/components/products-sidebar"
import { Footer } from "@/components/footer"
import { MapPin, Phone } from "lucide-react"

export const metadata = {
  title: "Dealers | EQ Feeds - Taylorville, IL",
  description: "Find EQ Feeds dealers near you. Contact us to become a dealer.",
}

export default function DealersPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="max-w-6xl mx-auto w-full border border-border">
        <div className="flex flex-col lg:flex-row">
          <div className="flex-1">
            <Header />
          </div>
          <ProductsSidebar />
        </div>

        <div className="flex flex-col lg:flex-row bg-white border-t border-border">
          <Sidebar />
          
          <main className="flex-1 p-6">
            <div className="bg-muted p-6 rounded">
              <h1 className="text-2xl font-bold text-accent text-center mb-6 border-b border-border pb-4">
                DEALERS
              </h1>

              <div className="bg-white p-6 rounded border border-muted">
                <div className="text-center mb-8">
                  <h2 className="text-xl font-bold mb-4">Main Location</h2>
                  <div className="inline-flex items-center gap-2 mb-2">
                    <MapPin className="text-accent" size={20} />
                    <span className="font-bold">Equine &amp; Farm Supply</span>
                  </div>
                  <p>1114 N. 1250 E. Road</p>
                  <p>Taylorville, IL 62568</p>
                  <div className="inline-flex items-center gap-2 mt-2">
                    <Phone className="text-accent" size={20} />
                    <span className="font-bold">217-824-7897</span>
                  </div>
                </div>

                <div className="border-t border-muted pt-6">
                  <h2 className="text-xl font-bold text-center mb-4">Interested in Becoming a Dealer?</h2>
                  <p className="text-center mb-4">
                    We are always looking for quality dealers to carry our products. If you are interested in becoming an EQ Feeds dealer, please contact us!
                  </p>
                  <div className="text-center">
                    <a
                      href="mailto:info@eqfeeds.com"
                      className="inline-block bg-primary text-white font-bold py-2 px-6 rounded hover:bg-primary/90 transition-colors"
                    >
                      Contact Us About Becoming a Dealer
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>

      <Footer />
    </div>
  )
}
