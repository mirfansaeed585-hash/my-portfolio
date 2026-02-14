import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-scroll";
import "./Hero.css";

const Hero = () => {
    return (
        <section className="hero-section">
            <div className="hero-content">
                <motion.h3
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="greeting"
                >
                    Hello, I'm
                </motion.h3>

                <motion.h1
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="name"
                >
                    Irfan Aly
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="tagline-container"
                >
                    <span className="tagline">Full-Stack Web Developer | CV Creator | Blogger</span>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="description"
                >
                    I am a passionate web developer with expertise in creating modern, responsive websites, blogs, and CVs. I combine creativity with technical skills to deliver top-quality solutions.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1 }}
                    className="cta-buttons"
                >
                    <Link to="portfolio" smooth={true} duration={500} className="btn primary-btn">
                        View Work
                    </Link>
                    <Link to="contact" smooth={true} duration={500} className="btn secondary-btn">
                        Contact Me
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
