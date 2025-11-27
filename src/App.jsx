import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProjetsPage from './pages/ProjetsPage'; // On importe la page des projets
import ProjetDetailPage from './pages/ProjetDetailPage'; // Ajoute cette ligne
import AboutPage from  './pages/AboutPage';
import FormationPage from './pages/FormationPage';
import DashboardInvestisseur from './pages/DashboardInvestisseur';
import DashboardAgriculteur from './pages/DashboardAgriculteur';
import AgriBot from './components/AgriBot';
import ImagePredictor from './components/ImagePredictor';
import './App.css'; // Un fichier CSS pour les styles globaux de l'application

function App() {
  return (
    <div className="App">
       
      <Router>
        <NavBar/>
        <Routes>
          <Route path="/projets" element={<ProjetsPage />} />
          <Route path="/projet/:id" element={<ProjetDetailPage />} />  {/* Décommente et utilise cette route */}
           <Route path="/" element={<HomePage />} />
           <Route path="/about" element={<AboutPage/>}/>
           <Route path="/formation" element={<FormationPage/>}/>
           <Route path="DashboardInvestisseur" element={<DashboardInvestisseur/>}/>
           <Route path="DashboardAgriculteur" element={<DashboardAgriculteur/>}/>
           <Route path="ImagePredictor" element={<ImagePredictor/>}/>
        </Routes>
        <Footer/>
        <AgriBot/>
      </Router>
      
      {/* Par exemple : <Footer /> */}
    </div>
  );
}

export default App;