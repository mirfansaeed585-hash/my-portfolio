import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import "./About.css";

const About = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section className="about-section" id="about" ref={ref}>
            <motion.div
                className="about-container"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.8 }}
            >
                <h2>About Me</h2>

                <div className="about-content">
                    <div className="about-text">
                        <p>
                            Hi, I am <strong>Irfan Aly</strong> from Bahawalpur. I am a full-stack web developer skilled in HTML, CSS, JavaScript, React, Node.js, and Express.
                        </p>
                        <p>
                            I am also a content creator, blogger, and CV designer. I love building beautiful, functional websites that provide a great user experience. My journey involves not just coding, but crafting digital experiences that leave a lasting impression.
                        </p>
                        <p>
                            Whether it's a complex web application or a sleek portfolio, I bring dedication and creativity to every project I undertake.
                        </p>
                    </div>

                    <div className="about-image">
                        {/* Placeholder for profile image */}
                        <div className="profile-placeholder">
                            <span>IA</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default About;
