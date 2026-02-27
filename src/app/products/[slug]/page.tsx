import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import { company } from "@/data/company";
import Button from "@/components/ui/Button";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import { ArrowLeft, MessageCircle } from "lucide-react";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  return {
    title: product.name,
    description: product.tagline,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Params;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  // Get related products: same category first, then others, exclude current
  const sameCategory = products.filter(
    (p) => p.category === product.category && p.slug !== product.slug
  );
  const otherProducts = products.filter(
    (p) => p.category !== product.category && p.slug !== product.slug
  );
  const relatedProducts = [...sameCategory, ...otherProducts].slice(0, 3);

  const whatsappMessage = encodeURIComponent(
    `Hi, I'm interested in ${product.name}. Please share details.`
  );
  const whatsappUrl = `https://wa.me/${company.whatsapp}?text=${whatsappMessage}`;

  return (
    <main id="main-content" className="bg-light min-h-screen">
      {/* Back link */}
      <div className="max-w-6xl mx-auto px-4 pt-28 pb-4">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-accent hover:text-accent-green transition text-sm font-medium"
        >
          <ArrowLeft size={16} />
          Back to Products
        </Link>
      </div>

      {/* Product hero section */}
      <section className="max-w-6xl mx-auto py-8 lg:py-16 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Product image */}
          <AnimateOnScroll>
            <div
              className="bg-gradient-to-br from-accent/10 to-accent-green/10 rounded-2xl flex flex-col items-center justify-center"
              style={{ aspectRatio: "4/3" }}
            >
              <span className="text-sm text-muted-dark">{product.name}</span>
            </div>
          </AnimateOnScroll>

          {/* Right: Product details */}
          <AnimateOnScroll delay={0.15}>
            <div>
              {/* Category badge */}
              <span className="text-xs uppercase tracking-widest text-accent font-semibold">
                {product.category === "3-in-1"
                  ? "3-in-1 Solution"
                  : product.category === "eco"
                    ? "Eco Range"
                    : "Specialty Product"}
              </span>

              {/* Product name */}
              <h1 className="text-3xl sm:text-4xl font-bold text-dark mt-2">
                {product.name}
              </h1>

              {/* Tagline */}
              <p className="text-xl text-muted-dark mt-2">{product.tagline}</p>

              {/* Description */}
              <p className="text-muted-dark mt-4 leading-relaxed">
                {product.description}
              </p>

              {/* Method badges */}
              <div className="mt-6 flex flex-wrap gap-2">
                {product.methods.map((method) => (
                  <span
                    key={method}
                    className="text-xs px-3 py-1.5 rounded-full font-medium border border-accent/30 text-accent bg-accent/10"
                  >
                    {method}
                  </span>
                ))}
              </div>

              {/* Metal badges */}
              <div className="mt-3 flex flex-wrap gap-2">
                {product.metals.map((metal) => (
                  <span
                    key={metal}
                    className="text-xs px-3 py-1.5 rounded-full font-medium bg-gray-100 text-muted-dark border border-gray-200"
                  >
                    {metal}
                  </span>
                ))}
              </div>

              {/* Mix ratio */}
              <p className="mt-4 text-sm text-muted-dark">
                <span className="font-medium text-dark">Mix Ratio:</span>{" "}
                {product.mixRatio}
              </p>

              {/* WhatsApp CTA */}
              <div className="mt-8">
                <Button
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  icon={<MessageCircle size={18} />}
                >
                  Enquire About This Product
                </Button>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Treatment Schedule section */}
      <section className="max-w-3xl mx-auto mt-8 lg:mt-16 px-4">
        <AnimateOnScroll>
          <div className="bg-white border border-gray-100 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-dark mb-8">How to Use</h2>
            <ol className="space-y-4">
              {product.treatmentSchedule.map((step, index) => (
                <li key={index} className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full gradient-accent text-white text-sm font-semibold flex items-center justify-center">
                    {index + 1}
                  </span>
                  <p className="text-muted-dark leading-relaxed pt-1">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </AnimateOnScroll>
      </section>

      {/* Related Products section */}
      <section className="max-w-6xl mx-auto mt-16 lg:mt-24 px-4 pb-20">
        <AnimateOnScroll>
          <h2 className="text-2xl font-bold text-dark mb-8">Other Products</h2>
        </AnimateOnScroll>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {relatedProducts.map((related, i) => (
            <AnimateOnScroll key={related.slug} delay={i * 0.1}>
              <Link
                href={`/products/${related.slug}`}
                className="block h-full"
              >
                <div className="bg-white border border-gray-200 rounded-2xl p-6 hover:border-accent/30 hover:shadow-lg transition-all duration-300 h-full">
                  <div
                    className="rounded-xl flex flex-col items-center justify-center bg-gradient-to-br from-accent/10 to-accent-green/10"
                    style={{ aspectRatio: "4/3" }}
                  >
                    <span className="text-sm text-muted-dark">
                      {related.name}
                    </span>
                  </div>
                  <h3 className="font-semibold text-dark mt-4">
                    {related.name}
                  </h3>
                  <p className="text-sm text-muted-dark mt-1">
                    {related.tagline}
                  </p>
                </div>
              </Link>
            </AnimateOnScroll>
          ))}
        </div>
      </section>
    </main>
  );
}
