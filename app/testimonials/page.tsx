import Image from "next/image"
import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { ProductsSidebar } from "@/components/products-sidebar"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Testimonials | EQ Feeds - Taylorville, IL",
  description: "Read testimonials from satisfied EQ Feeds customers. See the results our premium horse feed has achieved.",
}

const testimonials = [
  {
    id: 1,
    image: "/images/testimonial-1.jpg",
    text: "My horses have never looked better since switching to EQ Feeds!",
  },
  {
    id: 2,
    image: "/images/testimonial-2.jpg",
    text: "The quality and consistency of EQ Feeds is unmatched.",
  },
  {
    id: 3,
    image: "/images/testimonial-3.jpg",
    text: "I feed less and my horses are healthier. Great value!",
  },
]

export default function TestimonialsPage() {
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
                TESTIMONIALS
              </h1>

              <div className="bg-white p-6 rounded border border-muted">
                <p className="text-center mb-8">
                  See what our customers have to say about EQ Feeds!
                </p>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {testimonials.map((testimonial) => (
                    <div key={testimonial.id} className="bg-muted p-4 rounded text-center">
                      <Image
                        src={testimonial.image}
                        alt={`Testimonial ${testimonial.id}`}
                        width={200}
                        height={150}
                        className="mx-auto mb-4 border-2 border-border"
                      />
                      <p className="italic">&quot;{testimonial.text}&quot;</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 text-center">
                  <p className="text-lg font-bold text-accent">
                    Have a testimonial to share?
                  </p>
                  <p className="mt-2">
                    Contact us at{" "}
                    <a href="mailto:info@eqfeeds.com" className="text-accent hover:underline">
                      info@eqfeeds.com
                    </a>
                  </p>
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
