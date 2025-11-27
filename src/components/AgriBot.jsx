import React, { useState } from 'react';

// Import de la base de connaissances
import { findBestAnswer } from '../data/KnowledgeBase';

const AgriBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { 
      type: 'bot', 
      text: "👋 Bonjour ! Je suis AgriBot, votre assistant IA.\n\nJe peux répondre à vos questions sur :\n💰 Investissement\n🌱 Projets agricoles\n🎓 Formations\n\nComment puis-je vous aider ?" 
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    // Ajouter message utilisateur
    const userMessage = { type: 'user', text: inputValue };
    setMessages(prev => [...prev, userMessage]);
    
    const userQuestion = inputValue;
    setInputValue('');
    setIsTyping(true);

    // Simuler délai de réponse IA (réaliste)
    setTimeout(() => {
      const botResponse = findBestAnswer(userQuestion);
      setMessages(prev => [...prev, { type: 'bot', text: botResponse }]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Suggestions rapides
  const quickSuggestions = [
    "💰 Comment investir ?",
    "🌱 Créer un projet",
    "🎓 Formations gratuites",
    "🔒 C'est sécurisé ?"
  ];

  const handleSuggestionClick = (suggestion) => {
    setInputValue(suggestion);
    setTimeout(() => handleSendMessage(), 100);
  };

  return (
    <div style={styles.container}>
      
      {/* Bouton flottant */}
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)} 
          style={styles.floatingButton}
        >
          <span style={styles.robotIcon}>🤖</span>
          <span style={styles.aiLabel}>AgriBot IA</span>
        </button>
      )}

      {/* Fenêtre chatbot */}
      {isOpen && (
        <div style={styles.chatWindow}>
          
          {/* Header */}
          <div style={styles.chatHeader}>
            <div style={styles.headerLeft}>
              <span style={styles.robotIconLarge}>🤖</span>
              <div>
                <div style={styles.headerTitle}>AgriBot</div>
                <div style={styles.headerSubtitle}>⚡ Intelligence Artificielle</div>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)} 
              style={styles.closeButton}
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div style={styles.messagesContainer}>
            {messages.map((message, index) => (
              <div 
                key={index} 
                style={{
                  ...styles.messageWrapper,
                  justifyContent: message.type === 'user' ? 'flex-end' : 'flex-start'
                }}
              >
                {message.type === 'bot' && (
                  <span style={styles.messageAvatar}>🤖</span>
                )}
                <div 
                  style={{
                    ...styles.messageBubble,
                    ...(message.type === 'user' ? styles.userBubble : styles.botBubble)
                  }}
                >
                  {message.text}
                </div>
              </div>
            ))}
            
            {/* Animation typing */}
            {isTyping && (
              <div style={styles.messageWrapper}>
                <span style={styles.messageAvatar}>🤖</span>
                <div style={{...styles.messageBubble, ...styles.botBubble}}>
                  <div style={styles.typingIndicator}>
                    <span style={styles.typingDot}></span>
                    <span style={{...styles.typingDot, animationDelay: '0.2s'}}></span>
                    <span style={{...styles.typingDot, animationDelay: '0.4s'}}></span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Suggestions (affiché au début) */}
          {messages.length === 1 && (
            <div style={styles.suggestionsContainer}>
              <div style={styles.suggestionsLabel}>💡 Questions fréquentes :</div>
              {quickSuggestions.map((suggestion, index) => (
                <button 
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion)}
                  style={styles.suggestionButton}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div style={styles.inputContainer}>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Posez votre question..."
              style={styles.input}
            />
            <button 
              onClick={handleSendMessage}
              style={{
                ...styles.sendButton,
                opacity: inputValue.trim() ? 1 : 0.5
              }}
              disabled={!inputValue.trim()}
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Styles
const styles = {
  container: {
    position: 'fixed',
    bottom: '20px',
    right: '20px',
    zIndex: 9999,
    fontFamily: "'Poppins', sans-serif"
  },
  floatingButton: {
    width: '160px',
    height: '60px',
    borderRadius: '30px',
    background: 'linear-gradient(135deg, #2C5F2D 0%, #97BC62 100%)',
    border: 'none',
    color: 'white',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    boxShadow: '0 8px 24px rgba(44, 95, 45, 0.4)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    transition: 'all 0.3s ease',
    animation: 'pulse 2s infinite'
  },
  robotIcon: {
    fontSize: '24px'
  },
  aiLabel: {
    fontSize: '15px'
  },
  chatWindow: {
    width: '380px',
    height: '600px',
    backgroundColor: '#fff',
    borderRadius: '16px',
    boxShadow: '0 12px 40px rgba(0,0,0,0.2)',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden'
  },
  chatHeader: {
    background: 'linear-gradient(135deg, #2C5F2D 0%, #97BC62 100%)',
    color: 'white',
    padding: '16px 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  robotIconLarge: {
    fontSize: '32px'
  },
  headerTitle: {
    fontSize: '18px',
    fontWeight: '700'
  },
  headerSubtitle: {
    fontSize: '12px',
    opacity: 0.9
  },
  closeButton: {
    background: 'transparent',
    border: 'none',
    color: 'white',
    fontSize: '24px',
    cursor: 'pointer',
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  messagesContainer: {
    flex: 1,
    overflowY: 'auto',
    padding: '20px',
    backgroundColor: '#f8f9fa',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  messageWrapper: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '8px'
  },
  messageAvatar: {
    fontSize: '24px',
    flexShrink: 0
  },
  messageBubble: {
    maxWidth: '75%',
    padding: '12px 16px',
    borderRadius: '12px',
    fontSize: '14px',
    lineHeight: '1.5',
    whiteSpace: 'pre-line'
  },
  botBubble: {
    backgroundColor: '#fff',
    color: '#343a40',
    borderBottomLeftRadius: '4px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
  },
  userBubble: {
    backgroundColor: '#2C5F2D',
    color: 'white',
    borderBottomRightRadius: '4px'
  },
  typingIndicator: {
    display: 'flex',
    gap: '4px',
    padding: '4px 0'
  },
  typingDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    backgroundColor: '#97BC62',
    animation: 'bounce 1.4s infinite ease-in-out both',
    display: 'inline-block'
  },
  suggestionsContainer: {
    padding: '12px 20px',
    backgroundColor: '#fff',
    borderTop: '1px solid #e9ecef'
  },
  suggestionsLabel: {
    fontSize: '12px',
    color: '#6c757d',
    marginBottom: '8px',
    fontWeight: '600'
  },
  suggestionButton: {
    display: 'block',
    width: '100%',
    padding: '10px 12px',
    margin: '6px 0',
    backgroundColor: '#f8f9fa',
    border: '1px solid #dee2e6',
    borderRadius: '8px',
    fontSize: '13px',
    color: '#2C5F2D',
    cursor: 'pointer',
    textAlign: 'left',
    transition: 'all 0.2s',
    fontWeight: '500'
  },
  inputContainer: {
    padding: '16px 20px',
    backgroundColor: '#fff',
    borderTop: '1px solid #e9ecef',
    display: 'flex',
    gap: '10px'
  },
  input: {
    flex: 1,
    padding: '12px 16px',
    border: '2px solid #e9ecef',
    borderRadius: '24px',
    fontSize: '14px',
    outline: 'none',
    fontFamily: "'Poppins', sans-serif"
  },
  sendButton: {
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    backgroundColor: '#2C5F2D',
    color: 'white',
    border: 'none',
    fontSize: '20px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s'
  }
};

// Ajout des animations CSS
const styleSheet = document.createElement("style");
styleSheet.textContent = `
  @keyframes pulse {
    0%, 100% { 
      box-shadow: 0 8px 24px rgba(44, 95, 45, 0.4);
      transform: scale(1);
    }
    50% { 
      box-shadow: 0 8px 32px rgba(44, 95, 45, 0.6);
      transform: scale(1.02);
    }
  }
  
  @keyframes bounce {
    0%, 80%, 100% { 
      transform: scale(0);
      opacity: 0.5;
    }
    40% { 
      transform: scale(1);
      opacity: 1;
    }
  }
  
  /* Scrollbar personnalisée */
  .messagesContainer::-webkit-scrollbar {
    width: 6px;
  }
  
  .messagesContainer::-webkit-scrollbar-track {
    background: #f1f1f1;
  }
  
  .messagesContainer::-webkit-scrollbar-thumb {
    background: #2C5F2D;
    border-radius: 3px;
  }
  
  /* Hover effects */
  button:hover {
    transform: translateY(-2px);
  }
  
  .suggestionButton:hover {
    background-color: #e9ecef !important;
    border-color: #2C5F2D !important;
    transform: translateX(3px) !important;
  }
  
  .sendButton:hover {
    background-color: #1e4620 !important;
  }
  
  .closeButton:hover {
    background-color: rgba(255,255,255,0.2) !important;
  }
  
  /* Responsive */
  @media (max-width: 768px) {
    .chatWindow {
      width: calc(100vw - 20px) !important;
      height: calc(100vh - 100px) !important;
      max-width: 400px !important;
    }
  }
`;
document.head.appendChild(styleSheet);

export default AgriBot;