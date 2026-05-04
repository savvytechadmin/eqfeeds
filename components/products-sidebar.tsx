import Link from "next/link"

const products = [
  {
    href: "/products/baby-bloom",
    name: "BABY BLOOM",
    description: "The complete feed for your growing baby. (Also used for growing halter babies.)",
  },
  {
    href: "/products/summit",
    name: "SUMMIT",
    description: "The peak performance horse feed for working and competition.",
  },
  {
    href: "/products/thrive",
    name: "THRIVE",
    description: "The versatile horse feed for most adults.",
  },
  {
    href: "/products/renu",
    name: "ReNu",
    description: "The best feed for foundered horses.",
  },
  {
    href: "/products/silver",
    name: "SILVER",
    description: "The advanced horse feed for older adults and revitalization.",
  },
]

export function ProductsSidebar() {
  return (
    <aside className="w-full lg:w-80 bg-primary p-6">
      <p className="text-white text-sm text-center mb-6">
        Click on name to go to feed page.
      </p>
      
      <div className="space-y-6">
        {products.map((product) => (
          <div key={product.href} className="text-center">
            <Link
              href={product.href}
              className="text-white font-black text-xl hover:underline block mb-1"
            >
              {product.name}
            </Link>
            <p className="text-white text-sm">{product.description}</p>
          </div>
        ))}
      </div>
    </aside>
  )
}
