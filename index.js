// Import Express
const express = require('express');
const app = express();

// Server port
const PORT = 8080;

// Sample Data
const movies = [
  { id: 1, title: "Inception", genre: "Sci-Fi", year: 2010 },
  { id: 2, title: "Avengers: Endgame", genre: "Action", year: 2019 },
  { id: 3, title: "Interstellar", genre: "Sci-Fi", year: 2014 },
  { id: 4, title: "Tenet", genre: "Thriller", year: 2020 },
];

// 1️⃣ GET /movies → Return all movies
app.get('/movies', (req, res) => {
  res.json(movies);
});

// 2️⃣ GET /movies/:id → Return movie details by ID
app.get('/movies/:id', (req, res) => {
  const movieId = parseInt(req.params.id);
  const movie = movies.find(m => m.id === movieId);

  if (!movie) {
    return res.status(404).json({ message: "Movie not found" });
  }

  res.json(movie);
});

// 3️⃣ GET /movies/genre/:type → Return all movies of a specific genre
app.get('/movies/genre/:type', (req, res) => {
  const genreType = req.params.type.toLowerCase();
  const filteredMovies = movies.filter(
    m => m.genre.toLowerCase() === genreType
  );

  if (filteredMovies.length === 0) {
    return res.status(404).json({ message: "No movies found for this genre" });
  }

  res.json(filteredMovies);
});

// 4️⃣ GET /movies/search?year=2020 → Return all movies released in a given year
app.get('/movies/search', (req, res) => {
  const year = parseInt(req.query.year);

  if (!year) {
    return res.status(400).json({ message: "Please provide a valid year query" });
  }

  const filteredMovies = movies.filter(m => m.year === year);

  if (filteredMovies.length === 0) {
    return res.status(404).json({ message: "No movies found for this year" });
  }

  res.json(filteredMovies);
});

// Start the server
app.listen(PORT, () => {
  console.log(`🎬 Movie API is running on http://localhost:${PORT}`);
});
