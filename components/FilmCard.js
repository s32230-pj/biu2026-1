function FilmCard(props) {
  return React.createElement(
    'article',
    { className: 'film-card' },
    React.createElement(
      'h3',
      { className: 'film-title' },
      props.title + ' (' + props.year + ')'
    ),
    React.createElement(
      'p',
      { className: 'film-genre' },
      'Gatunek: ' + props.genre
    ),
    React.createElement(RatingStars, { rating: props.rating }),
    props.watched === true
      ? React.createElement(
          'p',
          { className: 'film-watched' },
          '✓ Obejrzany'
        )
      : null
  );
}