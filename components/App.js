function App() {
  return React.createElement(
    'main',
    { className: 'app' },
    React.createElement(
      'h1',
      { className: 'app-title' },
      'Biblioteka Filmów'
    ),
    React.createElement(
      'section',
      { className: 'film-list' },
      FILMS.map(function (film) {
        return React.createElement(FilmCard, {
          key: film.id,
          title: film.title,
          year: film.year,
          genre: film.genre,
          rating: film.rating,
          watched: film.watched,
        });
      })
    )
  );
}