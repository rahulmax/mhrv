import Link from "next/link";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import { blogImages } from "@/data/images";

interface BlogCardProps {
  title: string;
  excerpt: string;
  slug: string;
  date: string;
}

export default function BlogCard({ title, excerpt, slug, date }: BlogCardProps) {
  const formattedDate = new Date(date).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <Link href={`/blog/${slug}`} className="group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:rounded-lg h-full">
      <div className="bg-white border border-dark/10 rounded-lg overflow-hidden h-full flex flex-col">
        <PlaceholderImage aspectRatio="16/9" label={title} src={blogImages[slug]} />
        <div className="p-6 flex flex-col flex-1">
          <span className="text-sm text-muted-dark">
            {formattedDate} &middot; 5 min read
          </span>
          <h3 className="font-semibold text-lg text-dark mt-2 group-hover:text-accent transition">
            {title}
          </h3>
          <p className="text-sm text-muted-dark mt-2 line-clamp-2 flex-1">
            {excerpt}
          </p>
          <span className="text-accent text-sm font-medium mt-4 inline-block hover:text-accent-light transition">
            Read More &rarr;
          </span>
        </div>
      </div>
    </Link>
  );
}
