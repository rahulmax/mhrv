import Link from "next/link";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import type { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.slug}`} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:rounded-2xl block">
      <Card hover>
        <PlaceholderImage aspectRatio="4/3" label={product.name} />
        <h3 className="font-semibold text-white mt-4">{product.name}</h3>
        <p className="text-sm text-muted mt-1">{product.tagline}</p>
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
