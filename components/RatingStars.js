function RatingStars(props) {
  const rating = props.rating;
  const fullStars = '★'.repeat(rating);
  const emptyStars = '☆'.repeat(5 - rating);

  return React.createElement(
    'span',
    { className: 'film-rating' },
    fullStars + emptyStars
  );
}