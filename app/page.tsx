import Me from "@/components/Me";
import Meet from "@/components/Meet";
import Work from "@/components/Work";
import Capabilities from "@/components/Capabilities";
import ProjectIndex from "@/components/ProjectIndex";
import Compare from "@/components/Compare";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Me />
      <Meet />
      <Work />
      <Capabilities />
      <ProjectIndex />
      <Compare />
      <Contact />
    </main>
  );
}
