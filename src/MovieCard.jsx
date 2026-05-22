import React from 'react';

function MovieCard(props) {
  const {
    title,
    director,
    year,
    studio,
    posterUrl,
  } = props;

  return (
    <div style={{ border: '1px solid #ccc', padding: '16px', maxWidth: '400px' }}>
      <h2>{title}</h2>
      <img src={posterUrl} alt={`${title} poster`} style={{ width: '100%', height: 'auto' }} />
      <p><strong>Режиссер:</strong> {director}</p>
      <p><strong>Год выпуска:</strong> {year}</p>
      <p><strong>Киностудия:</strong> {studio}</p>
    </div>
  );
}

export default MovieCard;