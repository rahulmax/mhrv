import Link from "next/link";
import { products } from "@/data/products";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

export const metadata = {
  title: "Products",
  description:
    "Explore the complete InstaPhos product line — 3-in-1 phosphating solutions, eco range, and specialty chemicals for metal pretreatment.",
};

const heroProducts = products.filter((p) => p.category === "3-in-1");
const ecoProducts = products.filter((p) => p.category === "eco");
const specialtyProducts = products.filter((p) => p.category === "specialty");

export default function ProductsPage() {
  return (
    <main id="main-content">
      {/* Dark hero banner */}
      <section className="bg-dark bg-grain pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-[1]">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
            Our Products
          </h1>
          <p className="mt-4 text-lg text-muted max-w-2xl mx-auto">
            Complete range of phosphating solutions for every process
          </p>
        </div>
      </section>

      {/* Products listing — light background */}
      <SectionWrapper dark={false}>
        {/* 3-in-1 Solutions */}
        <div className="mb-20">
          <SectionHeading
            title="3-in-1 Solutions"
            description="Our flagship products that degrease, derust, and phosphate in a single step"
            dark={false}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {heroProducts.map((product, i) => (
              <AnimateOnScroll key={product.slug} delay={i * 0.1}>
                <Link href={`/products/${product.slug}`} className="block h-full">
                  <div className="bg-white border border-gray-200 rounded-lg p-6 hover:border-accent/30 transition-all duration-300 h-full">
                    <div
                      className="rounded-lg flex flex-col items-center justify-center bg-gradient-to-br from-accent/10 to-accent/5"
                      style={{ aspectRatio: "4/3" }}
                    >
                      <span className="text-sm text-muted-dark">{product.name}</span>
                    </div>
                    <h3 className="font-semibold text-[#111111] mt-4 text-lg">
                      {product.name}
                    </h3>
                    <p className="text-sm text-muted-dark mt-1">{product.tagline}</p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {product.methods.map((method) => (
                        <span
                          key={method}
                          className="text-xs px-2.5 py-1 rounded font-semibold uppercase tracking-wide border border-accent/40 text-accent bg-accent/10"
                        >
                          {method}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {product.metals.map((metal) => (
                        <span
                          key={metal}
                          className="text-xs px-2.5 py-1 rounded font-semibold uppercase tracking-wide bg-gray-100 text-muted-dark"
                        >
                          {metal}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </AnimateOnScroll>
            ))}
          </div>
        </div>

        {/* Eco Range */}
        <div className="mb-20">
          <SectionHeading
            title="Eco Range"
            description="Environment-friendly phosphating solutions for sustainable metal pretreatment"
            dark={false}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {ecoProducts.map((product, i) => (
              <AnimateOnScroll key={product.slug} delay={i * 0.1}>
                <Link href={`/products/${product.slug}`} className="block h-full">
                  <div className="bg-white border border-gray-200 rounded-lg p-6 hover:border-accent/30 transition-all duration-300 h-full">
                    <div
                      className="rounded-lg flex flex-col items-center justify-center bg-gradient-to-br from-accent/10 to-accent/5"
                      style={{ aspectRatio: "4/3" }}
                    >
                      <span className="text-sm text-muted-dark">{product.name}</span>
                    </div>
                    <h3 className="font-semibold text-[#111111] mt-4 text-lg">
                      {product.name}
                    </h3>
                    <p className="text-sm text-muted-dark mt-1">{product.tagline}</p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {product.methods.map((method) => (
                        <span
                          key={method}
                          className="text-xs px-2.5 py-1 rounded font-semibold uppercase tracking-wide border border-accent/40 text-accent bg-accent/10"
                        >
                          {method}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {product.metals.map((metal) => (
                        <span
                          key={metal}
                          className="text-xs px-2.5 py-1 rounded font-semibold uppercase tracking-wide bg-gray-100 text-muted-dark"
                        >
                          {metal}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </AnimateOnScroll>
            ))}
          </div>
        </div>

        {/* Specialty Products */}
        <div>
          <SectionHeading
            title="Specialty Products"
            description="Purpose-built formulations for specific metals and industrial processes"
            dark={false}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {specialtyProducts.map((product, i) => (
              <AnimateOnScroll key={product.slug} delay={i * 0.1}>
                <Link href={`/products/${product.slug}`} className="block h-full">
                  <div className="bg-white border border-gray-200 rounded-lg p-6 hover:border-accent/30 transition-all duration-300 h-full">
                    <div
                      className="rounded-lg flex flex-col items-center justify-center bg-gradient-to-br from-accent/10 to-accent/5"
                      style={{ aspectRatio: "4/3" }}
                    >
                      <span className="text-sm text-muted-dark">{product.name}</span>
                    </div>
                    <h3 className="font-semibold text-[#111111] mt-4 text-lg">
                      {product.name}
                    </h3>
                    <p className="text-sm text-muted-dark mt-1">{product.tagline}</p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {product.methods.map((method) => (
                        <span
                          key={method}
                          className="text-xs px-2.5 py-1 rounded font-semibold uppercase tracking-wide border border-accent/40 text-accent bg-accent/10"
                        >
                          {method}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {product.metals.map((metal) => (
                        <span
                          key={metal}
                          className="text-xs px-2.5 py-1 rounded font-semibold uppercase tracking-wide bg-gray-100 text-muted-dark"
                        >
                          {metal}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </main>
  );
}
