import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Hero, Facts, About, Services, Projects, Values, Contact } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Facts />
        <About />
        <Services />
        <Projects />
        <Values />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
