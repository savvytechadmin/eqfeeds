import Image from "next/image"
import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { ProductsSidebar } from "@/components/products-sidebar"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "About Us | EQ Feeds - Taylorville, IL",
  description: "Learn about EQ Feeds, founded by Laura Macke in 1999. We provide the finest horse pellet feeds with locked formulas for consistent quality.",
}

export default function AboutPage() {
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
                ABOUT US
              </h1>

              <div className="bg-white p-6 rounded border border-muted">
                <div className="prose prose-sm max-w-none">
                  <p className="mb-4">
                    With experience raising horses, cattle, hogs, and ducks, feed sales was an obvious career choice for Laura Macke. While working as a feed sales person in the 1990&apos;s Laura gained knowledge and experience.
                  </p>

                  <p className="mb-4">
                    Because of her love for horses and her hands on experience as a cattle and hog producer, to Laura, selling feed that provided quality nutrition became a matter of conscience.
                  </p>

                  <p className="mb-4">
                    As a sales person Laura came to the realization that the goals of feed companies were not always aligned with her ideals of providing the very best for the animals and their owners. She learned that quoted percentages on a tag did not necessarily indicate the digestibility of the ingredients or absorbability of the nutritional content. &quot;Crude Protein&quot;, &quot;Crude Fiber&quot;, and &quot;Crude Fat&quot; meant that ingredients and quality could vary batch to batch. Consequently she learned that the source of and processing of each individual ingredient, especially chemical additives, could produce a benefit or a health threat to the animal.
                  </p>

                  <p className="mb-4">
                    In 1999, Laura employed her knowledge, experience, and love for horses to start <span className="italic font-bold text-accent">EqFeeds</span>&trade;. Her belief that many horse owners shared her passion proved true as <span className="italic font-bold text-accent">EqFeeds</span>&trade; immediately gained acceptance in her local market. Because she was both manufacturer and retailer she was able to maintain high quality at an attractive retail price. Though commodity prices continue to move all over the board, she has never compromised quality. Her mission was then and is today to provide the finest nutrition available.
                  </p>

                  <p className="mb-4">
                    Laura has continually reviewed and evaluated her product formulas as equine science grows its knowledge base. In 2004 she became acquainted with a well known professor of Veterinary Science. Laura submitted her formulas to the professor, for his review and opinion. At his recommendation the formulas were &quot;fine tuned&quot; and a natural mineral sea salt and montmorillanite clay were added to all <span className="italic font-bold text-accent">EqFeeds</span>&trade;.
                  </p>

                  <p className="mb-4">
                    Our formulas are locked. Our quality is consistent. Not only does each tag show the same nutritional analysis but each bag contains the same quality ingredients, batch after batch. No substitutions, no compromising. We are confident that any side-by-side comparison with any other feed will prove the quality of our product line. Try <span className="italic font-bold text-accent">EqFeeds</span>&trade; and see the results in your horses.
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-4 mt-8">
                  <Image
                    src="/images/about-1.jpg"
                    alt="EQ Feeds Facility"
                    width={200}
                    height={136}
                    className="mx-auto border-2 border-border"
                  />
                  <Image
                    src="/images/about-2.jpg"
                    alt="EQ Feeds Production"
                    width={200}
                    height={132}
                    className="mx-auto border-2 border-border"
                  />
                  <Image
                    src="/images/about-3.jpg"
                    alt="EQ Feeds Quality"
                    width={200}
                    height={134}
                    className="mx-auto border-2 border-border"
                  />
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
