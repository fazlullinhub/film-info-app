import React from 'react';
import MovieCard from './MovieCard';

function App() {
   const favoriteMovie = {
    title: 'Интерстеллар',
    director: 'Кристофер Нолан',
    year: 2014,
    studio: 'Legendary Pictures',
    posterUrl: 'https://images-na.ssl-images-amazon.com/images/I/91kFCbD4Z0L._RI_.jpg', // пример постера
  };

  return (
     <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Мой любимый фильм</h1>
      <MovieCard {...favoriteMovie} />
    </div>
  );
}

export default App;
