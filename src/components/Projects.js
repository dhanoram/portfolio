import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaPlay } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      category: 'fullstack',
      description: 'A modern e-commerce platform with real-time inventory management, payment integration, and admin dashboard.',
      image: '/api/placeholder/400/250',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'AWS'],
      features: [
        'Real-time inventory tracking',
        'Secure payment processing',
        'Admin dashboard with analytics',
        'Mobile-responsive design'
      ],
      github: 'https://github.com/username/ecommerce-platform',
      live: 'https://ecommerce-demo.com',
      stats: {
        users: '10K+',
        uptime: '99.9%',
        performance: '95/100'
      }
    },
    {
      id: 2,
      title: 'Task Management App',
      category: 'frontend',
      description: 'A collaborative task management application with real-time updates, team collaboration, and project tracking.',
      image: '/api/placeholder/400/250',
      technologies: ['React', 'TypeScript', 'Socket.io', 'Material-UI'],
      features: [
        'Real-time collaboration',
        'Drag-and-drop interface',
        'Team workspace management',
        'Progress tracking & analytics'
      ],
      github: 'https://github.com/username/task-manager',
      live: 'https://taskmanager-demo.com',
      stats: {
        users: '5K+',
        projects: '25K+',
        satisfaction: '4.8/5'
      }
    },
    {
      id: 3,
      title: 'API Gateway Service',
      category: 'backend',
      description: 'Microservices API gateway with rate limiting, authentication, load balancing, and monitoring capabilities.',
      image: '/api/placeholder/400/250',
      technologies: ['Node.js', 'Docker', 'Redis', 'PostgreSQL', 'Kubernetes'],
      features: [
        'Rate limiting & throttling',
        'JWT authentication',
        'Load balancing',
        'Request/response logging'
      ],
      github: 'https://github.com/username/api-gateway',
      stats: {
        requests: '1M+/day',
        latency: '<50ms',
        uptime: '99.99%'
      }
    },
    {
      id: 4,
      title: 'Data Visualization Dashboard',
      category: 'frontend',
      description: 'Interactive dashboard for data visualization with customizable charts, real-time data updates, and export capabilities.',
      image: '/api/placeholder/400/250',
      technologies: ['React', 'D3.js', 'Python', 'FastAPI', 'WebSocket'],
      features: [
        'Interactive charts & graphs',
        'Real-time data streaming',
        'Customizable dashboards',
        'Export to multiple formats'
      ],
      github: 'https://github.com/username/data-dashboard',
      live: 'https://dashboard-demo.com',
      stats: {
        charts: '20+',
        dataPoints: '10M+',
        updateFreq: 'Real-time'
      }
    },
    {
      id: 5,
      title: 'Machine Learning Pipeline',
      category: 'backend',
      description: 'Automated ML pipeline for data processing, model training, and deployment with monitoring and version control.',
      image: '/api/placeholder/400/250',
      technologies: ['Python', 'TensorFlow', 'Docker', 'Airflow', 'MLflow'],
      features: [
        'Automated data preprocessing',
        'Model training & validation',
        'A/B testing framework',
        'Performance monitoring'
      ],
      github: 'https://github.com/username/ml-pipeline',
      stats: {
        models: '15+',
        accuracy: '94%',
        deployment: 'Automated'
      }
    },
    {
      id: 6,
      title: 'Social Media App',
      category: 'mobile',
      description: 'Cross-platform social media application with messaging, content sharing, and social networking features.',
      image: '/api/placeholder/400/250',
      technologies: ['React Native', 'Firebase', 'Node.js', 'MongoDB'],
      features: [
        'Real-time messaging',
        'Media sharing & stories',
        'Social networking',
        'Push notifications'
      ],
      github: 'https://github.com/username/social-app',
      stats: {
        users: '50K+',
        messages: '1M+',
        rating: '4.7/5'
      }
    }
  ];

  const categories = [
    { id: 'all', label: 'All Projects', count: projects.length },
    { id: 'fullstack', label: 'Full Stack', count: projects.filter(p => p.category === 'fullstack').length },
    { id: 'frontend', label: 'Frontend', count: projects.filter(p => p.category === 'frontend').length },
    { id: 'backend', label: 'Backend', count: projects.filter(p => p.category === 'backend').length },
    { id: 'mobile', label: 'Mobile', count: projects.filter(p => p.category === 'mobile').length }
  ];

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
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
    <section id="projects" className="projects section">
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h2 variants={itemVariants} className="section-title">
            Featured Projects
          </motion.h2>
          
          <motion.div variants={itemVariants} className="project-filters">
            {categories.map(category => (
              <button
                key={category.id}
                className={`filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.label} ({category.count})
              </button>
            ))}
          </motion.div>
          
          <div className="projects-grid">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                className="project-card"
                layout
              >
                <div className="project-image">
                  <div className="image-placeholder">
                    <FaPlay className="play-icon" />
                  </div>
                  <div className="project-overlay">
                    <div className="project-links">
                      {project.github && (
                        <a 
                          href={project.github} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="project-link"
                        >
                          <FaGithub />
                        </a>
                      )}
                      {project.live && (
                        <a 
                          href={project.live} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="project-link"
                        >
                          <FaExternalLinkAlt />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  
                  <div className="project-features">
                    <h4>Key Features:</h4>
                    <ul>
                      {project.features.map((feature, featureIndex) => (
                        <li key={featureIndex}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="project-stats">
                    {Object.entries(project.stats).map(([key, value]) => (
                      <div key={key} className="stat">
                        <span className="stat-value">{value}</span>
                        <span className="stat-label">{key}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="project-technologies">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
