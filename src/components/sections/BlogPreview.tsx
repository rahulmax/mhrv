import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import BlogCard from "@/components/BlogCard";
import Button from "@/components/ui/Button";

const blogPosts = [
  {
    title: "What is Phosphating?",
    excerpt:
      "A complete guide to phosphating for powder coaters \u2014 what it is, why it matters, and how it works.",
    slug: "what-is-phosphating",
    date: "2026-01-15",
  },
  {
    title: "3-in-1 vs 7-Tank Process",
    excerpt:
      "Comparing the traditional multi-tank phosphating process with modern 3-in-1 solutions.",
    slug: "3-in-1-vs-7-tank",
    date: "2026-02-01",
  },
  {
    title: "How to Phosphate by Brushing",
    excerpt:
      "Step-by-step guide to brush phosphating metal parts before powder coating.",
    slug: "how-to-phosphate-by-brushing",
    date: "2026-02-15",
  },
];

export default function BlogPreview() {
  return (
    <SectionWrapper dark={false} id="blog">
      <SectionHeading
        label="Knowledge Base"
        title="Learn About Phosphating"
        dark={false}
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        {blogPosts.map((post, i) => (
          <AnimateOnScroll key={post.slug} delay={i * 0.15}>
            <BlogCard {...post} />
          </AnimateOnScroll>
        ))}
      </div>
      <div className="flex justify-center mt-8">
        <Button variant="ghost" href="/blog">
          View All Articles &rarr;
        </Button>
      </div>
    </SectionWrapper>
  );
}
