import Header from '@/components/portfolio/Header';
import About from '@/components/portfolio/About';
import Experience from '@/components/portfolio/Experience';
import Projects from '@/components/portfolio/Projects';
import Tools from '@/components/portfolio/Tools';
import Contact from '@/components/portfolio/Contact';
import Footer from '@/components/portfolio/Footer';
import Decoration from '@/components/portfolio/Decoration';

export default function Home() {
  return (
    <main className="min-h-screen selection:bg-zinc-900 selection:text-white relative bg-white overflow-x-hidden">
      {/* Visual background enhancements */}
      <Decoration />
      
      <Header />
      
      <div className="relative">
        <About />
        <div className="border-t border-zinc-50/50" />
        <Experience />
        <div className="border-t border-zinc-50/50" />
        <Projects />
        <div className="border-t border-zinc-50/50" />
        <Tools />
        <div className="border-t border-zinc-50/50" />
        <Contact />
      </div>
      
      <Footer />
    </main>
  );
}
