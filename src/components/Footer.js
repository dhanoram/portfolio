import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaHeart } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const socialLinks = [
    {
      icon: <FaGithub />,
      url: 'https://github.com/username',
      label: 'GitHub'
    },
    {
      icon: <FaLinkedin />,
      url: 'https://linkedin.com/in/username',
      label: 'LinkedIn'
    },
    {
      icon: <FaTwitter />,
      url: 'https://twitter.com/username',
      label: 'Twitter'
    },
    {
      icon: <FaEnvelope />,
      url: 'mailto:your.email@example.com',
      label: 'Email'
    }
  ];

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <h3>Your Portfolio</h3>
              <p>
                Building digital experiences with passion and precision. 
                Let's create something amazing together.
              </p>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <div className="quick-links">
              {quickLinks.map((link, index) => (
                <a 
                  key={index}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector(link.href)?.scrollIntoView({
                      behavior: 'smooth'
                    });
                  }}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Let's Connect</h4>
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
            <p className="contact-cta">
              Always open to interesting conversations and collaborations.
            </p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="copyright">
            <p>
              © {currentYear} Your Name. Made with <FaHeart className="heart-icon" /> 
              using React & Framer Motion
            </p>
          </div>
          <div className="footer-links">
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
