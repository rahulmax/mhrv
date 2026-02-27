"use client";

import { Quote } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  return (
    <SectionWrapper dark={false}>
      <SectionHeading
        label="Testimonials"
        title="What Our Clients Say"
        dark={false}
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        {testimonials.map((t, i) => (
          <AnimateOnScroll key={t.name} delay={i * 0.15}>
            <div className="bg-white shadow-sm border border-gray-100 rounded-2xl p-6 h-full flex flex-col">
              <Quote className="w-8 h-8 text-accent/20" />
              <p className="text-muted-dark mt-4 italic flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3 mt-6">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                  <span className="text-accent font-bold">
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
