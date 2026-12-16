const cards = document.querySelectorAll('.profile-card');
const search = document.querySelector('#search');
const count = document.querySelector('#contributor-count');
const noResults = document.querySelector('#no-results');


function filterProfiles() {
  const query = search.value.trim().toLowerCase();
  let visible = 0;

  cards.forEach(card => {
    const name = card.querySelector('h3').textContent.toLowerCase();
    const matches = name.includes(query);
    card.hidden = !matches;
    if (matches) visible++;
  });

  count.textContent = query
    ? `${visible} of ${cards.length} profiles`
    : `${cards.length} ${cards.length === 1 ? 'profile' : 'profiles'}`;
  noResults.hidden = visible !== 0;
}

search.addEventListener('input', filterProfiles);
filterProfiles();
