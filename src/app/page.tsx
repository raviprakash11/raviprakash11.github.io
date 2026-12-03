import BackToTop from '@/components/layout/BackToTop';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import About from '@/components/sections/About';
import Banner from '@/components/sections/Banner';
import Clients from '@/components/sections/Clients';
import Contact from '@/components/sections/Contact';
import Experience from '@/components/sections/Experience';
import Hero from '@/components/sections/Hero';
import Work from '@/components/sections/Work';

export default function HomePage() {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Experience />
      <Work />
      <Clients />
      <Banner />
      <Contact />
      <Footer />
      <BackToTop />
    </>
  );
}
