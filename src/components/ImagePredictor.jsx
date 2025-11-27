import React, { useState } from 'react';
import axios from 'axios';

function ImagePredictor() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      setPreview(URL.createObjectURL(file));
      setResult(null);
      setError(null);
    }
  };

  const handleSubmit = async () => {
    if (!selectedImage) return;

    setLoading(true);
    setError(null);
    
    const formData = new FormData();
    formData.append('image', selectedImage);

    try {
      const response = await axios.post('http://localhost:5000/predict', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      console.log('Réponse du serveur:', response.data);
      setResult(response.data);
    } catch (error) {
      console.error('Erreur:', error);
      setError(error.response?.data?.error || 'Erreur lors de la prédiction');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      padding: '20px', 
      maxWidth: '1000px', 
      margin: '0 auto',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ textAlign: 'center', color: '#2c3e50', marginBottom: '30px' }}>
        🌱 Diagnostic & Traitement des Maladies des Plantes
      </h1>
      
      <div style={{
        border: '2px dashed #3498db',
        borderRadius: '10px',
        padding: '20px',
        textAlign: 'center',
        marginBottom: '20px',
        backgroundColor: '#f8f9fa'
      }}>
        <input 
          type="file" 
          accept="image/*" 
          onChange={handleImageChange}
          style={{
            padding: '10px',
            marginBottom: '10px'
          }}
        />
      </div>
      
      {preview && (
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <img 
            src={preview} 
            alt="Preview" 
            style={{ 
              maxWidth: '100%', 
              maxHeight: '400px',
              borderRadius: '10px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}
          />
          <br />
          <button 
            onClick={handleSubmit} 
            disabled={loading}
            style={{
              marginTop: '20px',
              padding: '12px 30px',
              backgroundColor: loading ? '#95a5a6' : '#27ae60',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              fontSize: '16px',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontWeight: 'bold'
            }}
          >
            {loading ? '⏳ Analyse en cours...' : '🔍 Analyser l\'image'}
          </button>
        </div>
      )}
      
      {error && (
        <div style={{
          backgroundColor: '#e74c3c',
          color: 'white',
          padding: '15px',
          borderRadius: '5px',
          marginTop: '20px'
        }}>
          <strong>❌ Erreur :</strong> {error}
        </div>
      )}
      
      {result && result.traitement && (
        <div>
          {/* DIAGNOSTIC */}
          <div style={{
            marginTop: '20px',
            padding: '20px',
            backgroundColor: result.malade ? '#ffebee' : '#e8f5e9',
            borderRadius: '10px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            borderLeft: `5px solid ${result.malade ? '#c62828' : '#2e7d32'}`
          }}>
            <h2 style={{ 
              color: result.malade ? '#c62828' : '#2e7d32',
              marginTop: 0,
              fontSize: '24px'
            }}>
              {result.malade ? '⚠️ Plante Malade' : '✅ Plante Saine'}
            </h2>
            
            <div style={{ fontSize: '16px', lineHeight: '1.8' }}>
              <p><strong>Diagnostic :</strong> {result.traitement.nom_maladie}</p>
              <p><strong>Confiance :</strong> {(result.confiance * 100).toFixed(2)}%</p>
              <p><strong>Gravité :</strong> 
                <span style={{
                  padding: '3px 10px',
                  borderRadius: '3px',
                  marginLeft: '10px',
                  backgroundColor: result.traitement.urgence ? '#ff6b6b' : '#51cf66',
                  color: 'white',
                  fontWeight: 'bold'
                }}>
                  {result.traitement.gravite}
                </span>
              </p>
            </div>

            {result.traitement.alert && (
              <div style={{
                marginTop: '15px',
                padding: '15px',
                backgroundColor: '#fff3cd',
                border: '2px solid #ff6b6b',
                borderRadius: '5px',
                fontWeight: 'bold',
                fontSize: '18px',
                color: '#721c24'
              }}>
                {result.traitement.alert}
              </div>
            )}
            
            <p style={{ marginTop: '15px', fontStyle: 'italic' }}>
              {result.traitement.description}
            </p>
          </div>

          {/* SYMPTÔMES */}
          {result.traitement.symptomes && result.traitement.symptomes.length > 0 && (
            <div style={{
              marginTop: '20px',
              padding: '20px',
              backgroundColor: '#fff',
              borderRadius: '10px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}>
              <h3 style={{ color: '#e67e22', marginTop: 0 }}>🔍 Symptômes</h3>
              <ul style={{ lineHeight: '1.8' }}>
                {result.traitement.symptomes.map((symptom, idx) => (
                  <li key={idx}>{symptom}</li>
                ))}
              </ul>
            </div>
          )}

          {/* CAUSES */}
          {result.traitement.causes && result.traitement.causes.length > 0 && (
            <div style={{
              marginTop: '20px',
              padding: '20px',
              backgroundColor: '#fff',
              borderRadius: '10px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}>
              <h3 style={{ color: '#9b59b6', marginTop: 0 }}>🦠 Causes</h3>
              <ul style={{ lineHeight: '1.8' }}>
                {result.traitement.causes.map((cause, idx) => (
                  <li key={idx}>{cause}</li>
                ))}
              </ul>
            </div>
          )}

          {/* TRAITEMENTS */}
          {result.traitement.traitements && result.traitement.traitements.length > 0 && (
            <div style={{
              marginTop: '20px',
              padding: '20px',
              backgroundColor: '#fff',
              borderRadius: '10px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}>
              <h3 style={{ color: '#27ae60', marginTop: 0 }}>💊 Traitements Recommandés</h3>
              {result.traitement.traitements.map((treatment, idx) => (
                <div key={idx} style={{
                  marginBottom: '15px',
                  padding: '15px',
                  backgroundColor: treatment.priorite === 'CRITIQUE' ? '#ffe5e5' : '#f8f9fa',
                  borderLeft: `4px solid ${
                    treatment.priorite === 'CRITIQUE' ? '#e74c3c' :
                    treatment.priorite === 'Haute' ? '#e67e22' : '#3498db'
                  }`,
                  borderRadius: '5px'
                }}>
                  <p style={{ margin: 0 }}>
                    <strong style={{ color: '#2c3e50' }}>
                      {treatment.type}
                      {treatment.priorite && (
                        <span style={{
                          marginLeft: '10px',
                          padding: '2px 8px',
                          borderRadius: '3px',
                          fontSize: '12px',
                          backgroundColor: treatment.priorite === 'CRITIQUE' ? '#e74c3c' : '#3498db',
                          color: 'white'
                        }}>
                          {treatment.priorite}
                        </span>
                      )}
                    </strong>
                  </p>
                  <p style={{ margin: '10px 0 0 0' }}>{treatment.methode}</p>
                  {treatment.details && (
                    <p style={{ margin: '5px 0 0 0', fontSize: '14px', color: '#7f8c8d' }}>
                      ℹ️ {treatment.details}
                    </p>
                  )}
                  {treatment.frequence && (
                    <p style={{ margin: '5px 0 0 0', fontSize: '14px', color: '#7f8c8d' }}>
                      📅 Fréquence : {treatment.frequence}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* PRÉVENTION */}
          {result.traitement.prevention && result.traitement.prevention.length > 0 && (
            <div style={{
              marginTop: '20px',
              padding: '20px',
              backgroundColor: '#fff',
              borderRadius: '10px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}>
              <h3 style={{ color: '#3498db', marginTop: 0 }}>🛡️ Prévention</h3>
              <ul style={{ lineHeight: '1.8' }}>
                {result.traitement.prevention.map((tip, idx) => (
                  <li key={idx}>{tip}</li>
                ))}
              </ul>
            </div>
          )}

          {/* TOP 3 PRÉDICTIONS */}
          <details style={{ marginTop: '20px' }}>
            <summary style={{ 
              cursor: 'pointer', 
              fontWeight: 'bold',
              padding: '10px',
              backgroundColor: '#ecf0f1',
              borderRadius: '5px'
            }}>
              📊 Voir les 3 diagnostics les plus probables
            </summary>
            <div style={{
              marginTop: '10px',
              padding: '15px',
              backgroundColor: '#fff',
              borderRadius: '5px',
              border: '1px solid #ecf0f1'
            }}>
              {result.top_3.map((item, idx) => (
                <div key={idx} style={{
                  padding: '10px',
                  marginBottom: '10px',
                  backgroundColor: idx === 0 ? '#e8f5e9' : '#f8f9fa',
                  borderRadius: '5px',
                  borderLeft: `3px solid ${idx === 0 ? '#27ae60' : '#95a5a6'}`
                }}>
                  <span style={{ fontWeight: 'bold' }}>
                    {idx + 1}. {item.classe.replace(/_/g, ' ')}
                  </span>
                  <span style={{ 
                    float: 'right',
                    color: idx === 0 ? '#27ae60' : '#7f8c8d',
                    fontWeight: 'bold'
                  }}>
                    {(item.probabilite * 100).toFixed(2)}%
                  </span>
                </div>
              ))}
            </div>
          </details>
        </div>
      )}
    </div>
  );
}

export default ImagePredictor;