import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { productImages } from "@/data/images";

export default function Products() {
  const heroProduct = products.find((p) => p.isHero);
  const otherProducts = products.filter((p) => p !== heroProduct);

  return (
    <SectionWrapper id="products">
      <SectionHeading label="Our Products" title="Engineered for Every Process" />

      {/* Hero spotlight */}
      {heroProduct && (
        <AnimateOnScroll>
          <div className="grid lg:grid-cols-2 gap-8 mt-12">
            <PlaceholderImage
              aspectRatio="4/3"
              label={heroProduct.name}
              src={productImages[heroProduct.slug]}
            />
            <div className="flex flex-col justify-center">
              <h3 className="text-3xl font-bold text-dark">
                {heroProduct.name}
              </h3>
              <p className="text-green-dark mt-2">{heroProduct.tagline}</p>
              <p className="text-muted-dark mt-4">{heroProduct.description}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {heroProduct.methods.map((method) => (
                  <Badge key={method} variant="method">
                    {method}
                  </Badge>
                ))}
                {heroProduct.metals.map((metal) => (
                  <Badge key={metal} variant="metal">
                    {metal}
                  </Badge>
                ))}
              </div>
              <p className="text-sm text-muted-dark mt-4">
                Mix Ratio:{" "}
                <span className="text-dark font-medium">
                  {heroProduct.mixRatio}
                </span>
              </p>
              <div className="mt-6">
                <Button href={`/products/${heroProduct.slug}`}>
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </AnimateOnScroll>
      )}

      {/* Product grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
        {otherProducts.map((product, i) => (
          <AnimateOnScroll key={product.slug} delay={i * 0.1} className="h-full">
            <ProductCard product={product} />
          </AnimateOnScroll>
        ))}
      </div>
    </SectionWrapper>
  );
}
