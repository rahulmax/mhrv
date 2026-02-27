import SectionWrapper from "@/components/ui/SectionWrapper";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import { clients } from "@/data/clients";

export default function Clients() {
  return (
    <SectionWrapper className="!py-16">
      <AnimateOnScroll>
        <h2 className="text-2xl lg:text-3xl font-bold text-center text-white">
          Trusted by 500+ Businesses Across India
        </h2>
      </AnimateOnScroll>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 mt-12">
        {clients.map((client, i) => (
          <AnimateOnScroll key={client.name} delay={i * 0.05}>
            <div className="bg-white/5 border border-white/10 rounded-xl h-20 flex flex-col items-center justify-center group hover:bg-white/10 transition">
              <span className="text-3xl font-bold text-white/20 group-hover:text-white/40 transition">
                {client.initial}
              </span>
              <span className="text-xs text-white/30 mt-1">
                {client.name}
              </span>
            </div>
          </AnimateOnScroll>
        ))}
      </div>
    </SectionWrapper>
  );
}
