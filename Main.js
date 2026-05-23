console.log('Test zwyklego React Element:');
console.log(React.createElement('span', null, '★★★☆☆'));

console.log('Test komponentu FilmCard jako React Element:');
console.log(
  React.createElement(FilmCard, {
    title: 'Test',
    year: 2024,
    genre: 'Dramat',
    rating: 3,
    watched: false,
  })
);

ReactDOM.createRoot(document.getElementById('root')).render(
  React.createElement(App)
);