import React from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      title: 'Senior Full Stack Developer',
      company: 'Tech Solutions Inc.',
      location: 'San Francisco, CA',
      period: '2022 - Present',
      description: 'Leading development of scalable web applications using React, Node.js, and AWS. Mentoring junior developers and implementing best practices.',
      achievements: [
        'Architected microservices handling 1M+ requests daily',
        'Reduced application load time by 40% through optimization',
        'Led team of 5 developers on critical projects',
        'Implemented CI/CD pipelines reducing deployment time by 60%'
      ],
      technologies: ['React', 'Node.js', 'AWS', 'Docker', 'PostgreSQL']
    },
    {
      id: 2,
      title: 'Full Stack Developer',
      company: 'Digital Innovation Lab',
      location: 'Remote',
      period: '2020 - 2022',
      description: 'Developed and maintained multiple client projects, focusing on modern web technologies and user experience.',
      achievements: [
        'Built 15+ responsive web applications',
        'Improved user engagement by 35% through UX enhancements',
        'Integrated third-party APIs for payment and analytics',
        'Maintained 99.9% application uptime'
      ],
      technologies: ['React', 'Python', 'MongoDB', 'Redis', 'GraphQL']
    },
    {
      id: 3,
      title: 'Frontend Developer',
      company: 'StartupCo',
      location: 'Austin, TX',
      period: '2019 - 2020',
      description: 'Focused on creating beautiful, responsive user interfaces and improving user experience across all platforms.',
      achievements: [
        'Redesigned main product interface increasing conversions by 25%',
        'Implemented responsive design supporting all devices',
        'Collaborated with design team to create design system',
        'Optimized bundle size reducing load times by 50%'
      ],
      technologies: ['React', 'TypeScript', 'Sass', 'Webpack', 'Jest']
    }
  ];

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
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section id="experience" className="experience section">
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h2 variants={itemVariants} className="section-title">
            Work Experience
          </motion.h2>
          
          <div className="timeline">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                variants={itemVariants}
                className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
              >
                <div className="timeline-content">
                  <div className="experience-header">
                    <h3 className="job-title">{exp.title}</h3>
                    <div className="company-info">
                      <h4 className="company-name">{exp.company}</h4>
                      <div className="job-meta">
                        <span className="period">
                          <FaCalendarAlt /> {exp.period}
                        </span>
                        <span className="location">
                          <FaMapMarkerAlt /> {exp.location}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="job-description">{exp.description}</p>
                  
                  <div className="achievements">
                    <h5>Key Achievements:</h5>
                    <ul>
                      {exp.achievements.map((achievement, achIndex) => (
                        <li key={achIndex}>{achievement}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="technologies">
                    {exp.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="timeline-dot"></div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
