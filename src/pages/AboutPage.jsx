import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/AboutPage.css';

const AboutPage = () => {
  const [activeTab, setActiveTab] = useState('investisseur');

  return (
    <div className="about-page-container">
      
      {/* --- Section Hero À Propos --- */}
      <section className="about-hero-section">
        <div className="about-hero-overlay"></div>
        <div className="about-hero-content">
          <h1 className="about-hero-title">À Propos d'AgriConnect</h1>
          <p className="about-hero-subtitle">Nous connectons l'innovation agricole avec le capital pour transformer le Sénégal</p>
        </div>
      </section>

      {/* --- Section Notre Mission --- */}
      <section className="mission-section">
        <div className="container">
          <h2 className="section-title">Notre Mission</h2>
          <div className="mission-content">
            <div className="mission-text">
              <p className="lead-text">
                AgriConnect est née d'une vision simple mais ambitieuse : <strong>démocratiser l'accès au financement agricole</strong> tout en offrant aux investisseurs des opportunités d'impact réel et mesurable.
              </p>
              <p>
                Nous croyons que l'agriculture sénégalaise regorge de talents et de projets prometteurs qui ne demandent qu'à être soutenus. Notre plateforme crée ce pont entre ceux qui ont des idées et ceux qui ont les moyens de les concrétiser.
              </p>
              <p>
                Chaque projet financé via AgriConnect contribue à la souveraineté alimentaire, à la création d'emplois et au développement durable du Sénégal.
              </p>
            </div>
            <div className="mission-stats">
              <div className="stat-box">
                <span className="stat-number">2,450+</span>
                <span className="stat-label">Agriculteurs soutenus</span>
              </div>
              <div className="stat-box">
                <span className="stat-number">127</span>
                <span className="stat-label">Projets financés</span>
              </div>
              <div className="stat-box">
                <span className="stat-number">2.4M€</span>
                <span className="stat-label">Capital déployé</span>
              </div>
              <div className="stat-box">
                <span className="stat-number">18%</span>
                <span className="stat-label">ROI moyen</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Section Nos Valeurs --- */}
      <section className="values-section">
        <div className="container">
          <h2 className="section-title">Nos Valeurs</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h3>Transparence</h3>
              <p>Chaque euro investi est tracé. Vous savez exactement où va votre argent et comment il est utilisé.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🌱</div>
              <h3>Impact Durable</h3>
              <p>Nous privilégions les projets qui respectent l'environnement et créent de la valeur à long terme.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">⚖️</div>
              <h3>Équité</h3>
              <p>Tous les agriculteurs méritent une chance. Nous évaluons les projets sur leur mérite, pas sur les relations.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🔒</div>
              <h3>Sécurité</h3>
              <p>Protection des données, transactions sécurisées et processus de vérification rigoureux.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">📈</div>
              <h3>Performance</h3>
              <p>Nous sélectionnons des projets rentables qui génèrent des retours attractifs pour nos investisseurs.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">💡</div>
              <h3>Innovation</h3>
              <p>Nous encourageons les pratiques agricoles modernes et l'adoption de technologies durables.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- Section Droits et Devoirs (Onglets) --- */}
      <section className="rights-duties-section">
        <div className="container">
          <h2 className="section-title">Droits et Devoirs</h2>
          <p className="section-subtitle">Comprendre vos droits et responsabilités sur AgriConnect</p>
          
          {/* Onglets de navigation */}
          <div className="tabs-navigation">
            <button 
              className={`tab-button ${activeTab === 'investisseur' ? 'active' : ''}`}
              onClick={() => setActiveTab('investisseur')}
            >
              👨‍💼 Investisseurs
            </button>
            <button 
              className={`tab-button ${activeTab === 'porteur' ? 'active' : ''}`}
              onClick={() => setActiveTab('porteur')}
            >
              🌾 Porteurs de Projets
            </button>
          </div>

          {/* Contenu des onglets */}
          <div className="tabs-content">
            
            {/* ONGLET INVESTISSEURS */}
            {activeTab === 'investisseur' && (
              <div className="tab-panel active">
                <div className="rights-duties-grid">
                  
                  {/* DROITS INVESTISSEURS */}
                  <div className="rights-column">
                    <h3 className="column-title">✅ Vos Droits</h3>
                    <ul className="rights-list">
                      <li>
                        <strong>Information transparente</strong>
                        <p>Accès complet aux détails du projet, budget, planning et risques avant d'investir.</p>
                      </li>
                      <li>
                        <strong>Suivi en temps réel</strong>
                        <p>Dashboard personnel pour suivre l'évolution de vos investissements et recevoir des rapports réguliers.</p>
                      </li>
                      <li>
                        <strong>Retour sur investissement</strong>
                        <p>Perception des retours financiers selon les termes convenus dans le contrat de financement.</p>
                      </li>
                      <li>
                        <strong>Protection des données</strong>
                        <p>Vos informations personnelles et bancaires sont cryptées et protégées selon les normes RGPD.</p>
                      </li>
                      <li>
                        <strong>Diversification libre</strong>
                        <p>Possibilité d'investir dans plusieurs projets simultanément pour répartir les risques.</p>
                      </li>
                      <li>
                        <strong>Communication directe</strong>
                        <p>Droit de poser des questions aux porteurs de projets via notre messagerie sécurisée.</p>
                      </li>
                      <li>
                        <strong>Résiliation anticipée</strong>
                        <p>Dans certains cas définis, possibilité de revendre votre participation à un autre investisseur.</p>
                      </li>
                      <li>
                        <strong>Recours en cas de litige</strong>
                        <p>Accès à notre service de médiation et aux voies légales en cas de désaccord majeur.</p>
                      </li>
                    </ul>
                  </div>

                  {/* DEVOIRS INVESTISSEURS */}
                  <div className="duties-column">
                    <h3 className="column-title">⚠️ Vos Devoirs</h3>
                    <ul className="duties-list">
                      <li>
                        <strong>Évaluation des risques</strong>
                        <p>Lire attentivement la documentation du projet et comprendre que tout investissement comporte des risques.</p>
                      </li>
                      <li>
                        <strong>Investissement responsable</strong>
                        <p>N'investir que des montants que vous pouvez vous permettre de perdre sans compromettre votre situation financière.</p>
                      </li>
                      <li>
                        <strong>Respect des engagements</strong>
                        <p>Honorer les montants promis selon le calendrier de paiement établi lors de votre engagement.</p>
                      </li>
                      <li>
                        <strong>Communication constructive</strong>
                        <p>Interagir de manière respectueuse et professionnelle avec les porteurs de projets et l'équipe AgriConnect.</p>
                      </li>
                      <li>
                        <strong>Confidentialité</strong>
                        <p>Ne pas divulguer d'informations sensibles ou exclusives sur les projets en dehors de la plateforme.</p>
                      </li>
                      <li>
                        <strong>Vérification d'identité</strong>
                        <p>Fournir des documents valides pour la vérification KYC (Know Your Customer) obligatoire.</p>
                      </li>
                      <li>
                        <strong>Déclaration fiscale</strong>
                        <p>Déclarer vos revenus d'investissement aux autorités fiscales conformément à la législation en vigueur.</p>
                      </li>
                      <li>
                        <strong>Patience et compréhension</strong>
                        <p>Accepter que l'agriculture implique des cycles et que les retours peuvent varier selon les conditions climatiques.</p>
                      </li>
                    </ul>
                  </div>

                </div>

                {/* Avertissement investisseurs */}
                <div className="warning-box">
                  <h4>⚠️ Avertissement Important</h4>
                  <p>
                    Investir dans des projets agricoles comporte des risques inhérents (climat, marché, exécution). 
                    Les performances passées ne garantissent pas les résultats futurs. AgriConnect ne garantit aucun rendement. 
                    Nous recommandons de diversifier vos investissements et de ne jamais investir plus que ce que vous pouvez vous permettre de perdre.
                  </p>
                </div>
              </div>
            )}

            {/* ONGLET PORTEURS DE PROJETS */}
            {activeTab === 'porteur' && (
              <div className="tab-panel active">
                <div className="rights-duties-grid">
                  
                  {/* DROITS PORTEURS */}
                  <div className="rights-column">
                    <h3 className="column-title">✅ Vos Droits</h3>
                    <ul className="rights-list">
                      <li>
                        <strong>Accès au financement</strong>
                        <p>Possibilité de présenter votre projet à une large communauté d'investisseurs potentiels.</p>
                      </li>
                      <li>
                        <strong>Accompagnement personnalisé</strong>
                        <p>Support de notre équipe pour structurer votre projet, créer votre dossier et optimiser votre campagne.</p>
                      </li>
                      <li>
                        <strong>Visibilité maximale</strong>
                        <p>Votre projet est mis en avant sur notre plateforme, réseaux sociaux et newsletters.</p>
                      </li>
                      <li>
                        <strong>Flexibilité de financement</strong>
                        <p>Choix entre financement "tout ou rien" ou "tout ce qui est collecté", selon votre stratégie.</p>
                      </li>
                      <li>
                        <strong>Conservation de propriété</strong>
                        <p>Vous restez propriétaire de votre exploitation et de votre projet. Les investisseurs sont des prêteurs ou partenaires.</p>
                      </li>
                      <li>
                        <strong>Protection intellectuelle</strong>
                        <p>Vos innovations, techniques et savoir-faire restent votre propriété exclusive.</p>
                      </li>
                      <li>
                        <strong>Prolongation de campagne</strong>
                        <p>Possibilité d'étendre la durée de votre collecte si vous approchez de votre objectif.</p>
                      </li>
                      <li>
                        <strong>Réseau professionnel</strong>
                        <p>Accès à notre réseau d'experts, fournisseurs et partenaires agricoles pour développer votre activité.</p>
                      </li>
                    </ul>
                  </div>

                  {/* DEVOIRS PORTEURS */}
                  <div className="duties-column">
                    <h3 className="column-title">⚠️ Vos Devoirs</h3>
                    <ul className="duties-list">
                      <li>
                        <strong>Transparence totale</strong>
                        <p>Fournir des informations exactes, complètes et vérifiables sur votre projet, expérience et finances.</p>
                      </li>
                      <li>
                        <strong>Business plan réaliste</strong>
                        <p>Présenter des projections financières crédibles basées sur des données de marché et non sur des estimations optimistes.</p>
                      </li>
                      <li>
                        <strong>Rapports réguliers</strong>
                        <p>Envoyer des mises à jour mensuelles aux investisseurs sur l'avancement du projet (travaux, récoltes, finances).</p>
                      </li>
                      <li>
                        <strong>Utilisation conforme des fonds</strong>
                        <p>Utiliser les fonds collectés uniquement pour les objectifs décrits dans votre projet. Toute modification majeure doit être approuvée.</p>
                      </li>
                      <li>
                        <strong>Remboursement selon termes</strong>
                        <p>Respecter le calendrier de remboursement et les taux de retour convenus avec vos investisseurs.</p>
                      </li>
                      <li>
                        <strong>Communication proactive</strong>
                        <p>Répondre aux questions des investisseurs dans un délai de 72h maximum et les informer immédiatement de tout problème.</p>
                      </li>
                      <li>
                        <strong>Documentation des dépenses</strong>
                        <p>Conserver toutes les factures et reçus pour justifier l'utilisation des fonds en cas de contrôle.</p>
                      </li>
                      <li>
                        <strong>Respect des normes</strong>
                        <p>Se conformer aux réglementations agricoles, environnementales et sanitaires en vigueur au Sénégal.</p>
                      </li>
                      <li>
                        <strong>Assurance du projet</strong>
                        <p>Souscrire aux assurances nécessaires (récolte, équipement) pour protéger les investissements.</p>
                      </li>
                      <li>
                        <strong>Gestion de crise</strong>
                        <p>En cas de difficulté (sécheresse, maladie des cultures), communiquer immédiatement et proposer un plan d'action.</p>
                      </li>
                    </ul>
                  </div>

                </div>

                {/* Avertissement porteurs */}
                <div className="warning-box success">
                  <h4>💡 Conseil Important</h4>
                  <p>
                    Le succès de votre campagne dépend de la qualité de votre dossier, de votre communication et de votre crédibilité. 
                    Soyez honnête sur les défis, réaliste sur les retours, et transparent dans votre gestion. 
                    Les meilleurs porteurs de projets sont ceux qui construisent une relation de confiance durable avec leurs investisseurs.
                  </p>
                </div>
              </div>
            )}

          </div>
        </div>
      </section>

      {/* --- Section Conditions Générales d'Utilisation --- */}
      <section className="cgu-section">
        <div className="container">
          <h2 className="section-title">Conditions Générales d'Utilisation</h2>
          
          <div className="cgu-content">
            <div className="cgu-block">
              <h3>1. Acceptation des Conditions</h3>
              <p>
                En utilisant la plateforme AgriConnect, vous acceptez sans réserve les présentes Conditions Générales d'Utilisation (CGU). 
                Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser nos services.
              </p>
            </div>

            <div className="cgu-block">
              <h3>2. Inscription et Compte Utilisateur</h3>
              <p>
                <strong>2.1.</strong> Vous devez être majeur (18 ans minimum) pour créer un compte sur AgriConnect.<br/>
                <strong>2.2.</strong> Vous êtes responsable de la confidentialité de vos identifiants de connexion.<br/>
                <strong>2.3.</strong> Vous vous engagez à fournir des informations exactes et à les maintenir à jour.<br/>
                <strong>2.4.</strong> Un seul compte par personne physique ou morale est autorisé.
              </p>
            </div>

            <div className="cgu-block">
              <h3>3. Vérification d'Identité (KYC)</h3>
              <p>
                Conformément à la réglementation anti-blanchiment, AgriConnect effectue une vérification d'identité pour tous les utilisateurs 
                effectuant des transactions financières. Vous devrez fournir une pièce d'identité valide et un justificatif de domicile.
              </p>
            </div>

            <div className="cgu-block">
              <h3>4. Frais et Commissions</h3>
              <p>
                <strong>4.1.</strong> Pour les investisseurs : Aucun frais d'inscription. Frais de transaction de 2% sur les investissements.<br/>
                <strong>4.2.</strong> Pour les porteurs de projets : Frais de 5% sur les fonds collectés en cas de campagne réussie. Pas de frais si objectif non atteint.<br/>
                <strong>4.3.</strong> Les frais de virement bancaire peuvent s'appliquer selon votre banque.
              </p>
            </div>

            <div className="cgu-block">
              <h3>5. Propriété Intellectuelle</h3>
              <p>
                Tous les contenus présents sur AgriConnect (logo, textes, design, code) sont protégés par le droit d'auteur. 
                Toute reproduction non autorisée est interdite. Les porteurs de projets conservent la propriété de leurs contenus mais accordent 
                à AgriConnect une licence d'utilisation pour promouvoir leurs projets.
              </p>
            </div>

            <div className="cgu-block">
              <h3>6. Responsabilité et Garanties</h3>
              <p>
                <strong>6.1.</strong> AgriConnect agit comme intermédiaire entre investisseurs et porteurs de projets. Nous ne sommes pas partie prenante des contrats d'investissement.<br/>
                <strong>6.2.</strong> Nous vérifions les projets mais ne garantissons pas leur succès ni les retours sur investissement.<br/>
                <strong>6.3.</strong> AgriConnect ne peut être tenu responsable des pertes financières liées aux investissements effectués sur la plateforme.<br/>
                <strong>6.4.</strong> Nous nous efforçons d'assurer la disponibilité du service mais ne pouvons garantir une accessibilité 24/7/365.
              </p>
            </div>

            <div className="cgu-block">
              <h3>7. Protection des Données Personnelles</h3>
              <p>
                AgriConnect s'engage à protéger vos données personnelles conformément au RGPD et à la loi sénégalaise sur la protection des données. 
                Consultez notre <Link to="/politique-confidentialite">Politique de Confidentialité</Link> pour plus de détails.
              </p>
            </div>

            <div className="cgu-block">
              <h3>8. Résiliation et Suspension</h3>
              <p>
                AgriConnect se réserve le droit de suspendre ou fermer tout compte en cas de violation des CGU, d'activité frauduleuse, 
                ou de comportement abusif. Vous pouvez fermer votre compte à tout moment depuis vos paramètres, 
                sous réserve du respect de vos engagements en cours.
              </p>
            </div>

            <div className="cgu-block">
              <h3>9. Modification des CGU</h3>
              <p>
                AgriConnect se réserve le droit de modifier les présentes CGU à tout moment. Les utilisateurs seront informés par email 
                30 jours avant l'entrée en vigueur des modifications. La poursuite de l'utilisation de la plateforme vaut acceptation des nouvelles conditions.
              </p>
            </div>

            <div className="cgu-block">
              <h3>10. Droit Applicable et Juridiction</h3>
              <p>
                Les présentes CGU sont régies par le droit sénégalais. En cas de litige, les tribunaux de Dakar seront seuls compétents, 
                après tentative de résolution amiable via notre service de médiation.
              </p>
            </div>
          </div>

          <div className="cgu-footer">
            <p><strong>Dernière mise à jour :</strong> 15 Janvier 2025</p>
            <p><strong>Contact juridique :</strong> legal@agriconnect.sn</p>
          </div>
        </div>
      </section>

      {/* --- Section Contact/Support --- */}
      <section className="contact-cta-section">
        <div className="container">
          <h2 className="section-title-light">Une Question ? Nous Sommes Là</h2>
          <p className="contact-text">
            Notre équipe est disponible pour répondre à toutes vos questions sur vos droits, devoirs et l'utilisation de la plateforme.
          </p>
          <div className="contact-buttons">
            <Link to="/contact" className="cta-button primary large">Nous Contacter</Link>
            <Link to="/faq" className="cta-button secondary-outline large">Consulter la FAQ</Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default AboutPage;