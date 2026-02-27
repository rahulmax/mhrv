import SectionWrapper from "@/components/ui/SectionWrapper";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import { clients } from "@/data/clients";

export default function Clients() {
  return (
    <SectionWrapper dark className="!py-16">
      <AnimateOnScroll>
        <h2 className="text-2xl lg:text-3xl font-bold text-center text-light">
          Trusted by 500+ Businesses Across India
        </h2>
      </AnimateOnScroll>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 mt-12">
        {clients.map((client, i) => (
          <AnimateOnScroll key={client.name} delay={i * 0.05}>
            <div className="bg-dark-card border border-dark-border rounded-lg h-20 flex flex-col items-center justify-center group hover:border-green/30 transition">
              <span className="text-3xl font-bold text-light/20 group-hover:text-green/40 transition">
                {client.initial}
              </span>
              <span className="text-xs text-light/30 mt-1">
                {client.name}
              </span>
            </div>
          </AnimateOnScroll>
        ))}
      </div>
    </SectionWrapper>
  );
}
