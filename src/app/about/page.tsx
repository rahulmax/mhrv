import { Target, Eye } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import Button from "@/components/ui/Button";

export const metadata = {
  title: "About Us",
  description:
    "MHRV Enterprises — Pioneering metal pretreatment solutions from Kannur, Kerala. Manufacturer of InstaPhos phosphating chemicals.",
};

const stats = [
  { value: "15+", label: "Years of Innovation" },
  { value: "500+", label: "Satisfied Clients" },
  { value: "20+", label: "States Served" },
  { value: "9", label: "Products" },
];

export default function AboutPage() {
  return (
    <main id="main-content">
      {/* Dark hero banner */}
      <section className="bg-dark bg-grain pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-[1]">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
            About MHRV Enterprises
          </h1>
          <p className="mt-4 text-lg text-muted max-w-2xl mx-auto">
            Pioneering Metal Pretreatment from Kerala Since 2010
          </p>
        </div>
      </section>

      {/* Company story — light section */}
      <SectionWrapper dark={false}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <AnimateOnScroll>
            <div
              className="bg-gradient-to-br from-accent/10 to-accent/5 rounded-lg flex flex-col items-center justify-center"
              style={{ aspectRatio: "4/3" }}
            >
              <span className="text-sm text-muted-dark">
                MHRV Enterprises Facility
              </span>
            </div>
          </AnimateOnScroll>

          {/* Right: Story */}
          <AnimateOnScroll delay={0.15}>
            <div>
              <h2 className="text-3xl font-bold text-[#111111]">Our Story</h2>
              <div className="mt-6 space-y-4 text-muted-dark leading-relaxed">
                <p>
                  MHRV Enterprises was founded with a singular vision: to make
                  professional-grade phosphating accessible to every metal
                  fabricator and powder coating shop in India. Based in Kannur,
                  Kerala, we saw an industry dominated by expensive multi-tank
                  systems and complex chemical processes that were out of reach
                  for small and medium businesses.
                </p>
                <p>
                  Our answer was InstaPhos — a proprietary line of phosphating
                  chemicals that combines degreasing, derusting, and phosphating
                  into a single, easy-to-use formulation. No tanks. No heating.
                  No complex chemistry. Just a brush, a bucket, and InstaPhos.
                </p>
                <p>
                  Over 15 years, we&apos;ve refined our formulations to deliver
                  zinc phosphate coatings that meet IS 101 standards, with zero
                  effluents and room-temperature application. Our products are
                  now trusted by 500+ businesses across 20+ states in India.
                </p>
                <p>
                  As registered trademark owners and patent applicants, we
                  continue to innovate — developing new formulations for
                  aluminum, cast iron, and specialty applications while
                  maintaining our commitment to environmental responsibility.
                </p>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </SectionWrapper>

      {/* Mission & Vision — dark section */}
      <SectionWrapper dark className="py-16 lg:py-16">
        <SectionHeading title="Mission & Vision" dark />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <AnimateOnScroll>
            <Card hover>
              <div className="flex flex-col items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center">
                  <Target size={24} className="text-[#111111]" />
                </div>
                <h3 className="text-xl font-bold text-white">Our Mission</h3>
                <p className="text-muted leading-relaxed">
                  To make professional-grade metal phosphating accessible,
                  affordable, and environmentally responsible for every
                  fabricator and powder coater in India.
                </p>
              </div>
            </Card>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.15}>
            <Card hover>
              <div className="flex flex-col items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center">
                  <Eye size={24} className="text-[#111111]" />
                </div>
                <h3 className="text-xl font-bold text-white">Our Vision</h3>
                <p className="text-muted leading-relaxed">
                  To become India&apos;s most trusted name in innovative surface
                  treatment chemistry, replacing outdated processes with cleaner,
                  simpler, and more effective solutions.
                </p>
              </div>
            </Card>
          </AnimateOnScroll>
        </div>
      </SectionWrapper>

      {/* Key Numbers — light section */}
      <SectionWrapper dark={false}>
        <SectionHeading title="InstaPhos in Numbers" dark={false} />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <AnimateOnScroll key={stat.label} delay={i * 0.1}>
              <div className="text-center">
                <span className="text-4xl sm:text-5xl lg:text-6xl font-bold gradient-text">
                  {stat.value}
                </span>
                <p className="mt-2 text-sm sm:text-base text-muted-dark font-medium">
                  {stat.label}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </SectionWrapper>

      {/* CTA section — dark */}
      <SectionWrapper dark>
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Partner with Us
          </h2>
          <p className="mt-4 text-lg text-muted max-w-xl mx-auto">
            Ready to upgrade your metal pretreatment process? Let&apos;s discuss
            how InstaPhos can help your business.
          </p>
          <div className="mt-8">
            <Button href="/contact">Get in Touch</Button>
          </div>
        </div>
      </SectionWrapper>
    </main>
  );
}
