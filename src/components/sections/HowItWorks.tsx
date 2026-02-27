import { Droplets, Paintbrush, ShieldCheck } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

const steps = [
  {
    number: "01",
    icon: Droplets,
    title: "Clean the Surface",
    description:
      "Wash the metal free of dirt, oil, and loose rust with water and a wire brush.",
  },
  {
    number: "02",
    icon: Paintbrush,
    title: "Apply InstaPhos",
    description:
      "Brush, dip, or wipe the solution onto the metal. Wait 3\u20135 minutes for the phosphate layer to form.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Dry & Powder Coat",
    description:
      "Allow the phosphated surface to dry completely in shade. Apply powder coating for a lasting finish.",
  },
];

export default function HowItWorks() {
  return (
    <SectionWrapper dark={false} id="how-it-works">
      <SectionHeading
        label="Simple Process"
        title="Three Steps to Perfect Adhesion"
        dark={false}
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        {steps.map((step, i) => (
          <AnimateOnScroll key={step.number} delay={i * 0.15}>
            <div className="bg-white shadow-sm border border-gray-100 rounded-2xl p-8 text-center">
              <div className="text-5xl font-extrabold bg-gradient-to-r from-accent to-accent-green bg-clip-text text-transparent">
                {step.number}
              </div>
              <div className="w-16 h-16 rounded-full bg-accent/10 mx-auto mt-6 flex items-center justify-center">
                <step.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="font-semibold text-lg text-dark mt-4">
                {step.title}
              </h3>
              <p className="text-sm text-muted-dark mt-2">
                {step.description}
              </p>
            </div>
          </AnimateOnScroll>
        ))}
      </div>
    </SectionWrapper>
  );
}
