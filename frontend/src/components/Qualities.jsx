import React from "react";
import { data } from "../restApi.json";
import { motion } from "framer-motion";

const Qualities = () => {
  const icons = ["🌟", "👨‍🍳", "🚀"];

  return (
    <section className="qualities" id="qualities">
      <div className="container">
        {data[0].ourQualities.map((element, index) => (
          <motion.div
            className="card"
            key={element.id}
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
            whileHover={{ y: -10, transition: { duration: 0.3 } }}>
            <div className="icon-wrapper">{icons[index]}</div>
            <h3 className="title">{element.title}</h3>
            <p className="description">{element.description}</p>
            <div className="card-glow"></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Qualities;
