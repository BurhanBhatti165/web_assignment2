import React, { useState } from "react";
import Movie from "./Movie.jsx";

export default function MovieList() {
  // movies: array of objects { id, title }
  const [movies, setMovies] = useState([
    { id: 1, title: "The Matrix" },
    { id: 2, title: "Inception" },
  ]);
  const [newTitle, setNewTitle] = useState("");

  // Add a new movie (controlled input)
  const handleAddMovie = () => {
    const title = newTitle.trim();
    if (!title) return;
    const newMovie = { id: Date.now() + Math.random(), title };
    // deep copy via spreading to ensure new array reference
    setMovies((prev) => [...prev, newMovie]);
    setNewTitle("");
  };

  // Update the title for a specific movie by id (deep copy via map)
  const handleTitleChange = (id, title) => {
    setMovies((prev) => prev.map((m) => (m.id === id ? { ...m, title } : m)));
  };

  // Remove a movie by id
  const handleRemove = (id) => {
    setMovies((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <div>
      <div style={{ marginBottom: 12 }}>
        <input
          type="text"
          placeholder="New movie title"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleAddMovie();
          }}
          style={{ marginRight: 8 }}
        />
        <button onClick={handleAddMovie}>Add Movie</button>
      </div>

      <div>
        {movies.map((movie) => (
          <Movie
            key={movie.id}
            movie={movie}
            onTitleChange={handleTitleChange}
            onRemove={handleRemove}
          />
        ))}
      </div>
    </div>
  );
}
