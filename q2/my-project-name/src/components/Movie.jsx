import React from "react";

// Movie component: displays a single movie with an editable title and a Remove button
// Props:
// - movie: { id, title }
// - onTitleChange(id, newTitle): called when user edits the title
// - onRemove(id): called when user clicks Remove
export default function Movie({ movie, onTitleChange, onRemove }) {
  if (!movie) return null;

  return (
    <div style={{ display: "flex", alignItems: "center", marginBottom: 8 }}>
      <input
        type="text"
        value={movie.title}
        onChange={(e) => onTitleChange(movie.id, e.target.value)}
        style={{ flex: 1, marginRight: 8 }}
      />
      <button onClick={() => onRemove(movie.id)}>Remove</button>
    </div>
  );
}
