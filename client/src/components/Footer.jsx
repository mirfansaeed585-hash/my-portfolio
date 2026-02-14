import React from "react";
import { Link } from "react-scroll";
import { FaArrowUp } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <p>&copy; {new Date().getFullYear()} Irfan Aly. All Rights Reserved.</p>

                <Link to="hero" smooth={true} duration={1000} className="scroll-top">
                    <FaArrowUp />
                </Link>
            </div>
        </footer>
    );
};

export default Footer;
