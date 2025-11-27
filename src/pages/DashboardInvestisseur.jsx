import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/DashboardInvestisseur.css';

// --- Données d'exemple pour le dashboard ---
// Dans une vraie application, ces données viendraient d'une API après connexion de l'utilisateur.
const investorData = {
  name: 'Moussa Diop',
  totalInvested: 12500000,
  estimatedReturn: 2150000,
  projects: [
    {
      id: 1,
      title: 'Vergers Bio de la Vallée',
      category: 'Arboriculture',
      amountInvested: 5000000,
      status: 'En cours',
      progress: 45, // Progrès temporel du projet en %
      imageUrl: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2070&auto=format&fit=crop',
    },
    {
      id: 2,
      title: 'Rizières du Fleuve',
      category: 'Céréaliculture',
      amountInvested: 2500000,
      status: 'Terminé',
      progress: 100,
      imageUrl: 'https://images.unsplash.com/photo-1597992913863-ab4721c83c02?q=80&w=1974&auto-format&fit=crop',
    },
    {
      id: 6,
      title: 'Élevage Ovin du Ferlo',
      category: 'Élevage',
      amountInvested: 5000000,
      status: 'Financé',
      progress: 10,
      imageUrl: 'https://images.unsplash.com/photo-1590848093273-d510e82c899c?q=80&w=2070&auto=format&fit=crop',
    }
  ],
  notifications: [
    "Nouveau rapport trimestriel disponible pour 'Vergers Bio de la Vallée'.",
    "Le projet 'Rizières du Fleuve' est terminé. Vos retours sont en cours de traitement.",
    "Le projet 'Élevage Ovin du Ferlo' a atteint 100% de son financement !",
  ]
};

// --- Composants du Dashboard ---

const KpiCard = ({ title, value, icon }) => (
  <div className="kpi-card">
    <div className="kpi-icon">{icon}</div>
    <div className="kpi-content">
      <span className="kpi-value">{value}</span>
      <span className="kpi-title">{title}</span>
    </div>
  </div>
);

const PortfolioChart = ({ projects }) => {
  // Calcul simple pour la diversification
  const diversification = projects.reduce((acc, project) => {
    acc[project.category] = (acc[project.category] || 0) + project.amountInvested;
    return acc;
  }, {});
  const total = Object.values(diversification).reduce((sum, val) => sum + val, 0);

  // Pour un vrai graphique, utilisez une librairie. Ici, on affiche les pourcentages.
  return (
    <div className="chart-container">
      <h3>Diversification</h3>
      <div className="chart-legend">
        {Object.entries(diversification).map(([category, amount]) => (
          <div key={category} className="legend-item">
            <span className={`legend-color ${category.toLowerCase()}`}></span>
            {category}: {((amount / total) * 100).toFixed(0)}%
          </div>
        ))}
      </div>
    </div>
  );
};


const ProjectRow = ({ project }) => (
  <div className="project-row">
    <img src={project.imageUrl} alt={project.title} className="project-row-img" />
    <div className="project-row-info">
      <h4>{project.title}</h4>
      <span>Investissement : <strong>{project.amountInvested.toLocaleString()} FCFA</strong></span>
    </div>
    <div className="project-row-status">
      <span className={`status-badge ${project.status.toLowerCase()}`}>{project.status}</span>
    </div>
    <div className="project-row-progress">
      <span>Progression</span>
      <div className="progress-bar-container-dash">
        <div className="progress-bar-dash" style={{ width: `${project.progress}%` }}></div>
      </div>
    </div>
    <Link to={`/projet/${project.id}`} className="project-row-action">Voir</Link>
  </div>
);


const DashboardInvestisseur = () => {
  const { name, totalInvested, estimatedReturn, projects, notifications } = investorData;

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h1>Bienvenue, {name}</h1>
        <p>Voici un aperçu de votre portefeuille d'investissement AgriConnect.</p>
      </header>

      <section className="kpi-grid">
        <KpiCard title="Total Investi" value={`${(totalInvested / 1000000).toFixed(2)}M FCFA`} icon="💰" />
        <KpiCard title="Rendement Estimé" value={`${(estimatedReturn / 1000000).toFixed(2)}M FCFA`} icon="📈" />
        <KpiCard title="Projets Actifs" value={projects.filter(p => p.status !== 'Terminé').length} icon="🌱" />
      </section>

      <section className="dashboard-main-grid">
        <div className="dashboard-section">
          <h3>Mes Projets</h3>
          <div className="project-list">
            {projects.map(p => <ProjectRow key={p.id} project={p} />)}
          </div>
        </div>
        <aside className="dashboard-sidebar">
          <div className="dashboard-section">
            <PortfolioChart projects={projects} />
          </div>
          <div className="dashboard-section">
            <h3>Activité Récente</h3>
            <ul className="notifications-list">
              {notifications.map((note, index) => <li key={index}>{note}</li>)}
            </ul>
          </div>
        </aside>
      </section>
    </div>
  );
};

export default DashboardInvestisseur;
