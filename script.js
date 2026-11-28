// Filters the work cards by category. Adding a card with a new data-category
// and a matching button in index.html is all it takes.
(function () {
  var buttons = document.querySelectorAll('[data-filter]');
  var cards = document.querySelectorAll('[data-category]');

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var filter = button.getAttribute('data-filter');
      buttons.forEach(function (b) {
        b.setAttribute('aria-pressed', String(b === button));
      });
      cards.forEach(function (card) {
        card.hidden = !(filter === 'All' || card.getAttribute('data-category') === filter);
      });
    });
  });
})();
