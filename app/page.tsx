import { Cover } from "@/components/Cover";
import { Index } from "@/components/Index";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Selected } from "@/components/Selected";

export default function Page() {
  return (
    <main className="overflow-hidden pb-[clamp(4rem,10vw,10rem)]">
      <Cover />
      <Index />
      <About />
      <Projects />
      <Selected />
    </main>
  );
}
