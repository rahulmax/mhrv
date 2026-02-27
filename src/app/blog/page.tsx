import { Metadata } from 'next';
import Link from 'next/link';
import { getAllPosts } from '@/lib/blog';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeading from '@/components/ui/SectionHeading';
import PlaceholderImage from '@/components/ui/PlaceholderImage';
import Card from '@/components/ui/Card';
import { Calendar, Clock } from 'lucide-react';
import { blogImages } from '@/data/images';

export const metadata: Metadata = {
  title: 'Knowledge Base | InstaPhos',
  description:
    'Phosphating guides, tutorials, and industry insights from InstaPhos by MHRV Enterprises.',
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main id="main-content">
      {/* Hero banner */}
      <section className="bg-sage pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-[1]">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-green-dark bg-green/20 rounded-full px-4 py-1.5 mb-4">
            Resources
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-dark">
            Knowledge Base
          </h1>
          <p className="mt-4 text-lg text-muted-dark max-w-2xl mx-auto">
            Phosphating guides, tutorials, and industry insights to help you
            achieve better powder coating results.
          </p>
        </div>
      </section>

      {/* Blog grid */}
      <SectionWrapper alt>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group h-full">
              <Card hover className="h-full flex flex-col">
                <PlaceholderImage
                  label={post.title}
                  aspectRatio="16/9"
                  className="mb-5 -mx-6 -mt-6 rounded-t-lg rounded-b-none"
                  src={blogImages[post.slug]}
                />

                <div className="flex items-center gap-3 text-xs text-muted-dark mb-3">
                  <span className="inline-flex items-center gap-1">
                    <Calendar size={14} />
                    {new Date(post.date).toLocaleDateString('en-IN', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock size={14} />
                    {post.readingTime}
                  </span>
                </div>

                <h2 className="text-lg font-semibold text-dark group-hover:text-accent transition-colors leading-snug mb-2">
                  {post.title}
                </h2>

                <p className="text-sm text-muted-dark leading-relaxed mb-4 flex-1">
                  {post.excerpt}
                </p>

                <span className="text-sm font-semibold text-accent group-hover:text-accent-light transition-colors mt-auto">
                  Read More &rarr;
                </span>
              </Card>
            </Link>
          ))}
        </div>
      </SectionWrapper>
    </main>
  );
}
