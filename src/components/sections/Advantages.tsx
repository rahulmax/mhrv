import {
  Leaf,
  Thermometer,
  PackageX,
  Maximize2,
  BadgeCheck,
  Infinity,
  Ban,
  Layers,
} from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

const advantages = [
  {
    title: "Zero Effluents",
    icon: Leaf,
    description: "No hazardous waste. Environmentally safe. No disposal needed.",
  },
  {
    title: "Cold Process",
    icon: Thermometer,
    description:
      "Works at room temperature. No heating infrastructure required.",
  },
  {
    title: "No Tanks Required",
    icon: PackageX,
    description: "Simply brush it on. No multi-tank pretreatment line.",
  },
  {
    title: "High Coverage",
    icon: Maximize2,
    description: "200\u2013250 sq.ft per kg. Highly cost-effective.",
  },
  {
    title: "IS 101 Compliant",
    icon: BadgeCheck,
    description:
      "Passes flexibility, adhesion, and scratch hardness tests.",
  },
  {
    title: "Perpetual Solution",
    icon: Infinity,
    description: "Solution reusable continuously. Just top up 10%.",
  },
  {
    title: "Replaces Sandblasting",
    icon: Ban,
    description: "Ideal substitute for sandblasting and acid pickling.",
  },
  {
    title: "Uniform Coating",
    icon: Layers,
    description: "Consistent 3\u20135 micron phosphate film without pores.",
  },
];

export default function Advantages() {
  return (
    <SectionWrapper dark={false} id="advantages">
      <SectionHeading
        label="Why Choose Us"
        title="The InstaPhos Advantage"
        dark={false}
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
        {advantages.map((adv, i) => (
          <AnimateOnScroll key={adv.title} delay={i * 0.1}>
            <div className="bg-white shadow-sm border border-gray-100 rounded-2xl p-6">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <adv.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-semibold text-dark mt-4">{adv.title}</h3>
              <p className="text-sm text-muted-dark mt-2">{adv.description}</p>
            </div>
          </AnimateOnScroll>
        ))}
      </div>
    </SectionWrapper>
  );
}
