import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/HomePage.css';
import projects from '../data/projects.js'; 

// --- Composant interne pour une carte de projet ---
const FeaturedProjectCard = ({ project }) => {
  const percentage = Math.round((project.amountRaised / project.amountSought) * 100);
  return (
    <div className="featured-project-card">
      <img src={project.imageUrl} alt={project.title} className="featured-card-image" />
      <div className="featured-card-content">
        <span className="featured-card-category">{project.category}</span>
        <h4 className="featured-card-title">{project.title}</h4>
        <div className="progress-bar-container-hp">
          <div className="progress-bar-hp" style={{ width: `${percentage}%` }}></div>
        </div>
        <div className="featured-card-stats">
          <span>{percentage}% financé</span>
          <span>ROI: <strong>{project.estimatedReturn}%</strong></span>
        </div>
        <Link to={`/projet/${project.id}`} className="featured-card-link">Voir le projet →</Link>
      </div>
    </div>
  );
};

// --- Composant principal de la page d'accueil ---
const HomePage = () => {
  return (
    <div className="homepage-container">
      {/* --- Section Héros avec Vidéo Background --- */}
      <section className="hero-section">
        {/* VIDÉO EN ARRIÈRE-PLAN */}
        <video 
          className="hero-video-background" 
          autoPlay 
          loop 
          muted 
          playsInline
        >
          <source src="/assets/video.mp4" type="video/mp4" />
          {/* Fallback : image si vidéo ne charge pas */}
          Votre navigateur ne supporte pas la vidéo.
        </video>
        
        {/* Overlay pour assombrir légèrement la vidéo */}
        <div className="hero-overlay"></div>
        
        {/* Contenu par-dessus la vidéo */}
        <div className="hero-content">
          <h1 className="hero-title">Cultivez votre capital. Nourrissez l'avenir.</h1>
          <p className="hero-subtitle">La plateforme qui connecte les investisseurs visionnaires aux projets agricoles les plus prometteurs du Sénégal.</p>
          <div className="hero-cta-buttons">
            <Link to="/projets" className="cta-button primary">Découvrir les Projets</Link>
            <Link to="/creer-projet" className="cta-button secondary">Proposer un Projet</Link>
          </div>
        </div>
      </section>

      {/* --- Section Projets à la Une --- */}
      <section className="featured-projects-section">
        <h2 className="section-title">Nos Projets à la Une</h2>
        <div className="featured-projects-grid">
          {projects.slice(0, 3).map(project => (
            <FeaturedProjectCard key={project.id} project={project} />
          ))}
        </div>
        <div className="section-cta">
            <Link to="/projets" className="cta-button primary-outline">Voir tous les projets</Link>
        </div>
      </section>

      {/* --- Section "Comment ça marche ?" --- */}
      <section className="how-it-works-section">
        <h2 className="section-title">Investir en 3 étapes simples</h2>
        <div className="steps-container">
            <div className="step">
                <div className="step-icon">🔍</div>
                <h4>Explorez</h4>
                <p>Parcourez notre catalogue de projets agricoles vérifiés et prometteurs.</p>
            </div>
            <div className="step-arrow">→</div>
            <div className="step">
                <div className="step-icon">💳</div>
                <h4>Investissez</h4>
                <p>Choisissez un projet et investissez le montant de votre choix en toute sécurité.</p>
            </div>
            <div className="step-arrow">→</div>
            <div className="step">
                <div className="step-icon">📈</div>
                <h4>Récoltez</h4>
                <p>Suivez la croissance du projet et recevez vos retours sur investissement.</p>
            </div>
        </div>
      </section>

      {/* --- Section Témoignages --- */}
      <section className="testimonials-section">
          <h2 className="section-title">Ce qu'ils en disent</h2>
          <div className="testimonials-grid">
              <div className="testimonial-card">
                  <p className="testimonial-quote">"Grâce à AgriConnect, j'ai pu diversifier mes investissements dans un secteur qui a du sens. Le suivi est transparent et les rendements sont au rendez-vous."</p>
                  <div className="testimonial-author">
                      <img src="https://i.pravatar.cc/100?u=investor" alt="Investisseur" />
                      <div>
                          <strong>Moussa Diop</strong>
                          <span>Investisseur à Dakar</span>
                      </div>
                  </div>
              </div>
              <div className="testimonial-card">
                  <p className="testimonial-quote">"Le financement obtenu via AgriConnect a transformé mon exploitation. J'ai pu moderniser mon équipement, augmenter ma production et créer des emplois."</p>
                  <div className="testimonial-author">
                      <img src="https://i.pravatar.cc/100?u=farmer" alt="Agriculteur" />
                      <div>
                          <strong>Awa Cissé</strong>
                          <span>Promotrice du projet 'Vergers Bio'</span>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* --- Section Appel à l'Action Final --- */}
      <section className="final-cta-section">
          <h2 className="section-title-light">Prêt à semer les graines de la réussite ?</h2>
          <p>Rejoignez une communauté d'acteurs du changement et commencez à bâtir un portefeuille qui a un impact réel et durable.</p>
          <Link to="/projets" className="cta-button primary large">Commencer à investir</Link>
      </section>
    </div>
  );
};

export default HomePage;