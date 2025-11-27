import React, { useState } from 'react';

// Données d'exemple enrichies
const agriculteurData = {
  projectName: 'Vergers Bio de la Vallée',
  category: 'Arboriculture',
  location: 'Thiès, Sénégal',
  amountSought: 5000000,
  amountRaised: 3250000,
  investorCount: 42,
  daysLeft: 18,
  nextMilestone: "Achat du système d'irrigation",
  milestoneDate: '15 Nov. 2025',
  tasks: [
    { id: 1, text: 'Finaliser le devis pour l\'irrigation', completed: true, priority: 'high' },
    { id: 2, text: 'Contacter le fournisseur de plants', completed: false, priority: 'high' },
    { id: 3, text: 'Préparer le rapport d\'avancement #1', completed: false, priority: 'medium' },
    { id: 4, text: 'Mise à jour photos terrain', completed: true, priority: 'low' },
  ],
  recentInvestors: [
    { name: 'Fatou Ndiaye', amount: 500000, date: '2 jours', avatar: '👩‍💼' },
    { name: 'Mamadou Sow', amount: 1000000, date: '3 jours', avatar: '👨‍💼' },
    { name: 'Awa Diop', amount: 750000, date: '5 jours', avatar: '👩‍🎓' },
    { name: 'Jean-Pierre', amount: 250000, date: '1 semaine', avatar: '👨‍🌾' },
  ],
  messages: [
    { from: 'Fatou N.', preview: 'Quand démarrent les travaux ?', unread: true },
    { from: 'Mamadou S.', preview: 'Merci pour la mise à jour !', unread: false },
  ],
  timeline: [
    { date: '15 Nov', event: 'Achat irrigation', status: 'upcoming' },
    { date: '30 Nov', event: 'Plantation phase 1', status: 'upcoming' },
    { date: '15 Déc', event: 'Premier rapport', status: 'upcoming' },
  ]
};

