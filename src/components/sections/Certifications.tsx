import { Shield, ScrollText, Award, Building } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import Card from "@/components/ui/Card";
import { company } from "@/data/company";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Shield,
  ScrollText,
  Award,
  Building,
};

export default function Certifications() {
  return (
    <SectionWrapper>
      <SectionHeading label="Quality" title="Certified & Trusted" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
        {company.certifications.map((cert, i) => {
          const Icon = iconMap[cert.icon];
          return (
            <AnimateOnScroll key={cert.name} delay={i * 0.15}>
              <Card hover className="text-center">
                {Icon && <Icon className="w-12 h-12 text-accent mx-auto" />}
                <h3 className="font-semibold text-white mt-4">{cert.name}</h3>
                <p className="text-sm text-muted mt-2">{cert.description}</p>
              </Card>
            </AnimateOnScroll>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
