import React, { useState } from "react";
import { data } from "../restApi.json";
import { motion } from "framer-motion";
import { Link } from "react-scroll";

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = [
    "All",
    ...new Set(data[0].dishes.map((item) => item.category)),
  ];

  const filteredDishes =
    activeCategory === "All"
      ? data[0].dishes
      : data[0].dishes.filter((item) => item.category === activeCategory);

  return (
    <section className="menu" id="menu">
      <div className="container">
        <div className="heading_section">
          <span className="section-tag">OUR MENU</span>
          <h1 className="heading">
            Discover <span className="highlight">Exquisite</span> Dishes
          </h1>
          <p>Handcrafted with passion, served with perfection</p>
        </div>
        <div className="category-filters">
          {categories.map((category, index) => (
            <button
              key={index}
              className={activeCategory === category ? "active" : ""}
              onClick={() => setActiveCategory(category)}>
              {category}
            </button>
          ))}
        </div>
        <div className="dishes_container">
          {filteredDishes.map((element, index) => (
            <motion.div
              className="card"
              key={element.id}
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.05,
                transition: { duration: 0.3 },
              }}>
              <div className="card-image-wrapper">
                <img src={element.image} alt={element.title} />
                <div className="card-overlay">
                  <Link
                    to="reservation"
                    spy={true}
                    smooth={true}
                    duration={500}
                    className="order-now-btn">
                    Order Now
                  </Link>
                </div>
              </div>
              <h3>{element.title}</h3>
              <span className="category-badge">{element.category}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
