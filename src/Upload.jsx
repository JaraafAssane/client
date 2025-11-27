import { useState } from "react";

export default function Upload() {
  const [result, setResult] = useState(null);

  const handleImage = async (e) => {
    const file = e.target.files[0];
    
    const formData = new FormData();
    formData.append("image", file);

    const response = await fetch("http://localhost:5000/predict", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    setResult(data);
  };

  return (
    <div>
      <h2>Analyse de plante</h2>

      <input type="file" onChange={handleImage} accept="image/*" />

      {result && (
        <div>
          <h3>Résultat :</h3>
          <p>{result.prediction}</p>
          <p>{result.healthy ? "✅ Sain" : "❌ Malade"}</p>
        </div>
      )}
    </div>
  );
}
