import Link from "next/link";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import type { Product } from "@/data/products";
import { productImages } from "@/data/images";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.slug}`} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:rounded-lg block h-full">
      <Card hover withMarkers className="h-full flex flex-col">
        <PlaceholderImage aspectRatio="4/3" label={product.name} src={productImages[product.slug]} />
        <h3 className="font-semibold text-dark mt-4">{product.name}</h3>
        <p className="text-sm text-muted-dark mt-1 flex-1">{product.tagline}</p>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {product.methods.map((method) => (
            <Badge key={method} variant="method">
              {method}
            </Badge>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5 mt-2">
          {product.metals.map((metal) => (
            <Badge key={metal} variant="metal">
              {metal}
            </Badge>
          ))}
        </div>
      </Card>
    </Link>
  );
}
