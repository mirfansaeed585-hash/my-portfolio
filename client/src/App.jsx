import React, { useState, useEffect } from "react";
import { Link as ScrollLink, Element } from "react-scroll";
import { motion, AnimatePresence } from "framer-motion";
import Particles from "./components/ParticlesBackground";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import "./App.css";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => setLoading(false), 2000);
  }, []);

  return (
    <div className="App">
      <Particles id="tsparticles" />

      <AnimatePresence>
        {loading ? (
          <motion.div
            key="loader"
            className="loader-container"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="loader-text">Irfan Aly</div>
            <div className="loader-spinner"></div>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Navbar />
            <Element name="hero"><Hero /></Element>
            <Element name="about"><About /></Element>
            <Element name="skills"><Skills /></Element>
            <Element name="portfolio"><Portfolio /></Element>
            <Element name="contact"><Contact /></Element>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
