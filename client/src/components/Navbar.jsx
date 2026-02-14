import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { motion } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {
    const [nav, setNav] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const links = [
        { id: 1, link: "hero", text: "Home" },
        { id: 2, link: "about", text: "About" },
        { id: 3, link: "skills", text: "Skills" },
        { id: 4, link: "portfolio", text: "Portfolio" },
        { id: 5, link: "contact", text: "Contact" },
    ];

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={`navbar ${scrolled ? "scrolled" : ""}`}
        >
            <div className="navbar-container">
                <h1 className="logo">Irfan Aly</h1>

                <ul className="nav-links">
                    {links.map(({ id, link, text }) => (
                        <li key={id}>
                            <Link
                                to={link}
                                smooth={true}
                                duration={500}
                                className="nav-link"
                            >
                                {text}
                            </Link>
                        </li>
                    ))}
                </ul>

                <div onClick={() => setNav(!nav)} className="mobile-menu-icon">
                    {nav ? <FaTimes size={30} /> : <FaBars size={30} />}
                </div>

                {nav && (
                    <ul className="mobile-nav-links">
                        {links.map(({ id, link, text }) => (
                            <li key={id}>
                                <Link
                                    onClick={() => setNav(false)}
                                    to={link}
                                    smooth={true}
                                    duration={500}
                                >
                                    {text}
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </motion.nav>
    );
};

export default Navbar;
