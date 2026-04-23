import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { ProductsSidebar } from "@/components/products-sidebar"
import { Footer } from "@/components/footer"
import { notFound } from "next/navigation"

const products: Record<string, {
  name: string
  tagline: string
  description: string
  image: string
  features: string[]
}> = {
  "baby-bloom": {
    name: "Baby Bloom",
    tagline: "The Complete Feed for Your Growing Baby",
    description: "Baby Bloom is specially formulated for growing foals and young horses. Also used for growing halter babies.",
    image: "/images/baby-bloom.jpg",
    features: [
      "Complete nutrition for growing foals",
      "Balanced calcium and phosphorus ratios",
      "Supports healthy bone development",
      "Promotes muscle growth",
      "Contains Diamond V Yeast for digestive health",
    ],
  },
  "summit": {
    name: "Summit",
    tagline: "The Peak Performance Horse Feed",
    description: "Summit is designed for working and competition horses that need peak performance nutrition.",
    image: "/images/summit.jpg",
    features: [
      "High energy for working horses",
      "Supports muscle development and recovery",
      "Enhanced endurance and stamina",
      "Balanced nutrition for competition",
      "Contains natural minerals and sea salt",
    ],
  },
  "thrive": {
    name: "Thrive",
    tagline: "The Versatile Horse Feed for Most Adults",
    description: "Thrive is our versatile formula suitable for most adult horses in moderate work.",
    image: "/images/thrive.jpg",
    features: [
      "Balanced nutrition for adult horses",
      "Maintains healthy weight",
      "Supports coat and hoof health",
      "Easy to digest formula",
      "Cost-effective feeding",
    ],
  },
  "silver": {
    name: "Silver",
    tagline: "Advanced Feed for Older Adults and Revitalization",
    description: "Silver is formulated for senior horses and those needing revitalization.",
    image: "/images/silver.jpg",
    features: [
      "Easy to chew and digest",
      "Supports joint health",
      "Enhanced vitamin and mineral content",
      "Helps maintain body condition",
      "Ideal for senior horses",
    ],
  },
  "renu": {
    name: "ReNu",
    tagline: "The Best Feed for Foundered Horses",
    description: "ReNu is specially formulated for horses recovering from founder or with metabolic concerns.",
    image: "/images/renu.jpg",
    features: [
      "Low sugar and starch content",
      "Supports hoof recovery",
      "Balanced nutrition for metabolic horses",
      "Safe for insulin-resistant horses",
      "Promotes overall health",
    ],
  },
  "legs-plus": {
    name: "Legs Plus",
    tagline: "Leg and Joint Support Supplement",
    description: "Legs Plus provides essential nutrients to support healthy legs and joints.",
    image: "/images/legs-plus.jpg",
    features: [
      "Supports joint health",
      "Promotes strong legs",
      "Contains glucosamine",
      "Easy to feed",
    ],
  },
  "only-one": {
    name: "Only-One",
    tagline: "Complete Vitamin and Mineral Supplement",
    description: "Only-One is an all-in-one vitamin and mineral supplement for horses.",
    image: "/images/only-one.jpg",
    features: [
      "Complete vitamin profile",
      "Essential minerals",
      "Supports overall health",
      "Easy daily feeding",
    ],
  },
  "eq-lytes": {
    name: "EQ Lytes",
    tagline: "Electrolyte Supplement",
    description: "EQ Lytes provides essential electrolytes for horses during work and hot weather.",
    image: "/images/eq-lytes.jpg",
    features: [
      "Replaces lost electrolytes",
      "Supports hydration",
      "Ideal for working horses",
      "Easy to administer",
    ],
  },
  "eq-lytes-daily": {
    name: "EQ Lytes-Daily",
    tagline: "Daily Electrolyte Maintenance",
    description: "EQ Lytes-Daily provides a lower dose of electrolytes for daily maintenance.",
    image: "/images/eq-lytes-daily.jpg",
    features: [
      "Daily electrolyte support",
      "Maintains mineral balance",
      "Supports overall hydration",
      "Cost-effective maintenance",
    ],
  },
}

export function generateStaticParams() {
  return Object.keys(products).map((slug) => ({ slug }))
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return params.then(({ slug }) => {
    const product = products[slug]
    if (!product) return { title: "Product Not Found" }
    return {
      title: `${product.name} | EQ Feeds`,
      description: product.description,
    }
  })
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = products[slug]

  if (!product) {
    notFound()
  }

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
              <h1 className="text-2xl font-bold text-accent text-center mb-2">
                {product.name}
              </h1>
              <p className="text-lg font-bold text-center mb-6 text-secondary">
                {product.tagline}
              </p>

              <div className="bg-white p-6 rounded border border-muted">
                <div className="text-center mb-6">
                  <Link href="/why-feed-eq" className="inline-block">
                    <div className="bg-accent text-white font-bold py-2 px-4 rounded hover:bg-accent/90 transition-colors">
                      Why Feed EQ Feeds?
                    </div>
                  </Link>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={300}
                      height={400}
                      className="mx-auto border-2 border-border"
                    />
                  </div>

                  <div>
                    <p className="mb-4">{product.description}</p>

                    <h3 className="font-bold mb-2">Features:</h3>
                    <ul className="list-disc list-inside space-y-1">
                      {product.features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>

                    <div className="mt-6 p-4 bg-muted rounded">
                      <p className="text-center">
                        <strong>Net Weight:</strong> 50 lb (22.68 kg)
                      </p>
                      <p className="text-center mt-2">
                        <strong>Manufactured by:</strong><br />
                        Equine &amp; Farm Supply<br />
                        Taylorville, IL 62568
                      </p>
                      <p className="text-center font-bold text-lg mt-2">
                        1-217-824-7897
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 text-center">
                  <Link href="/" className="text-accent font-bold hover:underline">
                    &larr; BACK TO HOME
                  </Link>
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
