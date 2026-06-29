import React from "react";
import Navbar from "./Navbar";
import { motion } from "framer-motion";
import { Link } from "react-scroll";

const HeroSection = () => {
  return (
    <section className="heroSection" id="heroSection">
      <Navbar />
      <div className="container">
        <motion.div
          className="banner left-banner"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}>
          <div className="hero-content">
            <span className="subtitle">✦ PREMIUM DINING</span>
            <h1 className="title">
              Taste The <br />
              <span className="highlight">Extraordinary</span>
            </h1>
            <p className="description">
              Experience culinary excellence with our signature dishes crafted
              by world-class chefs using the finest ingredients.
            </p>
            <div className="hero-buttons">
              <Link
                to="menu"
                spy={true}
                smooth={true}
                duration={500}
                className="primary-btn">
                Explore Menu
              </Link>
              <Link
                to="about"
                spy={true}
                smooth={true}
                duration={500}
                className="secondary-btn">
                Watch Story
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <span className="number">15+</span>
                <span className="label">Years Experience</span>
              </div>
              <div className="stat">
                <span className="number">50+</span>
                <span className="label">Expert Chefs</span>
              </div>
              <div className="stat">
                <span className="number">200+</span>
                <span className="label">Premium Dishes</span>
              </div>
            </div>
          </div>
        </motion.div>
        <motion.div
          className="banner right-banner"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}>
          <div className="hero-image-wrapper">
            <div className="floating-card card-1">
              <span>⭐ 4.9</span>
              <p>Excellent Rating</p>
            </div>
            <div className="floating-card card-2">
              <span>👨‍🍳</span>
              <p>Top Chefs</p>
            </div>
            <img src="./hero1.png" alt="hero" className="hero-image" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
