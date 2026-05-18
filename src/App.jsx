import { useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Problem from "./components/Problem.jsx";
import Solutions from "./components/Solutions.jsx";
import Stats from "./components/Stats.jsx";
import Platform from "./components/Platform.jsx";
import Journey from "./components/Journey.jsx";
import BusinessTypes from "./components/BusinessTypes.jsx";
import Channels from "./components/Channels.jsx";
import Faq from "./components/Faq.jsx";
import Cta from "./components/Cta.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <div className="page-bg" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solutions />
        <Stats />
        <Platform />
        <Journey />
        <BusinessTypes />
        <Channels />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
