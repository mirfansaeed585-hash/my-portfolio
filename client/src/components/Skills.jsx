import React from "react";
import { motion } from "framer-motion";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaPenFancy } from "react-icons/fa";
import { SiExpress, SiCanva } from "react-icons/si";
import "./Skills.css";

const skillsData = [
    { name: "HTML", icon: <FaHtml5 />, color: "#e34c26" },
    { name: "CSS", icon: <FaCss3Alt />, color: "#264de4" },
    { name: "JavaScript", icon: <FaJs />, color: "#f0db4f" },
    { name: "React", icon: <FaReact />, color: "#61dbfb" },
    { name: "Node.js", icon: <FaNodeJs />, color: "#68a063" },
    { name: "Express", icon: <SiExpress />, color: "#ffffff" },
    { name: "CV Creation", icon: <FaPenFancy />, color: "#ff0080" },
    { name: "Blogging", icon: <SiCanva />, color: "#00c4cc" }, // Using Canva as a placeholder for graphic/blogging
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
    },
};

const Skills = () => {
    return (
        <section className="skills-section" id="skills">
            <h2>My Skills</h2>

            <motion.div
                className="skills-grid"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
            >
                {skillsData.map((skill, index) => (
                    <motion.div key={index} className="skill-card" variants={itemVariants}>
                        <div className="icon-wrapper" style={{ color: skill.color }}>
                            {skill.icon}
                        </div>
                        <h3>{skill.name}</h3>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};

export default Skills;
