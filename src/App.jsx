import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import SpaProject from "./components/SpaProject";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-carbon-950 font-sans text-sand-100 antialiased">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Projects />
        <SpaProject />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
