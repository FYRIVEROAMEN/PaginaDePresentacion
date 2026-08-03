import React from 'react';
import { HeartOutlined } from '@ant-design/icons';
import './Footer.css';
import { Link } from 'react-router-dom';

// ... dentro de tu componente
<Link to="/certificaciones" className="action-btn outline-btn">
  Ver mis Títulos 🏆
</Link>
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer animate-fade-in delay-200">
      <div className="container">
        <p className="footer-text">
          &copy; {currentYear} Facundo Rivero. Built with React and <HeartOutlined className="heart-icon" /> for technology.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
