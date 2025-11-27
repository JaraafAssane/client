import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/FormationPage.css';

// Données de démonstration des formations
const formations = [
  {
    id: 1,
    title: "Introduction à l'Agriculture Durable",
    category: "Débutant",
    type: "Vidéo",
    language: "Français",
    duration: "2h 30min",
    price: "Gratuit",
    instructor: "Dr. Amadou Diallo",
    rating: 4.8,
    students: 1250,
    thumbnail: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=500",
    description: "Apprenez les bases de l'agriculture durable et les techniques écologiques pour maximiser vos rendements.",
    isFree: true,
    modules: 8
  },
  {
    id: 2,
    title: "Gestion Financière pour Agriculteurs",
    category: "Intermédiaire",
    type: "PDF + Audio",
    language: "Français / Wolof",
    duration: "1h 45min",
    price: "5,000 FCFA",
    instructor: "Fatou Sarr",
    rating: 4.9,
    students: 890,
    thumbnail: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=500",
    description: "Maîtrisez la comptabilité agricole, les budgets et les demandes de financement.",
    isFree: false,
    modules: 6
  },
  {
    id: 3,
    title: "Irrigation Moderne et Gestion de l'Eau",
    category: "Avancé",
    type: "Vidéo + Documents",
    language: "Français",
    duration: "3h 15min",
    price: "Gratuit",
    instructor: "Ibrahima Ndiaye",
    rating: 4.7,
    students: 650,
    thumbnail: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=500",
    description: "Systèmes d'irrigation goutte-à-goutte, pivot et gestion optimale des ressources en eau.",
    isFree: true,
    modules: 10
  },
  {
    id: 4,
    title: "Marketing et Vente de Produits Agricoles",
    category: "Intermédiaire",
    type: "Vidéo",
    language: "Français / Anglais",
    duration: "2h 00min",
    price: "8,000 FCFA",
    instructor: "Aïssatou Ba",
    rating: 4.6,
    students: 420,
    thumbnail: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=500",
    description: "Stratégies de commercialisation, négociation et accès aux marchés locaux et internationaux.",
    isFree: false,
    modules: 7
  },
  {
    id: 5,
    title: "Protection des Cultures Bio",
    category: "Débutant",
    type: "Audio + PDF",
    language: "Wolof / Français",
    duration: "1h 20min",
    price: "Gratuit",
    instructor: "Mamadou Sy",
    rating: 4.5,
    students: 980,
    thumbnail: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=500",
    description: "Solutions naturelles contre les parasites et maladies, sans pesticides chimiques.",
    isFree: true,
    modules: 5
  },
  {
    id: 6,
    title: "Aviculture Moderne au Sénégal",
    category: "Avancé",
    type: "Vidéo + Quiz",
    language: "Français",
    duration: "4h 00min",
    price: "12,000 FCFA",
    instructor: "Ousmane Diouf",
    rating: 4.9,
    students: 310,
    thumbnail: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=500",
    description: "Élevage de poulets, gestion sanitaire, alimentation et rentabilité économique.",
    isFree: false,
    modules: 12
  }
];

const FormationPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [selectedType, setSelectedType] = useState('Tous');
  const [showFreeOnly, setShowFreeOnly] = useState(false);

  // Filtrage des formations
  const filteredFormations = formations.filter(formation => {
    const categoryMatch = selectedCategory === 'Tous' || formation.category === selectedCategory;
    const typeMatch = selectedType === 'Tous' || formation.type.includes(selectedType);
    const priceMatch = !showFreeOnly || formation.isFree;
    return categoryMatch && typeMatch && priceMatch;
  });

  return (
    <div className="formation-page-container">
      
      {/* --- Section Hero Formations --- */}
      <section className="formation-hero-section">
        <div className="formation-hero-overlay"></div>
        <div className="formation-hero-content">
          <h1 className="formation-hero-title">Centre de Formation AgriConnect</h1>
          <p className="formation-hero-subtitle">Développez vos compétences agricoles avec nos formations en ligne</p>
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="stat-number">50+</span>
              <span className="stat-label">Formations</span>
            </div>
            <div className="hero-stat">
              <span className="stat-number">5,000+</span>
              <span className="stat-label">Apprenants</span>
            </div>
            <div className="hero-stat">
              <span className="stat-number">20+</span>
              <span className="stat-label">Experts</span>
            </div>
          </div>
        </div>
      </section>

      {/* --- Section Filtres --- */}
      <section className="filters-section">
        <div className="container">
          <div className="filters-container">
            
            {/* Filtre Catégorie */}
            <div className="filter-group">
              <label className="filter-label">Niveau</label>
              <select 
                className="filter-select"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="Tous">Tous les niveaux</option>
                <option value="Débutant">Débutant</option>
                <option value="Intermédiaire">Intermédiaire</option>
                <option value="Avancé">Avancé</option>
              </select>
            </div>

            {/* Filtre Type */}
            <div className="filter-group">
              <label className="filter-label">Type de contenu</label>
              <select 
                className="filter-select"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
              >
                <option value="Tous">Tous les types</option>
                <option value="Vidéo">Vidéo</option>
                <option value="PDF">Documents PDF</option>
                <option value="Audio">Audio</option>
              </select>
            </div>

            {/* Filtre Gratuit */}
            <div className="filter-group checkbox-group">
              <label className="checkbox-label">
                <input 
                  type="checkbox"
                  checked={showFreeOnly}
                  onChange={(e) => setShowFreeOnly(e.target.checked)}
                />
                <span>Formations gratuites uniquement</span>
              </label>
            </div>

          </div>
        </div>
      </section>

      {/* --- Section Liste des Formations --- */}
      <section className="formations-list-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              {filteredFormations.length} Formation{filteredFormations.length > 1 ? 's' : ''} disponible{filteredFormations.length > 1 ? 's' : ''}
            </h2>
          </div>

          <div className="formations-grid">
            {filteredFormations.map(formation => (
              <div key={formation.id} className="formation-card">
                
                {/* Thumbnail */}
                <div className="formation-thumbnail">
                  <img src={formation.thumbnail} alt={formation.title} />
                  <span className={`price-badge ${formation.isFree ? 'free' : 'paid'}`}>
                    {formation.price}
                  </span>
                  <span className="type-badge">{formation.type}</span>
                </div>

                {/* Contenu */}
                <div className="formation-content">
                  
                  {/* En-tête */}
                  <div className="formation-header">
                    <span className="formation-category">{formation.category}</span>
                    <span className="formation-language">🌍 {formation.language}</span>
                  </div>

                  {/* Titre */}
                  <h3 className="formation-title">{formation.title}</h3>

                  {/* Description */}
                  <p className="formation-description">{formation.description}</p>

                  {/* Instructeur */}
                  <div className="formation-instructor">
                    <span className="instructor-icon">👨‍🏫</span>
                    <span className="instructor-name">{formation.instructor}</span>
                  </div>

                  {/* Méta informations */}
                  <div className="formation-meta">
                    <span className="meta-item">
                      ⭐ {formation.rating}
                    </span>
                    <span className="meta-item">
                      👥 {formation.students}
                    </span>
                    <span className="meta-item">
                      ⏱️ {formation.duration}
                    </span>
                    <span className="meta-item">
                      📚 {formation.modules} modules
                    </span>
                  </div>

                  {/* Bouton d'action */}
                  <Link 
                    to={`/formation/${formation.id}`} 
                    className={`formation-cta-button ${formation.isFree ? 'free-btn' : 'paid-btn'}`}
                  >
                    {formation.isFree ? 'Commencer Gratuitement' : 'Acheter la Formation'}
                  </Link>

                </div>
              </div>
            ))}
          </div>

          {/* Message si aucun résultat */}
          {filteredFormations.length === 0 && (
            <div className="no-results">
              <p>Aucune formation ne correspond à vos critères de recherche.</p>
              <button 
                className="reset-filters-btn"
                onClick={() => {
                  setSelectedCategory('Tous');
                  setSelectedType('Tous');
                  setShowFreeOnly(false);
                }}
              >
                Réinitialiser les filtres
              </button>
            </div>
          )}

        </div>
      </section>

      {/* --- Section Avantages --- */}
      <section className="benefits-section">
        <div className="container">
          <h2 className="section-title">Pourquoi choisir nos formations ?</h2>
          <div className="benefits-grid">
            
            <div className="benefit-card">
              <div className="benefit-icon">🎥</div>
              <h3>Contenu Multimédia</h3>
              <p>Vidéos HD, documents PDF, fichiers audio et quiz interactifs pour un apprentissage optimal.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">🌍</div>
              <h3>Multilingue</h3>
              <p>Formations disponibles en français, wolof, anglais et autres langues locales.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">📱</div>
              <h3>Accessible Partout</h3>
              <p>Apprenez à votre rythme, sur mobile, tablette ou ordinateur, même hors ligne.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">🎓</div>
              <h3>Certification</h3>
              <p>Obtenez un certificat reconnu après avoir complété chaque formation avec succès.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">👨‍🌾</div>
              <h3>Experts Locaux</h3>
              <p>Formateurs sénégalais expérimentés qui connaissent les réalités du terrain.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">💰</div>
              <h3>Prix Accessibles</h3>
              <p>De nombreuses formations gratuites et des prix abordables pour les formations premium.</p>
            </div>

          </div>
        </div>
      </section>

      {/* --- Section CTA Final --- */}
      <section className="formation-cta-section">
        <div className="container">
          <h2 className="section-title-light">Prêt à développer vos compétences ?</h2>
          <p className="cta-text">
            Rejoignez des milliers d'agriculteurs qui ont transformé leurs pratiques grâce à nos formations.
          </p>
          <div className="cta-buttons">
            <Link to="/inscription" className="cta-button primary large">Créer un Compte Gratuit</Link>
            <Link to="/contact" className="cta-button secondary-outline large">Nous Contacter</Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default FormationPage;