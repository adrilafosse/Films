import React, { useState } from 'react';
import './App.css';


function App() {
  const [title, setTitle] = useState("");
  const [rating, setRating] = useState(1);
  const [films, setFilms] = useState<{ title: string; rating: number }[]>([]);

  const addFilm = () => {
    const film = { title, rating };
    fetch("http://localhost:8080/api/films", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(film),
    })
      .then((data) => {
        console.log("Film ajouté avec succès :", data);
      })
      .catch((error) => {
        console.error("Erreur :", error);
      });
  };

  const displayList = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/films");
      const data = await response.json();
      setFilms(data); // On stocke la liste dans le state
    } catch (error) {
      console.error("Erreur lors de la récupération :", error);
    }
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

      <h2>Voulez-vous récupérer votre listes de films préférés ?</h2>
      <button onClick={displayList}>Afficher</button>
      <ul>
        {films.map((film, index) => (
          <li key={index}>
            {film.title} - {film.rating}/10
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
