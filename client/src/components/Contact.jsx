import React, { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { FaPhoneAlt, FaEnvelope, FaInstagram, FaFacebookF, FaMapMarkerAlt } from "react-icons/fa";
import "./Contact.css";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });
    const [status, setStatus] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("sending");

        try {
            // Assumes backend is running on port 5000
            const response = await axios.post("http://localhost:5000/api/contact", formData);
            if (response.data.success) {
                setStatus("success");
                setFormData({ name: "", email: "", message: "" });
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            setStatus("error");
        }
    };

    return (
        <section className="contact-section" id="contact">
            <motion.h2
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                Get In Touch
            </motion.h2>

            <div className="contact-container">
                <motion.div
                    className="contact-info"
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h3>Let's Talk</h3>
                    <p>I'm open to freelance opportunities, collaborations, or just a friendly chat about web development.</p>

                    <div className="info-item">
                        <div className="icon"><FaPhoneAlt /></div>
                        <div>
                            <h4>Phone</h4>
                            <p>03257180991</p>
                        </div>
                    </div>

                    <div className="info-item">
                        <div className="icon"><FaEnvelope /></div>
                        <div>
                            <h4>Email</h4>
                            <p>irfanaly5111@gmail.com</p>
                        </div>
                    </div>

                    <div className="info-item">
                        <div className="icon"><FaMapMarkerAlt /></div>
                        <div>
                            <h4>Location</h4>
                            <p>Bahawalpur, Pakistan</p>
                        </div>
                    </div>

                    <div className="social-links">
                        <a href="https://www.instagram.com/irfanaly305" target="_blank" rel="noopener noreferrer" className="social-icon">
                            <FaInstagram />
                        </a>
                        <a href="https://www.facebook.com/profile.php?id=61584738761167&mibextid=rS40aB7S9Ucbx6" target="_blank" rel="noopener noreferrer" className="social-icon">
                            <FaFacebookF />
                        </a>
                    </div>
                </motion.div>

                <motion.form
                    className="contact-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="form-group">
                        <input
                            type="text"
                            name="name"
                            placeholder="Your Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <input
                            type="email"
                            name="email"
                            placeholder="Your Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <textarea
                            name="message"
                            placeholder="Your Message"
                            rows="6"
                            value={formData.message}
                            onChange={handleChange}
                            required
                        ></textarea>
                    </div>

                    <button type="submit" className="submit-btn" disabled={status === "sending"}>
                        {status === "sending" ? "Sending..." : "Send Message"}
                    </button>

                    {status === "success" && <p className="success-msg">Message sent successfully!</p>}
                    {status === "error" && <p className="error-msg">Failed to send message. Please try again.</p>}
                </motion.form>
            </div>
        </section>
    );
};

export default Contact;
