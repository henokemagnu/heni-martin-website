// Discography filter tabs ("Singles", "EPs", "Albums")
// Add data-type="single" | "ep" | "album" to any <tr> in .disco-table tbody.
const filterButtons = document.querySelectorAll('.filter-btn');
const releaseRows = document.querySelectorAll('.disco-table tbody tr[data-type]');
const emptyRow = document.getElementById('disco-empty');

const emptyMessages = {
  single: 'No singles released yet',
  ep: 'No EPs released yet',
  album: 'No albums released yet'
};

function applyReleaseFilter(filter) {
  let visibleCount = 0;

  releaseRows.forEach((row) => {
    const match = row.dataset.type === filter;
    row.hidden = !match;
    if (match) visibleCount += 1;
  });

  if (emptyRow) {
    emptyRow.hidden = visibleCount > 0;
    const cell = emptyRow.querySelector('td');
    if (cell) {
      cell.textContent = emptyMessages[filter] || 'No releases in this category yet';
    }
  }

  filterButtons.forEach((btn) => {
    const isActive = btn.dataset.filter === filter;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });
}

if (filterButtons.length > 0 && releaseRows.length > 0) {
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyReleaseFilter(btn.dataset.filter));
  });

  applyReleaseFilter('single');
}
