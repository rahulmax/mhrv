"use client";

import { Quote } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  return (
    <SectionWrapper alt>
      <SectionHeading
        label="Testimonials"
        title="What Our Clients Say"
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        {testimonials.map((t, i) => (
          <AnimateOnScroll key={t.name} delay={i * 0.15}>
            <div className="bg-white border border-dark/10 rounded-lg p-6 h-full flex flex-col">
              <Quote className="w-8 h-8 text-green/30" />
              <p className="text-muted-dark mt-4 italic flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3 mt-6">
                <div className="w-10 h-10 rounded-lg bg-green/20 flex items-center justify-center">
                  <span className="text-green-dark font-bold">
                    {t.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-dark text-sm">
                    {t.name}
                  </div>
                  <div className="text-xs text-muted-dark">
                    {t.company}, {t.location}
                  </div>
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        ))}
      </div>
    </SectionWrapper>
  );
}
