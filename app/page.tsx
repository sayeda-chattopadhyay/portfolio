import Introduction from "@/app/components/Introduction";
import Skills from "@/app/components/Skills";
import NormiSection from "@/app/components/NormiSection";
import Contact from "@/app/components/Contact";
import ViewMore from "@/app/components/ViewMore";

export default function Home() {
  return (
    <main className="flex flex-col items-center px-4 gap-16">
      <Introduction />
      <Skills />
      <NormiSection />
      <ViewMore />
      <Contact />
    </main>
  );
}
