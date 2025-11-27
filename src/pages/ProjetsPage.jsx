import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import projects from '../data/projects';
import '../styles/ProjetsPage.css';

// Liste des images pour le diaporama de l'en-tête
const headerImages = [
  '/assets/h1.avif',
  '/assets/h2.avif',
  '/assets/h3.jpg',
];

const ProjectCard = ({ project }) => {
  const navigate = useNavigate();
  const [investmentAmount, setInvestmentAmount] = useState(0);
  const percentage = Math.round((project.amountRaised / project.amountSought) * 100);
  const isFunded = percentage >= 100;
  const totalReturn = investmentAmount * (project.estimatedReturn / 100) * (project.duration / 12);

  const handleAmountChange = (e) => {
    const value = parseFloat(e.target.value) || 0;
    setInvestmentAmount(value);
  };

  return (
    <div className={`project-card ${isFunded ? 'funded' : ''}`}>
      <div className="card-image-container">
        <img src={project.imageUrl} alt={project.title} className="card-image" />
        <span className="card-category">{project.category}</span>
        {isFunded && <div className="funded-badge">FINANCÉ</div>}
      </div>
      <div className="card-content">
        <h3 className="card-title">{project.title}</h3>
        <p className="card-location">{project.location}</p>
        <div className="card-progress">
          <div className="progress-bar-container">
            <div className="progress-bar" style={{ width: `${percentage}%` }}></div>
          </div>
          <span className="progress-text">{percentage}% collectés</span>
        </div>
        <div className="card-kpis">
          <div className="kpi">
            <span className="kpi-value">{project.estimatedReturn}%</span>
            <span className="kpi-label">Rendement Estimé</span>
          </div>
          <div className="kpi">
            <span className="kpi-value">{project.duration} mois</span>
            <span className="kpi-label">Durée</span>
          </div>
          <div className="kpi">
            <span className="kpi-value">{(project.amountSought / 1000000).toFixed(1)}M</span>
            <span className="kpi-label">Objectif (FCFA)</span>
          </div>
        </div>
        <div className="roi-simulator">
          <label htmlFor={`investment-${project.id}`}>Montant à investir (FCFA):</label>
          <input
            id={`investment-${project.id}`}
            type="number"
            min="0"
            value={investmentAmount}
            onChange={handleAmountChange}
            placeholder="Entrez un montant"
          />
          <div className="roi-results">
            <p>Retour total: <strong>{totalReturn.toLocaleString()} FCFA</strong></p>
          </div>
        </div>
        <div className="card-buttons">
          <button className="card-details-button" onClick={() => navigate(`/projet/${project.id}`)}>
            Voir Détails
          </button>
          <button className="card-action-button">
            {isFunded ? 'A TERME' : 'Investir'}
          </button>
        </div>
      </div>
    </div>
  );
};

const ProjetsPage = () => {
  const [categoryFilter, setCategoryFilter] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [filteredProjects, setFilteredProjects] = useState(projects);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Effet pour le diaporama de l'en-tête
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % headerImages.length);
    }, 5000); // Change d'image toutes les 5 secondes

    return () => clearInterval(timer); // Nettoie le timer
  }, []);

  const handleFilter = () => {
    let filtered = projects;
    if (categoryFilter) {
      filtered = filtered.filter(project => project.category === categoryFilter);
    }
    if (locationFilter) {
      filtered = filtered.filter(project => project.location.includes(locationFilter));
    }
    setFilteredProjects(filtered);
  };

  return (
    <div className="projects-page-container">
      <header 
        className="page-header" 
        style={{ backgroundImage: `url(${headerImages[currentImageIndex]})` }}
      >
        <div className="header-overlay"></div>
        <div className="header-content">
          <h1>Nos Opportunités d'Investissement</h1>
          <p>Financez la nouvelle génération d'agriculteurs et récoltez les fruits d'une croissance durable et impactante.</p>
        </div>
      </header>

      <div className="filters-container">
        <select className="filter-select" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
          <option value="">Toutes les catégories</option>
          <option value="Céréaliculture">Céréaliculture</option>
          <option value="Horticulture">Horticulture</option>
          <option value="Élevage">Élevage</option>
          <option value="Arboriculture">Arboriculture</option>
        </select>
        <select className="filter-select" value={locationFilter} onChange={(e) => setLocationFilter(e.target.value)}>
          <option value="">Toutes les régions</option>
          <option value="Dakar">Dakar</option>
          <option value="Thiès">Thiès</option>
          <option value="Saint-Louis">Saint-Louis</option>
          <option value="Niayes">Niayes</option>
          <option value="Kaolack">Kaolack</option>
          <option value="Louga">Louga</option>
          <option value="Ziguinchor">Ziguinchor</option>
          <option value="Tambacounda">Tambacounda</option>
          <option value="Fatick">Fatick</option>
          <option value="Kaffrine">Kaffrine</option>
        </select>
        <button className="filter-button" onClick={handleFilter}>Filtrer</button>
      </div>

      <main className="projects-grid">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </main>
      <br/> <br/>
    </div>
  );
};

export default ProjetsPage;

