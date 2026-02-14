import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import "./Portfolio.css";

const projects = [
    {
        title: "E-Commerce Platform",
        description: "A full-stack e-commerce solution with user authentication, product management, and payment gateway integration.",
        image: "https://via.placeholder.com/400x250/1a1a1a/00d4ff?text=E-Commerce",
        tags: ["React", "Node.js", "MongoDB", "Stripe"],
        liveLink: "#",
        repoLink: "#"
    },
    {
        title: "Blog Application",
        description: "A content management system for bloggers with rich text editing, comments, and user profiles.",
        image: "https://via.placeholder.com/400x250/1a1a1a/7000ff?text=Blog+App",
        tags: ["Next.js", "Firebase", "Tailwind CSS"],
        liveLink: "#",
        repoLink: "#"
    },
    {
        title: "CV Builder Tool",
        description: "An interactive tool allowing users to build and download professional CVs in PDF format.",
        image: "https://via.placeholder.com/400x250/1a1a1a/00d4ff?text=CV+Builder",
        tags: ["React", "jsPDF", "Formik"],
        liveLink: "#",
        repoLink: "#"
    },
    {
        title: "Portfolio V1",
        description: "My first personal portfolio website showcasing early web development skills.",
        image: "https://via.placeholder.com/400x250/1a1a1a/7000ff?text=Portfolio+V1",
        tags: ["HTML", "CSS", "JavaScript"],
        liveLink: "#",
        repoLink: "#"
    }
];

const Portfolio = () => {
    return (
        <section className="portfolio-section" id="portfolio">
            <motion.h2
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                Recent Work
            </motion.h2>

            <div className="portfolio-grid">
                {projects.map((project, index) => (
                    <motion.div
                        key={index}
                        className="project-card"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        whileHover={{ y: -10 }}
                    >
                        <div className="project-image">
                            <img src={project.image} alt={project.title} />
                            <div className="project-overlay">
                                <a href={project.liveLink} className="icon-link"><FaExternalLinkAlt /></a>
                                <a href={project.repoLink} className="icon-link"><FaGithub /></a>
                            </div>
                        </div>

                        <div className="project-info">
                            <h3>{project.title}</h3>
                            <p>{project.description}</p>
                            <div className="project-tags">
                                {project.tags.map((tag, i) => (
                                    <span key={i}>{tag}</span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Portfolio;
