import { Cover } from "@/components/Cover";
import { IndexSection } from "@/components/IndexSection";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { TeamProjects } from "@/components/TeamProjects";
import { Extras } from "@/components/Extras";
import { Footer } from "@/components/Footer";

export default function Page() {
  return (
    <main>
      <Cover />
      <IndexSection />
      <About />
      <Projects />
      <TeamProjects />
      <Extras />
      <Footer />
    </main>
  );
}