const DashboardAgriculteur = () => {
  const [tasks, setTasks] = useState(agriculteurData.tasks);
  const [updateText, setUpdateText] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  
  const { 
    projectName, category, location,
    amountSought, amountRaised, investorCount, daysLeft,
    nextMilestone, milestoneDate, recentInvestors, messages, timeline
  } = agriculteurData;

  const percentage = Math.round((amountRaised / amountRaised) * 100);
  const completedTasks = tasks.filter(t => t.completed).length;

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  return (
    <div style={styles.container}>
      
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerTop}>
          <div>
            <h1 style={styles.title}>{projectName}</h1>
            <div style={styles.projectMeta}>
              <span style={styles.badge}>{category}</span>
              <span style={styles.location}>📍 {location}</span>
            </div>
          </div>
          <button style={styles.publishButton}>
            📢 Publier une mise à jour
          </button>
        </div>
      </header>

      {/* KPI Cards - Layout amélioré */}
      <section style={styles.kpiGrid}>
        <div style={{...styles.kpiCard, ...styles.kpiCardPrimary}}>
          <div style={styles.kpiIcon}>💰</div>
          <div style={styles.kpiContent}>
            <div style={styles.kpiLabel}>Fonds Collectés</div>
            <div style={styles.kpiValue}>{(amountRaised / 1000000).toFixed(1)}M</div>
            <div style={styles.kpiSubtext}>sur {(amountSought / 1000000)}M FCFA</div>
            <div style={styles.kpiProgress}>
              <div style={{...styles.kpiProgressBar, width: `${percentage}%`}}></div>
            </div>
          </div>
        </div>

        <div style={styles.kpiCard}>
          <div style={styles.kpiIcon}>👥</div>
          <div style={styles.kpiContent}>
            <div style={styles.kpiLabel}>Investisseurs</div>
            <div style={styles.kpiValue}>{investorCount}</div>
            <div style={styles.kpiSubtext}>+3 cette semaine</div>
          </div>
        </div>

        <div style={styles.kpiCard}>
          <div style={styles.kpiIcon}>⏱️</div>
          <div style={styles.kpiContent}>
            <div style={styles.kpiLabel}>Temps Restant</div>
            <div style={styles.kpiValue}>{daysLeft}j</div>
            <div style={styles.kpiSubtext}>Fin de campagne</div>
          </div>
        </div>

        <div style={styles.kpiCard}>
          <div style={styles.kpiIcon}>✅</div>
          <div style={styles.kpiContent}>
            <div style={styles.kpiLabel}>Tâches</div>
            <div style={styles.kpiValue}>{completedTasks}/{tasks.length}</div>
            <div style={styles.kpiSubtext}>{Math.round(completedTasks/tasks.length*100)}% complété</div>
          </div>
        </div>
      </section>

      {/* Onglets de navigation */}
      <div style={styles.tabs}>
        <button 
          style={activeTab === 'overview' ? {...styles.tab, ...styles.tabActive} : styles.tab}
          onClick={() => setActiveTab('overview')}
        >
          📊 Vue d'ensemble
        </button>
        <button 
          style={activeTab === 'investors' ? {...styles.tab, ...styles.tabActive} : styles.tab}
          onClick={() => setActiveTab('investors')}
        >
          👥 Investisseurs
        </button>
        <button 
          style={activeTab === 'updates' ? {...styles.tab, ...styles.tabActive} : styles.tab}
          onClick={() => setActiveTab('updates')}
        >
          📝 Mises à jour
        </button>
      </div>

      {/* Contenu principal */}
      <div style={styles.mainGrid}>
        
        {/* Colonne principale */}
        <main style={styles.mainColumn}>
          
          {/* Progression détaillée */}
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>📈 Progression du Financement</h3>
            <div style={styles.fundingStats}>
              <div style={styles.fundingStat}>
                <div style={styles.fundingStatValue}>{percentage}%</div>
                <div style={styles.fundingStatLabel}>Financé</div>
              </div>
              <div style={styles.fundingStat}>
                <div style={styles.fundingStatValue}>{investorCount}</div>
                <div style={styles.fundingStatLabel}>Soutiens</div>
              </div>
              <div style={styles.fundingStat}>
                <div style={styles.fundingStatValue}>{(amountRaised/investorCount/1000).toFixed(0)}K</div>
                <div style={styles.fundingStatLabel}>Ticket moyen</div>
              </div>
            </div>
            
            <div style={styles.progressContainer}>
              <div style={styles.progressBar}>
                <div style={{...styles.progressFill, width: `${percentage}%`}}>
                  <span style={styles.progressLabel}>{percentage}%</span>
                </div>
              </div>
            </div>

            <div style={styles.fundingDetails}>
              <div style={styles.fundingDetail}>
                <span>💵 Montant restant</span>
                <strong>{((amountSought - amountRaised) / 1000000).toFixed(1)}M FCFA</strong>
              </div>
              <div style={styles.fundingDetail}>
                <span>📅 Prochaine étape</span>
                <strong>{nextMilestone}</strong>
              </div>
            </div>
          </div>

          {/* Timeline du projet */}
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>🗓️ Calendrier du Projet</h3>
            <div style={styles.timeline}>
              {timeline.map((item, index) => (
                <div key={index} style={styles.timelineItem}>
                  <div style={styles.timelineDot}></div>
                  <div style={styles.timelineContent}>
                    <div style={styles.timelineDate}>{item.date}</div>
                    <div style={styles.timelineEvent}>{item.event}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Publier mise à jour */}
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>✍️ Nouvelle Mise à Jour</h3>
            <textarea 
              style={styles.textarea}
              placeholder="Partagez les dernières nouvelles avec vos investisseurs...&#10;&#10;💡 Astuce : Soyez transparent, ajoutez des photos et restez régulier !"
              value={updateText}
              onChange={(e) => setUpdateText(e.target.value)}
              rows="5"
            />
            <div style={styles.updateActions}>
              <button style={styles.uploadButton}>📷 Ajouter photos</button>
              <button style={styles.publishButtonMain}>Publier la mise à jour</button>
            </div>
          </div>
        </main>

        {/* Sidebar */}
        <aside style={styles.sidebar}>
          
          {/* Messages non lus */}
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>💬 Messages ({messages.filter(m => m.unread).length})</h3>
            <div style={styles.messagesList}>
              {messages.map((msg, index) => (
                <div key={index} style={styles.messageItem}>
                  <div style={styles.messageHeader}>
                    <span style={styles.messageName}>{msg.from}</span>
                    {msg.unread && <span style={styles.unreadBadge}>Nouveau</span>}
                  </div>
                  <div style={styles.messagePreview}>{msg.preview}</div>
                </div>
              ))}
            </div>
            <button style={styles.viewAllButton}>Voir tous les messages</button>
          </div>

          {/* Mes tâches */}
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>✅ Mes Tâches</h3>
            <div style={styles.tasksList}>
              {tasks.map(task => (
                <div 
                  key={task.id} 
                  style={{
                    ...styles.taskItem,
                    ...(task.completed ? styles.taskCompleted : {})
                  }}
                >
                  <input 
                    type="checkbox" 
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    style={styles.checkbox}
                  />
                  <div style={styles.taskContent}>
                    <span style={styles.taskText}>{task.text}</span>
                    <span style={{
                      ...styles.priorityBadge,
                      ...(task.priority === 'high' ? styles.priorityHigh : 
                          task.priority === 'medium' ? styles.priorityMedium : 
                          styles.priorityLow)
                    }}>
                      {task.priority === 'high' ? '🔴 Urgent' : 
                       task.priority === 'medium' ? '🟡 Moyen' : '🟢 Faible'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Investisseurs récents */}
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>👥 Investisseurs Récents</h3>
            <div style={styles.investorsList}>
              {recentInvestors.map((investor, index) => (
                <div key={index} style={styles.investorItem}>
                  <div style={styles.investorAvatar}>{investor.avatar}</div>
                  <div style={styles.investorInfo}>
                    <div style={styles.investorName}>{investor.name}</div>
                    <div style={styles.investorDate}>Il y a {investor.date}</div>
                  </div>
                  <div style={styles.investorAmount}>
                    {(investor.amount / 1000).toFixed(0)}K
                  </div>
                </div>
              ))}
            </div>
            <button style={styles.viewAllButton}>Voir tous les investisseurs</button>
          </div>
        </aside>
      </div>
    </div>
  );
};

// Styles ultra-professionnels
const styles = {
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '30px 20px',
    backgroundColor: '#f5f7fa',
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    minHeight: '100vh'
  },
  header: {
    marginBottom: '30px'
  },
  headerTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: '20px'
  },
  title: {
    fontSize: '2.2rem',
    fontWeight: '700',
    color: '#1a202c',
    margin: '0 0 10px 0'
  },
  projectMeta: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flexWrap: 'wrap'
  },
  badge: {
    padding: '6px 14px',
    backgroundColor: '#2C5F2D',
    color: 'white',
    borderRadius: '20px',
    fontSize: '0.85rem',
    fontWeight: '600'
  },
  location: {
    color: '#64748b',
    fontSize: '0.95rem'
  },
  publishButton: {
    padding: '12px 24px',
    backgroundColor: '#FFD700',
    color: '#1a202c',
    border: 'none',
    borderRadius: '10px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s',
    boxShadow: '0 2px 8px rgba(255,215,0,0.3)'
  },
  kpiGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '20px',
    marginBottom: '30px'
  },
  kpiCard: {
    backgroundColor: 'white',
    borderRadius: '16px',
    padding: '24px',
    display: 'flex',
    gap: '16px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
    transition: 'all 0.3s',
    border: '1px solid #e2e8f0'
  },
  kpiCardPrimary: {
    background: 'linear-gradient(135deg, #2C5F2D 0%, #97BC62 100%)',
    color: 'white'
  },
  kpiIcon: {
    fontSize: '2.5rem',
    lineHeight: '1'
  },
  kpiContent: {
    flex: 1
  },
  kpiLabel: {
    fontSize: '0.85rem',
    opacity: 0.8,
    marginBottom: '6px'
  },
  kpiValue: {
    fontSize: '2rem',
    fontWeight: '700',
    marginBottom: '4px'
  },
  kpiSubtext: {
    fontSize: '0.8rem',
    opacity: 0.7
  },
  kpiProgress: {
    marginTop: '10px',
    height: '4px',
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: '2px',
    overflow: 'hidden'
  },
  kpiProgressBar: {
    height: '100%',
    backgroundColor: '#FFD700',
    borderRadius: '2px',
    transition: 'width 1s ease'
  },
  tabs: {
    display: 'flex',
    gap: '8px',
    marginBottom: '24px',
    borderBottom: '2px solid #e2e8f0',
    flexWrap: 'wrap'
  },
  tab: {
    padding: '12px 20px',
    backgroundColor: 'transparent',
    border: 'none',
    borderBottom: '3px solid transparent',
    fontSize: '0.95rem',
    fontWeight: '600',
    color: '#64748b',
    cursor: 'pointer',
    transition: 'all 0.3s'
  },
  tabActive: {
    color: '#2C5F2D',
    borderBottomColor: '#2C5F2D'
  },
  mainGrid: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '24px'
  },
  mainColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px'
  },
  sidebar: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px'
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '16px',
    padding: '28px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
    border: '1px solid #e2e8f0'
  },
  cardTitle: {
    fontSize: '1.25rem',
    fontWeight: '700',
    color: '#1a202c',
    marginBottom: '20px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  fundingStats: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '16px',
    marginBottom: '24px'
  },
  fundingStat: {
    textAlign: 'center',
    padding: '16px',
    backgroundColor: '#f8fafc',
    borderRadius: '12px'
  },
  fundingStatValue: {
    fontSize: '1.8rem',
    fontWeight: '700',
    color: '#2C5F2D',
    marginBottom: '4px'
  },
  fundingStatLabel: {
    fontSize: '0.85rem',
    color: '#64748b'
  },
  progressContainer: {
    marginBottom: '20px'
  },
  progressBar: {
    height: '32px',
    backgroundColor: '#e2e8f0',
    borderRadius: '16px',
    overflow: 'hidden',
    position: 'relative'
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #2C5F2D 0%, #97BC62 100%)',
    borderRadius: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    padding: '0 16px',
    transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)'
  },
  progressLabel: {
    color: 'white',
    fontWeight: '700',
    fontSize: '0.9rem'
  },
  fundingDetails: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '16px',
    flexWrap: 'wrap'
  },
  fundingDetail: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },
  timeline: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  timelineItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    position: 'relative'
  },
  timelineDot: {
    width: '12px',
    height: '12px',
    backgroundColor: '#2C5F2D',
    borderRadius: '50%',
    flexShrink: 0
  },
  timelineContent: {
    flex: 1
  },
  timelineDate: {
    fontSize: '0.85rem',
    color: '#64748b',
    fontWeight: '600'
  },
  timelineEvent: {
    fontSize: '0.95rem',
    color: '#1a202c',
    marginTop: '4px'
  },
  textarea: {
    width: '100%',
    padding: '16px',
    border: '2px solid #e2e8f0',
    borderRadius: '12px',
    fontSize: '0.95rem',
    fontFamily: 'inherit',
    resize: 'vertical',
    marginBottom: '16px',
    transition: 'border-color 0.3s'
  },
  updateActions: {
    display: 'flex',
    gap: '12px',
    justifyContent: 'flex-end',
    flexWrap: 'wrap'
  },
  uploadButton: {
    padding: '10px 20px',
    backgroundColor: '#f8fafc',
    border: '2px solid #e2e8f0',
    borderRadius: '10px',
    fontSize: '0.9rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s'
  },
  publishButtonMain: {
    padding: '10px 24px',
    backgroundColor: '#2C5F2D',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    fontSize: '0.9rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s'
  },
  messagesList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginBottom: '16px'
  },
  messageItem: {
    padding: '12px',
    backgroundColor: '#f8fafc',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'all 0.3s'
  },
  messageHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '6px'
  },
  messageName: {
    fontWeight: '600',
    fontSize: '0.9rem',
    color: '#1a202c'
  },
  unreadBadge: {
    padding: '2px 8px',
    backgroundColor: '#FFD700',
    color: '#1a202c',
    borderRadius: '10px',
    fontSize: '0.75rem',
    fontWeight: '600'
  },
  messagePreview: {
    fontSize: '0.85rem',
    color: '#64748b'
  },
  viewAllButton: {
    width: '100%',
    padding: '10px',
    backgroundColor: 'transparent',
    border: '2px solid #e2e8f0',
    borderRadius: '10px',
    fontSize: '0.9rem',
    fontWeight: '600',
    color: '#2C5F2D',
    cursor: 'pointer',
    transition: 'all 0.3s'
  },
  tasksList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  taskItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    padding: '12px',
    backgroundColor: '#f8fafc',
    borderRadius: '10px',
    transition: 'all 0.3s'
  },
  taskCompleted: {
    opacity: 0.6
  },
  checkbox: {
    width: '20px',
    height: '20px',
    cursor: 'pointer',
    flexShrink: 0,
    marginTop: '2px'
  },
  taskContent: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },
  taskText: {
    fontSize: '0.9rem',
    color: '#1a202c'
  },
  priorityBadge: {
    display: 'inline-block',
    padding: '2px 8px',
    borderRadius: '6px',
    fontSize: '0.75rem',
    fontWeight: '600',
    width: 'fit-content'
  },
  priorityHigh: {
    backgroundColor: '#fee2e2',
    color: '#dc2626'
  },
  priorityMedium: {
    backgroundColor: '#fef3c7',
    color: '#d97706'
  },
  priorityLow: {
    backgroundColor: '#dcfce7',
    color: '#16a34a'
  },
  investorsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginBottom: '16px'
  },
  investorItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '10px',
    backgroundColor: '#f8fafc',
    borderRadius: '10px'
  },
  investorAvatar: {
    width: '40px',
    height: '40px',
    backgroundColor: '#e2e8f0',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.2rem',
    flexShrink: 0
  },
  investorInfo: {
    flex: 1
  },
  investorName: {
    fontSize: '0.9rem',
    fontWeight: '600',
    color: '#1a202c'
  },
  investorDate: {
    fontSize: '0.75rem',
    color: '#64748b'
  },
  investorAmount: {
    fontSize: '0.95rem',
    fontWeight: '700',
    color: '#2C5F2D',
    backgroundColor: '#dcfce7',
    padding: '6px 12px',
    borderRadius: '8px'
  }
};

export default DashboardAgriculteur;