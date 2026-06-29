import React from "react";
import { data } from "../restApi.json";
import { motion } from "framer-motion";
import { FaUtensils, FaUserTie, FaAward, FaHamburger } from "react-icons/fa";

const WhoAreWe = () => {
  const icons = [FaUtensils, FaUserTie, FaAward, FaHamburger];

  return (
    <section className="who_are_we" id="who_are_we">
      <div className="container">
        <div className="text_banner left-text">
          {data[0].who_we_are.slice(0, 2).map((element, index) => {
            const Icon = icons[index];
            return (
              <motion.div
                className="card"
                key={element.id}
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}>
                <Icon className="stat-icon" />
                <h1>{element.number}</h1>
                <p>{element.title}</p>
              </motion.div>
            );
          })}
        </div>
        <motion.div
          className="image_banner"
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}>
          <img className="gradient_bg" src="center.svg" alt="gradientBg" />
          <img src="whoweare.png" alt="food" />
        </motion.div>
        <div className="text_banner right-text">
          {data[0].who_we_are.slice(2).map((element, index) => {
            const Icon = icons[index + 2];
            return (
              <motion.div
                className="card"
                key={element.id}
                initial={{ x: 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}>
                <Icon className="stat-icon" />
                <h1>{element.number}</h1>
                <p>{element.title}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhoAreWe;
