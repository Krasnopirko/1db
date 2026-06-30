const searchInput = document.querySelector('#book-search');
const clearButton = document.querySelector('#clear-search');
const bookCards = Array.from(document.querySelectorAll('.book-card'));
const emptyState = document.querySelector('#empty-state');

function normalizeText(value) {
  return value
    .toLowerCase()
    .replace(/ґ/g, 'г')
    .replace(/є/g, 'е')
    .replace(/і/g, 'и')
    .replace(/ї/g, 'и')
    .trim();
}

function filterBooks() {
  if (!searchInput) return;

  const query = normalizeText(searchInput.value);
  let visibleCount = 0;

  bookCards.forEach((card) => {
    const haystack = normalizeText(card.dataset.title || card.textContent);
    const isVisible = !query || haystack.includes(query);
    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  if (emptyState) {
    emptyState.hidden = visibleCount !== 0;
  }
}

if (searchInput) {
  searchInput.addEventListener('input', filterBooks);
}

if (clearButton) {
  clearButton.addEventListener('click', () => {
    searchInput.value = '';
    filterBooks();
    searchInput.focus();
  });
}
