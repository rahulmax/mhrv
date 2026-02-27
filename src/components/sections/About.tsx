import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import Button from "@/components/ui/Button";
import { aboutImages } from "@/data/images";

export default function About() {
  return (
    <SectionWrapper id="about">
      <SectionHeading
        label="About Us"
        title="Pioneering Metal Pretreatment from Kerala"
      />
      <div className="grid lg:grid-cols-2 gap-12 items-center mt-12">
        <AnimateOnScroll>
          <PlaceholderImage
            aspectRatio="4/3"
            label="MHRV Enterprises Manufacturing Facility"
            src={aboutImages.facility}
          />
        </AnimateOnScroll>
        <AnimateOnScroll delay={0.2}>
          <div>
            <p className="text-muted-dark leading-relaxed">
              Founded in Kannur, Kerala, MHRV Enterprises has been at the
              forefront of innovation in metal surface treatment for over 15
              years. Our flagship product line, InstaPhos, was born from a
              simple idea: phosphating should be accessible to every powder
              coater, not just large factories with multi-tank lines.
            </p>
            <p className="text-muted-dark leading-relaxed mt-4">
              Our proprietary formulations combine degreasing, derusting, and
              phosphating into a single step &mdash; eliminating the need for
              expensive infrastructure, heating systems, and complex chemical
              management. The result is a zinc phosphate coating that meets IS
              101 standards, applied with nothing more than a brush and a
              bucket.
            </p>
            <p className="text-muted-dark leading-relaxed mt-4">
              Today, InstaPhos serves 500+ businesses across 20+ states in
              India, from small powder coating shops to large-scale fabricators.
              Our zero-effluent, cold-process approach isn&apos;t just good
              chemistry &mdash; it&apos;s good for the environment.
            </p>
            <div className="mt-6">
              <Button variant="ghost" href="/about">
                Learn More About Us
              </Button>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </SectionWrapper>
  );
}
