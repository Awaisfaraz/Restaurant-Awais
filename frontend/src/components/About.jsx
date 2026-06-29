
import React from "react";
import { Link } from "react-router-dom";
import { HiOutlineArrowRight } from "react-icons/hi";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <motion.div 
          className="banner"
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="about-image-wrapper">
            <img src="about.png" alt="about" />
            <div className="experience-badge">
              <span>15+</span>
              <p>Years of Excellence</p>
            </div>
          </div>
        </motion.div>
        <motion.div 
          className="banner"
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="top">
            <span className="section-tag">ABOUT US</span>
            <h1 className="heading">Where <span className="highlight">Flavors</span> Come to Life</h1>
            <p className="subtitle">We're serious about food, and it shows.</p>
          </div>
          <p className="mid">
            Welcome to Awais Kitchen, where passion meets plate. Our journey began 
            with a simple belief: great food brings people together. Today, we're 
            proud to serve dishes that tell stories of tradition, innovation, and 
            love for culinary arts.
          </p>
          <div className="about-features">
            <div className="feature">
              <span>🌿</span>
              <div>
                <h4>Fresh Ingredients</h4>
                <p>Sourced daily from local farms</p>
              </div>
            </div>
            <div className="feature">
              <span>👨‍🍳</span>
              <div>
                <h4>Expert Chefs</h4>
                <p>Michelin-star trained team</p>
              </div>
            </div>
          </div>
          <Link to={"/"}>
            Explore Menu{" "}
            <span>
              <HiOutlineArrowRight />
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default About;