import Hero from "@/components/sections/Hero";
import ProblemSolution from "@/components/sections/ProblemSolution";
import Products from "@/components/sections/Products";
import HowItWorks from "@/components/sections/HowItWorks";
import Applications from "@/components/sections/Applications";
import Advantages from "@/components/sections/Advantages";
import Certifications from "@/components/sections/Certifications";
import Testimonials from "@/components/sections/Testimonials";
import Clients from "@/components/sections/Clients";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import BlogPreview from "@/components/sections/BlogPreview";

export default function Home() {
  return (
    <main id="main-content">
      <Hero />
      <ProblemSolution />
      <Products />
      <HowItWorks />
      <Applications />
      <Advantages />
      <Certifications />
      <Testimonials />
      <Clients />
      <About />
      <Contact />
      <BlogPreview />
    </main>
  );
}
