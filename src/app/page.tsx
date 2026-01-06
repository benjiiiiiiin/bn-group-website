import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Companies from "./components/Companies";
import Metrics from "./components/Metrics";
import Leadership from "./components/Leadership";
import Innovation from "./components/Innovation";
import News from "./components/News";
import Careers from "./components/Careers";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Header />
      <Hero />
      <About />
      <Companies />
      <Metrics />
      <Leadership />
      <Innovation />
      <News />
      <Careers />
      <Contact />
      <Footer />
      <BackToTop />
    </main>
  );
}
