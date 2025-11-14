// Favorites page logic
(function () {
  const listEl = document.getElementById('favorites-list');
  const emptyEl = document.getElementById('empty');
  const clearBtn = document.getElementById('clear-fav');

  function createCard(meal) {
    const col = document.createElement('div');
    col.className = 'col-12 col-sm-6 col-md-4 col-lg-3';
    col.innerHTML = `
      <div class="card meal-card h-100">
        <img src="${meal.strMealThumb}" class="card-img-top" alt="${meal.strMeal}" />
        <div class="card-body d-flex flex-column">
          <h3 class="h6 mb-2">${meal.strMeal}</h3>
          <div class="mt-auto d-flex align-items-center justify-content-between">
            <a class="btn btn-sm btn-primary" href="recipe.html?id=${meal.idMeal}">View</a>
            <button class="btn btn-sm btn-outline-danger remove-fav" data-id="${meal.idMeal}">
              <i class="bi bi-trash"></i>
            </button>
          </div>
        </div>
      </div>
    `;
    return col;
  }

  async function loadFavorites() {
    const ids = FavoritesStore.getAll();
    listEl.innerHTML = '';
    if (!ids.length) {
      emptyEl.style.display = '';
      return;
    }
    emptyEl.style.display = 'none';

    const meals = await Promise.all(
      ids.map(async (id) => {
        const meal = await MealDB.lookupById(id);
        return meal;
      })
    );
    const frag = document.createDocumentFragment();
    meals.filter(Boolean).forEach((m) => frag.appendChild(createCard(m)));
    listEl.appendChild(frag);

    listEl.querySelectorAll('.remove-fav').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        FavoritesStore.remove(id);
        loadFavorites();
      });
    });
  }

  clearBtn.addEventListener('click', () => {
    if (confirm('Clear all favorites?')) {
      FavoritesStore.clear();
      loadFavorites();
    }
  });

  loadFavorites();
})();


