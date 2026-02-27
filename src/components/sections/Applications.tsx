import {
  Factory,
  Hammer,
  Car,
  Armchair,
  Building2,
  Container,
  Ship,
  Zap,
} from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import Card from "@/components/ui/Card";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import { applicationImages } from "@/data/images";

const applications = [
  {
    title: "Powder Coating Shops",
    icon: Factory,
    description: "Pre-treatment for job shop powder coaters",
  },
  {
    title: "Metal Fabricators",
    icon: Hammer,
    description: "Surface prep for gates, grills, and structural steel",
  },
  {
    title: "Automotive Components",
    icon: Car,
    description: "Chassis, frames, and under-body parts",
  },
  {
    title: "Furniture Manufacturing",
    icon: Armchair,
    description: "Office furniture, racking, and retail fixtures",
  },
  {
    title: "Infrastructure",
    icon: Building2,
    description: "TMT bars, bridges, dams, and concrete reinforcement",
  },
  {
    title: "Storage Tanks",
    icon: Container,
    description: "Chemical tanks, process vessels, and pipelines",
  },
  {
    title: "Marine",
    icon: Ship,
    description: "Ship hulls and marine equipment",
  },
  {
    title: "Electrical Panels",
    icon: Zap,
    description: "Control panels, enclosures, and switchgear",
  },
];

export default function Applications() {
  return (
    <SectionWrapper id="applications">
      <SectionHeading
        label="Industries"
        title="Built for Real-World Applications"
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
        {applications.map((app, i) => (
          <AnimateOnScroll key={app.title} delay={i * 0.1} className="h-full">
            <Card hover withMarkers className="relative overflow-hidden h-full flex flex-col">
              <PlaceholderImage
                aspectRatio="16/9"
                label={app.title}
                src={applicationImages[app.title]}
              />
              <div className="absolute top-3 right-3 w-10 h-10 bg-green-dark rounded-lg flex items-center justify-center">
                <app.icon className="w-5 h-5 text-light" />
              </div>
              <h3 className="font-semibold text-dark mt-4">{app.title}</h3>
              <p className="text-sm text-muted-dark mt-1">{app.description}</p>
            </Card>
          </AnimateOnScroll>
        ))}
      </div>
    </SectionWrapper>
  );
}
