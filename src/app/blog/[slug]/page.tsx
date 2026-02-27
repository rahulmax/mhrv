import { Metadata } from 'next';
import Link from 'next/link';
import { getAllPosts, getPostBySlug } from '@/lib/blog';
import MdxContent from '@/components/MdxContent';
import PlaceholderImage from '@/components/ui/PlaceholderImage';
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import { blogImages } from '@/data/images';

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  return {
    title: `${post.title} | InstaPhos`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  // Get related posts (other posts, excluding current)
  const allPosts = getAllPosts();
  const relatedPosts = allPosts.filter((p) => p.slug !== slug).slice(0, 2);

  const formattedDate = new Date(post.date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <main id="main-content" className="bg-light min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-28 pb-20 lg:pt-36 lg:pb-28">
        {/* Back link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-light transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          Back to Knowledge Base
        </Link>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-dark leading-tight">
          {post.title}
        </h1>

        {/* Meta row */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-4 text-sm text-muted-dark">
          <span className="inline-flex items-center gap-1.5">
            <User size={14} />
            {post.author}
          </span>
          <span className="text-muted">|</span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar size={14} />
            {formattedDate}
          </span>
          <span className="text-muted">|</span>
          <span className="inline-flex items-center gap-1.5">
            <Clock size={14} />
            {post.readingTime}
          </span>
        </div>

        {/* Featured image */}
        <div className="mt-8">
          <PlaceholderImage label={post.title} aspectRatio="16/9" src={blogImages[slug]} />
        </div>

        {/* MDX content */}
        <article className="mt-10">
          <MdxContent source={post.content} />
        </article>

        {/* Divider */}
        <hr className="border-t border-dark/10 mt-16 mb-12" />

        {/* Related articles */}
        {relatedPosts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-dark mb-6">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedPosts.map((related) => (
                <Link
                  key={related.slug}
                  href={`/blog/${related.slug}`}
                  className="group block rounded-lg border border-dark/10 p-5 hover:border-dark/30 hover:bg-green/5 transition-all duration-300"
                >
                  <div className="flex items-center gap-3 text-xs text-muted-dark mb-2">
                    <span className="inline-flex items-center gap-1">
                      <Calendar size={12} />
                      {new Date(related.date).toLocaleDateString('en-IN', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={12} />
                      {related.readingTime}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-dark group-hover:text-accent transition-colors leading-snug">
                    {related.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-dark leading-relaxed line-clamp-2">
                    {related.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
