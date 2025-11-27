import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom'; // Pour récupérer l'ID de l'URL et naviguer
import projects from '../data/projects'; // Importe les données centralisées des projets
import '../styles/ProjetDetailPage.css'; // Assure-toi que ce fichier CSS existe

const ProjetDetailPage = () => {
  const { id } = useParams(); // Récupère l'ID du projet depuis l'URL (par exemple, /projet/1)
  const navigate = useNavigate(); // Pour gérer la navigation (bouton retour)
  const project = projects.find(p => p.id === parseInt(id)); // Trouve le projet correspondant à l'ID

  // Gestion d'erreur si le projet n'existe pas
  if (!project) {
    return <div>Projet non trouvé</div>;
  }

  const [activeTab, setActiveTab] = useState('description'); // État pour les onglets
  const [investmentAmount, setInvestmentAmount] = useState(project.minInvestment); // Montant d'investissement par défaut

  // Calculs pour la barre de progression et le ROI
  const percentage = Math.round((project.amountRaised / project.amountSought) * 100);
  const totalReturn = investmentAmount * (project.estimatedReturn / 100) * (project.duration / 12);
  const finalAmount = investmentAmount + totalReturn;

  return (
    <div className="project-detail-page">
      {/* Bouton de retour vers la liste des projets */}
      <button onClick={() => navigate('/')} className="back-button">← Retour aux projets</button>

      <div className="detail-layout-grid">
        {/* --- Colonne Principale (Contenu détaillé du projet) --- */}
        <main className="project-main-content">
          <h1 className="project-detail-title">{project.title}</h1>
          <p className="project-detail-location">{project.location}</p>
          <img src={project.imageUrl} alt={project.title} className="project-main-image" />

          {/* Onglets pour naviguer entre les sections */}
          <nav className="tabs-nav">
            <button onClick={() => setActiveTab('description')} className={activeTab === 'description' ? 'active' : ''}>Description</button>
            <button onClick={() => setActiveTab('plan')} className={activeTab === 'plan' ? 'active' : ''}>Plan de Financement</button>
            <button onClick={() => setActiveTab('promoter')} className={activeTab === 'promoter' ? 'active' : ''}>Le Promoteur</button>
          </nav>

          {/* Contenu des onglets */}
          <div className="tabs-content">
            {activeTab === 'description' && (
              <section>
                <h2>À propos du projet</h2>
                <p>{project.description}</p>
                <h3>Impact Social et Environnemental</h3>
                <p>{project.impact}</p>
              </section>
            )}
            {activeTab === 'plan' && (
              <section>
                <h2>Utilisation des fonds</h2>
                <ul className="funding-list">
                  <li><strong>Système d'irrigation:</strong> {project.businessPlan.irrigation.toLocaleString()} FCFA</li>
                  <li><strong>Achat de plants certifiés:</strong> {project.businessPlan.plants.toLocaleString()} FCFA</li>
                  <li><strong>Salaires et main-d'œuvre (1 an):</strong> {project.businessPlan.salaries.toLocaleString()} FCFA</li>
                  <li><strong>Certification Biologique:</strong> {project.businessPlan.certificationBio.toLocaleString()} FCFA</li>
                  <li><strong>Matériel agricole:</strong> {project.businessPlan.materiel.toLocaleString()} FCFA</li>
                </ul>
              </section>
            )}
            {activeTab === 'promoter' && (
              <section className="promoter-section">
                <img src={project.promoterInfo.avatarUrl} alt={project.promoterInfo.name} className="promoter-avatar" />
                <div>
                  <h2>{project.promoterInfo.name}</h2>
                  <p>{project.promoterInfo.experience}</p>
                </div>
              </section>
            )}
          </div>
          
          {/* Section Galerie */}
          <section className="gallery-section">
            <h2>Galerie du projet</h2>
            <div className="image-gallery">
              {project.galleryImages.map((img, index) => (
                <img key={index} src={img} alt={`Galerie ${index + 1}`} />
              ))}
            </div>
          </section>

          {/* Section Documents */}
          <section className="documents-section">
            <h2>Documents</h2>
            <div className="document-list">
              {project.documents.map((doc, index) => (
                <a key={index} href={doc.url} className="document-link" target="_blank" rel="noopener noreferrer">
                  {doc.name}
                </a>
              ))}
            </div>
          </section>
        </main>

        {/* --- Colonne Latérale (Panneau d'investissement) --- */}
        <aside className="project-sidebar">
          <div className="investment-panel">
            {/* Statut de financement */}
            <div className="funding-status">
              <div className="progress-bar-container">
                <div className="progress-bar" style={{ width: `${percentage}%` }}></div>
              </div>
              <div className="funding-numbers">
                <span>{project.amountRaised.toLocaleString()} FCFA</span>
                <span>Objectif: {project.amountSought.toLocaleString()} FCFA</span>
              </div>
            </div>
            
            {/* KPIs */}
            <div className="kpi-grid">
              <div className="kpi-item">
                <strong>{project.estimatedReturn}%</strong>
                <span>Rendement / an</span>
              </div>
              <div className="kpi-item">
                <strong>{project.duration}</strong>
                <span>Mois</span>
              </div>
              <div className="kpi-item">
                <strong>{project.investors}</strong>
                <span>Investisseurs</span>
              </div>
            </div>

            {/* Formulaire d'investissement */}
            <h2>Investir dans ce projet</h2>
            <div className="investment-form">
              <label htmlFor="investmentAmount">Montant de l'investissement (FCFA)</label>
              <input 
                type="number"
                id="investmentAmount"
                value={investmentAmount}
                onChange={(e) => setInvestmentAmount(Number(e.target.value))}
                min={project.minInvestment}
                step="50000"
              />
              <p className="investment-min">Minimum : {project.minInvestment.toLocaleString()} FCFA</p>

              {/* Résumé du ROI */}
              <div className="roi-summary">
                <span>Votre investissement</span>
                <span>{investmentAmount.toLocaleString()} FCFA</span>
                <span>Retour sur investissement</span>
                <span>+ {totalReturn.toLocaleString()} FCFA</span>
                <hr />
                <span>Total à la fin du projet</span>
                <span className="roi-total">{finalAmount.toLocaleString()} FCFA</span>
              </div>

              <button className="invest-button">Investir {investmentAmount.toLocaleString()} FCFA</button>
              <p className="secure-investment-text">✓ Investissement sécurisé et transparent</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default ProjetDetailPage;
