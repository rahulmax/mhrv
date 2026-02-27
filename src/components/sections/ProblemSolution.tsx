import { XCircle, CheckCircle } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

const oldWay = [
  "7+ separate chemical tanks required",
  "Heating to 60-90\u00B0C needed",
  "Complex chemistry management",
  "Hazardous effluent disposal",
  "Massive floor space required",
  "High capital investment",
];

const newWay = [
  "Single product, single step",
  "Works at room temperature",
  "No tanks or spray lines needed",
  "Zero effluents \u2014 reusable solution",
  "Apply by brush, dip, or wipe",
  "Ready to coat in minutes",
];

export default function ProblemSolution() {
  return (
    <SectionWrapper dark={false}>
      <SectionHeading
        label="The Challenge"
        title="Traditional Phosphating is Broken"
        dark={false}
      />
      <div className="grid lg:grid-cols-2 gap-8 mt-12">
        <AnimateOnScroll>
          <div className="bg-red-50 border-l-4 border-l-red-500 border border-red-200 rounded-lg p-8">
            <div className="flex items-center gap-2 mb-6">
              <XCircle className="w-6 h-6 text-red-500" />
              <h3 className="text-xl font-semibold text-[#111111]">The Old Way</h3>
            </div>
            <ul className="space-y-4">
              {oldWay.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-red-500 mt-0.5 shrink-0" />
                  <span className="text-muted-dark">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll delay={0.2}>
          <div className="bg-amber-50 border-l-4 border-l-accent border border-amber-200 rounded-lg p-8">
            <div className="flex items-center gap-2 mb-6">
              <CheckCircle className="w-6 h-6 text-accent" />
              <h3 className="text-xl font-semibold text-[#111111]">
                The InstaPhos Way
              </h3>
            </div>
            <ul className="space-y-4">
              {newWay.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                  <span className="text-muted-dark">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </AnimateOnScroll>
      </div>
    </SectionWrapper>
  );
}
