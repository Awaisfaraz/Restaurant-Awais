import React from "react";
import { data } from "../restApi.json";
import { motion } from "framer-motion";

const Team = () => {
  return (
    <section className="team" id="team">
      <div className="container">
        <div className="heading_section">
          <span className="section-tag">OUR TEAM</span>
          <h1 className="heading">Meet Our <span className="highlight">Culinary</span> Artists</h1>
          <p>Passionate chefs creating memorable dining experiences</p>
        </div>
        <div className="team_container">
          {data[0].team.map((element, index) => {
            return (
              <motion.div 
                className="card" 
                key={element.id}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ 
                  y: -15,
                  boxShadow: "0 20px 60px rgba(233, 69, 96, 0.3)",
                  transition: { duration: 0.3 }
                }}
              >
                <div className="team-image-wrapper">
                  <img src={element.image} alt={element.name} />
                  <div className="team-social">
                    <a href="#"><i className="fab fa-instagram"></i></a>
                    <a href="#"><i className="fab fa-twitter"></i></a>
                    <a href="#"><i className="fab fa-linkedin"></i></a>
                  </div>
                </div>
                <h3>{element.name}</h3>
                <p>{element.designation}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Team;