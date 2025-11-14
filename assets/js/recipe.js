// Recipe details page
(function () {
  const container = document.getElementById('recipe-content');

  function getIdFromUrl() {
    const url = new URL(location.href);
    return url.searchParams.get('id');
  }

  function extractIngredients(meal) {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ing = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ing && ing.trim()) {
        ingredients.push(`${measure ? measure : ''} ${ing}`.trim());
      }
    }
    return ingredients;
  }

  function render(meal) {
    const isFav = FavoritesStore.has(meal.idMeal);
    const youtubeId = meal.strYoutube ? new URL(meal.strYoutube).searchParams.get('v') : null;
    container.innerHTML = `
      <div class="row g-4">
        <div class="col-lg-5">
          <img src="${meal.strMealThumb}" alt="${meal.strMeal}" class="img-fluid rounded shadow" />
        </div>
        <div class="col-lg-7">
          <div class="d-flex align-items-start justify-content-between">
            <h1 class="h3">${meal.strMeal}</h1>
            <button id="fav-toggle" class="btn ${isFav ? 'btn-danger' : 'btn-outline-danger'} btn-sm" data-id="${meal.idMeal}">
              <i class="bi ${isFav ? 'bi-heart-fill' : 'bi-heart'}"></i>
            </button>
          </div>
          <p class="text-muted mb-1">Category: ${meal.strCategory || '-'}</p>
          <p class="text-muted">Cuisine: ${meal.strArea || '-'}</p>

          <h2 class="h5 mt-4">Ingredients</h2>
          <ul id="ingredients" class="mb-3"></ul>

          <h2 class="h5">Instructions</h2>
          <p style="white-space: pre-line">${meal.strInstructions || '—'}</p>

          ${youtubeId ? `
            <div class="ratio ratio-16x9 mt-3">
              <iframe src="https://www.youtube.com/embed/${youtubeId}" title="YouTube video" allowfullscreen></iframe>
            </div>
          ` : ''}
        </div>
      </div>
    `;

    const list = container.querySelector('#ingredients');
    extractIngredients(meal).forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      list.appendChild(li);
    });

    const favBtn = document.getElementById('fav-toggle');
    favBtn.addEventListener('click', () => {
      const id = favBtn.getAttribute('data-id');
      const nowFav = FavoritesStore.toggle(id);
      favBtn.classList.toggle('btn-danger', nowFav);
      favBtn.classList.toggle('btn-outline-danger', !nowFav);
      favBtn.querySelector('i').className = nowFav ? 'bi bi-heart-fill' : 'bi bi-heart';
    });
  }

  async function load() {
    const id = getIdFromUrl();
    if (!id) {
      container.innerHTML = '<p class="text-danger">Missing recipe id.</p>';
      return;
    }
    try {
      const meal = await MealDB.lookupById(id);
      if (!meal) throw new Error('Not found');
      render(meal);
    } catch (e) {
      container.innerHTML = '<p class="text-danger">Failed to load recipe.</p>';
    }
  }

  load();
})();


