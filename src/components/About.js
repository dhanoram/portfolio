import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section id="about" className="about section">
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h2 variants={itemVariants} className="section-title">
            About Me
          </motion.h2>
          
          <div className="about-content">
            <motion.div variants={itemVariants} className="about-text">
              <p>
                I'm a passionate full-stack developer with over 5 years of experience 
                in creating robust, scalable applications. My journey in software 
                development started with a curiosity about how things work, and it has 
                evolved into a deep passion for building solutions that make a difference.
              </p>
              
              <p>
                I specialize in modern web technologies including React, Node.js, Python, 
                and cloud platforms. I love working in collaborative environments where 
                I can contribute to meaningful projects and continue learning from 
                talented teams.
              </p>
              
              <p>
                When I'm not coding, you'll find me exploring new technologies, 
                contributing to open-source projects, or mentoring fellow developers. 
                I believe in writing clean, maintainable code and following best 
                practices to deliver high-quality software.
              </p>
              
              <div className="about-highlights">
                <div className="highlight">
                  <h4>Problem Solver</h4>
                  <p>I love tackling complex challenges and finding elegant solutions.</p>
                </div>
                <div className="highlight">
                  <h4>Team Player</h4>
                  <p>Collaborative approach with excellent communication skills.</p>
                </div>
                <div className="highlight">
                  <h4>Continuous Learner</h4>
                  <p>Always staying updated with the latest technologies and trends.</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div variants={itemVariants} className="about-image">
              <div className="image-container">
                <div className="tech-stack">
                  <div className="tech-item">React</div>
                  <div className="tech-item">Node.js</div>
                  <div className="tech-item">Python</div>
                  <div className="tech-item">AWS</div>
                  <div className="tech-item">Docker</div>
                  <div className="tech-item">MongoDB</div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
