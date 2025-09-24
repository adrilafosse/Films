import React, { useState } from 'react';
import './App.css';


function App() {
  const [title, setTitle] = useState("");
  const [rating, setRating] = useState(1);

  const addFilm = () => {
    console.log("Titre :", title);
    console.log("Note :", rating);
  };
  return (
    <div className="App">
      <h1>Films</h1>
      <h2>Voulez vous ajouter un nouveaux films à la liste ?</h2>

      <label>Titre du film :</label>
      <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Entrez le titre du film" />

      <label>Note :</label>
      <input type="number" min="1" max="20" value={rating} onChange={(e) => setRating(Number(e.target.value))} />

      <button onClick={addFilm}>Valider</button>

      <h2>Votre listes de films préférés</h2>
    </div>
  );
}

export default App;
