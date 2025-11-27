import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import '../styles/NavBar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="header">
      <nav className="navbar-container">
        {/* Logo + Nom du site */}
        <Link to="/" className="navbar-brand" onClick={() => setIsMenuOpen(false)}>
          <img src="/assets/logo1.jpg" alt="logo" className="navbar-logo" />
          <span className="brand-text">AgriConnect</span>
        </Link>

        {/* Menu Hamburger */}
        <button className="hamburger-menu" onClick={toggleMenu}>
          {isMenuOpen ? '✕' : '☰'}
        </button>

        {/* Liens */}
        <div className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
          <NavLink to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>Accueil</NavLink>
          <NavLink to="/projets" className="nav-link" onClick={() => setIsMenuOpen(false)}>Projets</NavLink>
          <NavLink to="/about" className="nav-link" onClick={() => setIsMenuOpen(false)}>Comment ça marche ?</NavLink>
          <NavLink to="/formation" className="nav-link" onClick={() => setIsMenuOpen(false)}>Formations</NavLink>
          <NavLink to="/DashboardInvestisseur" className="nav-link" onClick={() => setIsMenuOpen(false)}>DI</NavLink>
          <NavLink to="/DashboardAgriculteur" className="nav-link" onClick={() => setIsMenuOpen(false)}>DA</NavLink>
          <NavLink to="/ImagePredictor" className="nav-link" onClick={() => setIsMenuOpen(false)}>Prediction</NavLink>
          
        </div>

        {/* Boutons à droite */}
        <div className="nav-actions">
          <Link to="/connexion" className="nav-action-link">Se connecter</Link>
          <Link to="/creer-projet" className="nav-action-button">Créer un projet</Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
