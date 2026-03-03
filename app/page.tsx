import Introduction from "@/app/components/Introduction";
import Skills from "@/app/components/Skills";
import Projects from "@/app/components/Projects";
import Contact from "@/app/components/Contact";

export default function Home() {
  return (
    <main className="flex flex-col items-center px-4 gap-4">
      <Introduction />
      <Skills />
      <Projects />
      <Contact />
    </main>
  );
}
