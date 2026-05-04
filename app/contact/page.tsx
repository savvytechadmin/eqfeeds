import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { ProductsSidebar } from "@/components/products-sidebar"
import { Footer } from "@/components/footer"
import { Mail, Phone, MapPin } from "lucide-react"

export const metadata = {
  title: "Contact Us | EQ Feeds - Taylorville, IL",
  description: "Contact Laura Macke at EQ Feeds. Located in Taylorville, IL. Phone: 217-824-7897. Email: info@eqfeeds.com",
}

export default function ContactPage() {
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
                CONTACT US
              </h1>

              <div className="bg-white p-8 rounded border border-muted max-w-xl mx-auto">
                <h2 className="text-xl font-bold text-red-600 text-center mb-8">
                  PLEASE FEEL FREE TO CONTACT LAURA MACKE ABOUT ANY QUESTIONS YOU MAY HAVE ABOUT EQ FEEDS!
                </h2>

                <div className="text-center space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">Laura A. Macke</h3>
                    <p className="text-xl font-bold">Equine &amp; Farm Supply</p>
                  </div>

                  <div className="flex items-center justify-center gap-2">
                    <MapPin className="text-accent" size={20} />
                    <div>
                      <p className="font-bold">1114 N. 1250 E. Road</p>
                      <p className="font-bold">Taylorville, IL 62568</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-2">
                    <Mail className="text-accent" size={20} />
                    <a 
                      href="mailto:info@eqfeeds.com" 
                      className="text-accent font-bold text-lg hover:underline"
                    >
                      info@eqfeeds.com
                    </a>
                  </div>

                  <div className="flex items-center justify-center gap-2">
                    <Phone className="text-accent" size={20} />
                    <div>
                      <p className="font-bold text-lg">Phone: 217-824-7897</p>
                      <p className="font-bold text-lg">Fax: 217-824-5458</p>
                    </div>
                  </div>

                  <div className="mt-8 p-4 bg-muted rounded">
                    <p className="italic font-bold">
                      *Please call before your order!
                    </p>
                    <p className="font-bold mt-2">Thank you!</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 bg-muted p-4 rounded text-center">
                <p>We accept payment by cash, check, or money order.</p>
              </div>
            </div>
          </main>
        </div>
      </div>

      <Footer />
    </div>
  )
}
