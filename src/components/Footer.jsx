import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Footer.css';

// Vous pouvez remplacer '#' par vos vrais liens de réseaux sociaux
const socialLinks = [
  { name: 'Facebook', url: '#', icon: 'f' }, // Simple text icon for now
  { name: 'Twitter', url: '#', icon: 't' },
  { name: 'LinkedIn', url: '#', icon: 'in' },
];

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        {/* Section À Propos */}
        <div className="footer-section about">
          <h3 className="footer-brand">AgriConnect</h3>
          <p>
            Notre mission est de connecter les investisseurs aux projets agricoles porteurs de sens,
            pour cultiver ensemble un avenir durable et prospère au Sénégal.
          </p>
        </div>

        {/* Section Liens Rapides */}
        <div className="footer-section links">
          <h4>Liens Rapides</h4>
          <ul>
            <li><Link to="/projets">Projets</Link></li>
            <li><Link to="/a-propos">À Propos</Link></li>
            <li><Link to="/comment-ca-marche">Comment ça marche ?</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Section Contact & Social */}
        <div className="footer-section contact">
          <h4>Restons connectés</h4>
          <p>contact@agriconnect.sn</p>
          <div className="social-media-links">
            {socialLinks.map(link => (
              <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" aria-label={link.name}>
                {link.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Ligne de copyright en bas */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} AgriConnect. Tous droits réservés.</p>
      </div>
    </footer>
  );
};

export default Footer;
