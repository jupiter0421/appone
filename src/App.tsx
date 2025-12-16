import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Timeline from "./components/Timeline";
import AIDemo from "./components/AIDemo";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
// import { Helmet } from 'react-helmet'

function App() {
  return (
    <>
      {/* <Helmet>
        <title>Johan Eriksson | Front-End Developer</title>
        <meta name="description" content="Portfolio of Johan Eriksson, Front-End and Mobile Developer specializing in React, TypeScript, and AI-powered UI." />
        <meta name="keywords" content="React, TypeScript, Next.js, Tailwind, Frontend Developer, Malmo Sweden" />
      </Helmet> */}
      <Navbar />
      <HeroSection />
      <About />
      <Skills />
      <Projects />
      <Timeline />
      <AIDemo />
      <ContactForm />
      <Footer />
    </>
  );
}

export default App;
