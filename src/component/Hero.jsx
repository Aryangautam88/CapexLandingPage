import React, { useState } from "react";
import ContactPopup from "./ContactPopup";
import "./Hero.css";
import {
    AiOutlineStock,
    AiOutlineFund,
} from "react-icons/ai";
import { FaMoneyBillWave } from "react-icons/fa";
import { MdShowChart } from "react-icons/md";
import { BsGraphUpArrow } from "react-icons/bs";
import { PiCoinsBold } from "react-icons/pi";
import { FaChartLine, FaChair, FaGraduationCap } from "react-icons/fa";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Hero = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeLink, setActiveLink] = useState("#home");

    const [openFAQ, setOpenFAQ] = useState(null);

    const services = [
        {
            title: "Algo Trading Solutions",
            img: "algo.jpg",
            desc: "Build powerful, automated trading algorithms designed to execute high-speed trades, minimize risks, and maximize profitability using advanced market analytics."
        },
        {
            title: "Market Research & Analysis",
            img: "mark.avif",
            desc: "Get in-depth market insights, technical analysis, and data-driven trading strategies to help you make informed decisions in fast-moving financial markets."
        },
        {
            title: "Trading Dashboard UI/UX",
            img: "tra.avif",
            desc: "We design sleek, intuitive, and real-time trading dashboards with advanced charting, indicators, portfolio tracking, and seamless user experience."
        },
        {
            title: "Digital Portfolio Management",
            img: "dig.webp",
            desc: "Optimize and manage your trading portfolio with smart automation, real-time risk assessment, and advanced performance tracking tools."
        }
    ];

    // -------------------------- WORK PROCESS STEPS --------------------------
    const steps = [
        { id: "01", title: "Consultation", icon: "💼", desc: "We study market trends and news to spot the best trading opportunities." },
        { id: "02", title: "Strategy", icon: "💡", desc: "We build a clear trading plan with defined entry, exit, and risk rules." },
        { id: "03", title: "Implementation", icon: "📚", desc: "We execute trades in real time with accuracy and speed." },
        { id: "04", title: "Final Result", icon: "😊", desc: "We track performance and share transparent reports for improvement." }
    ];

    const faqData = [
        {
            question: "What services does your platform do?",
            answer:
                "We offer equity trading, commodities, derivatives, automated trading tools, real-time market data, portfolio tracking, and investment advisory support.",
        },
        {
            question: "Is my investment safe with your company?",
            answer:
                "Yes, all client funds are securely stored with regulated financial institutions. We use AES-256 encryption, 2FA authentication, and comply with global KYC/AML policies.",
        },
        {
            question: "How do I start trading on your platform?",
            answer:
                "Simply create an account, complete the KYC verification, add funds using your preferred method, and start trading using our intuitive dashboard.",
        },
        {
            question: "What should I do if I face a transaction issue?",
            answer:
                "You can raise a support ticket or contact our 24/7 support team. Most issues are resolved within a few hours depending on the verification stage.",
        },
    ];

    const toggleFAQ = (index) => {
        setOpenFAQ(openFAQ === index ? null : index);
    };

    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* NAVBAR */}
            <nav className="navbar" id="home">
                <div className="nav-container">

                    {/* LOGO */}
                    <div className="logo">
                        <img src="CAPL.webp" alt="CAPEX Logo" />
                    </div>

                    {/* HAMBURGER BUTTON */}
                    <div
                        className={menuOpen ? "hamburger active" : "hamburger"}
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>

                    {/* MENU */}
                    <ul className={menuOpen ? "nav-links active" : "nav-links"}>
                        <li><a href="#home" className={activeLink === "#home" ? "active-nav" : ""} onClick={() => setActiveLink("#home")}>Home</a></li>
                        <li><a href="#about" className={activeLink === "#about" ? "active-nav" : ""} onClick={() => setActiveLink("#about")}>About</a></li>
                        <li><a href="#service" className={activeLink === "#service" ? "active-nav" : ""} onClick={() => setActiveLink("#service")}>Service</a></li>
                        {/* <li><a href="#blog" className={activeLink === "#blog" ? "active-nav" : ""} onClick={() => setActiveLink("#blog")}>Blog</a></li> */}

                        {/* MOBILE BUTTON */}
                        <li className="mobile-btn"  >
                            <a href="#contact"
                                className={activeLink === "#contact" ? "active-nav" : ""}
                                onClick={() => setActiveLink("#contact")}
                            >
                                Contact
                            </a>
                        </li>
                    </ul>

                    {/* GREEN BUTTON - DESKTOP */}
                    <a onClick={() => setIsOpen(true)} className="nav-btn desktop-btn">
                        Contact Us
                    </a>
                </div>
            </nav>

            {/* HERO SECTION */}
            <section className="hero">
                <div className="hero-container">

                    {/* LEFT */}
                    <div className="hero-left">
                        <span className="tag">FINANCIAL CONSULTING</span>

                        <h1 className="hero-title">
                            Financial Consulting <br />
                            Solution for your <br />
                            Business.
                        </h1>

                        <p className="hero-text">
                            Financial planning is the process of identifying the goals you want
                            to achieve in life and devising a plan for your finances.
                        </p>

                        <a onClick={() => setIsOpen(true)} className="btn-primary">
                            Get Free Trial
                        </a>
                    </div>

                    {/* RIGHT */}
                    <div className="hero-right">
                        <img src="bgm9.avif" alt="Consultant" className="hero-img" />
                    </div>
                </div>
            </section>

            {/* SCROLLING BANNER */}
            <div className="scrolling-banner " id="about">
                <div className="scrolling-content">
                    <span>Forex Trading</span>
                    <span>C Trader</span>
                    <span>MT4 Trading</span>
                    <span>MT5 Trading</span>
                    <span>Crypto Trading</span>

                    <span>Forex Trading</span>
                    <span>C Trader</span>
                    <span>MT4 Trading</span>
                    <span>MT5 Trading</span>
                    <span>Crypto Trading</span>
                </div>
            </div>

            {/* ABOUT SECTION */}
            <section className="about-section1">
                <div className="about-container">

                    {/* LEFT IMAGES */}
                    <div className="about-left">
                        <div className="img-box box1"><img src="meet.jpg" alt="team" /></div>
                        <div className="img-box box2"><img src="https://images.unsplash.com/photo-1521791136064-7986c2920216" alt="team" /></div>
                        <div className="img-box box3"><img src="https://images.unsplash.com/photo-1557426272-fc759fdf7a8d" alt="meeting" /></div>
                        <div className="img-box box4"><img src="left.jpg" alt="office" /></div>
                    </div>

                    {/* RIGHT CONTENT */}
                    <div className="about-right">
                        <p className="heading"> About Us</p>

                        <h2 className="about-title">
                            Transforming <span>Trading Ideas</span><br />
                            Into Real Profits
                        </h2>

                        <p className="about-text">
                            We help investors and businesses grow through modern trading strategies,
                            data-driven market analysis, and risk-free automated trading solutions.
                        </p>

                        {/* Points with checkmarks */}
                        <ul className="about-points">
                            <li> Expert Market Analysis</li>
                            <li> Reliable Trading Strategies</li>
                            <li> Data-Driven Decision Making</li>
                            <li> Automated Risk-Free Trading</li>
                        </ul>

                        {/* Stats section */}
                        <div className="stats">
                            <div className="stat-box"><h3>1500+</h3><p>Global Clients</p></div>
                            <div className="stat-box"><h3>98%</h3><p>Success Ratio</p></div>
                            <div className="stat-box"><h3>12+ months</h3><p>Industry Experience</p></div>
                        </div>
                    </div>
                </div>
            </section>


            {/* SERVICES SECTION */}

            <section className="services-section" id="service">

                {/* RIGHT SIDE MORE SERVICES BUBBLE */}
                <div className="more-services-bubble">


                </div>

                <div className="services-content">
                    <h4 className="small-title">Our Services</h4>

                    <h2 className="main-title">
                        Always we offer the best <br /> services for success!
                    </h2>

                    <p className="description">
                        New analytic tools can help manufacturers in labor-intensive sectors
                        boost productivity and earnings by double-digit on It is a secure and
                        simple on-demand tool.
                    </p>

                    {/* Arc Icons */}
                    <div className="arc-wrapper">

                        <div className="arc"></div>

                        <div className="service-icon icon1">
                            <AiOutlineStock color="#007bff" size={32} />
                        </div>

                        <div className="service-icon icon2">
                            <FaChartLine color="#007bff" size={32} />
                        </div>

                        <div className="service-icon icon3">
                            <FaMoneyBillWave color="#007bff" size={32} />
                        </div>

                        <div className="service-icon icon4">
                            <MdShowChart color="#007bff" size={32} />
                        </div>

                        <div className="service-icon icon5">
                            <BsGraphUpArrow color="#007bff" size={32} />
                        </div>

                        <div className="service-icon icon6">
                            <PiCoinsBold color="#007bff" size={32} />
                        </div>

                        <div className="service-icon icon7">
                            <AiOutlineFund color="#007bff" size={32} />
                        </div>

                    </div>

                    {/* Middle Card */}
                    <div className="center-box">
                        <img src="/icons/center.png" className="center-img" alt="" />

                        <h3 className="center-title">Business Planning</h3>

                        <p className="center-desc">
                            Our flagship business , <b>Prysm Quarterly</b>, has been
                            defining and  1984.
                        </p>

                        <button className="read-btn" onClick={() => setIsOpen(true)}>
                            Start Today
                        </button>
                    </div>
                </div>
            </section>


            {/* <section className="services-wrapper" id="service">
                <button className="service-btn">Our Services</button>
                <h1 className="service-title">Complete IT solutions to grow your business.</h1>

                <div className="services-grid">
                    {services.map((s, index) => (
                        <div key={index} className="service-card">
                            <img src={s.img} alt={s.title} className="service-img" />
                            <h3 className="service-heading">{s.title}</h3>
                            <p className="service-desc">{s.desc}</p>
                        </div>
                    ))}
                </div>
            </section> */}


            {/* ---------------------- WORK PROCESS SECTION ---------------------- */}
            <section className="work-process-section">
                <h2 className="main-heading">
                    Our Proven <span>Work Process</span>
                </h2>

                <div className="process-container">
                    {steps.map((step, index) => (
                        <div className="process-box" key={index}>
                            {/* ICON */}
                            <div className="icon-wrapper">
                                <div className="icon-circle">{step.icon}</div>
                                <span className="step-badge">{step.id}</span>
                            </div>

                            {/* DIVIDER LINE */}
                            {index < steps.length - 1 && <div className="divider"></div>}

                            <h3>{step.title}</h3>
                            <p>{step.desc}</p>
                        </div>
                    ))}
                </div>
            </section>



            <section
                className="faq-section"
                id="faq"

            >
                <h2 className="faq-heading">Have Questions?</h2>

                <div className="faq-container">
                    {faqData.map((item, index) => (
                        <div
                            key={index}
                            className={`faq-item ${openFAQ === index ? "active" : ""}`}
                            onClick={() => toggleFAQ(index)}
                        >
                            <div className="faq-left-line"></div>

                            <div className="faq-question">
                                <p>{item.question}</p>
                                <span className="faq-icon">{openFAQ === index ? "−" : "?"}</span>
                            </div>

                            {openFAQ === index && (
                                <div className="faq-answer">
                                    <p>{item.answer}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </section>



            <footer className="footer-section" id="contact">
                <div className="footer-top">
                    <h1 className="footer-heading">
                        Let’s <span>Connect</span> there
                    </h1>
                    <button onClick={() => setIsOpen(true)} className="footer-contact-btn">Contact Us</button>
                </div>

                <div className="footer-divider"></div>

                <div className="footer-content">

                    <div className="footer-col">
                        <div className="footer-logo">
                            <img src="CAPL.webp" alt="Company Logo" />
                        </div>

                        <p className="footer-desc">
                            Empowering traders with insights, tools, and global financial expertise to grow consistently.
                        </p>

                        <div className="footer-social">
                            <a href="https://facebook.com" target="_blank" rel="noreferrer">
                                <FaFacebookF className="social-icon" />
                            </a>
                            <a href="https://instagram.com" target="_blank" rel="noreferrer">
                                <FaInstagram className="social-icon" />
                            </a>
                            <a href="https://twitter.com" target="_blank" rel="noreferrer">
                                <FaXTwitter className="social-icon" />
                            </a>
                            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                                <FaLinkedinIn className="social-icon" />
                            </a>
                            <a href="https://youtube.com" target="_blank" rel="noreferrer">
                                <FaYoutube className="social-icon" />
                            </a>
                        </div>
                    </div>

                    {/* NAVIGATION */}
                    <div className="footer-col">
                        <h3 className="footer-title">Navigation</h3>
                        <ul>
                            <li><a href="#home">Home</a></li>
                            <li><a href="#about">About Us</a></li>
                            <li><a href="#services">Services</a></li>
                            <li><a href="#faqs">FAQs</a></li>
                            <li><a href="#contact">Contact Us</a></li>
                        </ul>

                    </div>

                    {/* CONTACT INFO */}
                    <div className="footer-col">
                        <h3 className="footer-title">Contact</h3>
                        <p>(+91) 98765-43210</p>
                        <p>support@tradepro.com</p>
                        <p>www.capexglobalsolution.com</p>
                    </div>


                </div>

                <div className="footer-bottom">
                    <p>Copyright © 2025 Currencyopt. All Rights Reserved.</p>

                    <div className="footer-links">
                        <a href="#">User Terms & Conditions</a>
                        <span>|</span>
                        <a href="#">Privacy Policy</a>
                    </div>
                </div>
            </footer>




            <ContactPopup isOpen={isOpen} onClose={() => setIsOpen(false)} />
        </>
    );
};

export default Hero;
