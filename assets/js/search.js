// Search page logic
(function () {
  const form = document.getElementById('search-form');
  const queryInput = document.getElementById('query');
  const categorySelect = document.getElementById('category');
  const areaSelect = document.getElementById('area');
  const resultsEl = document.getElementById('results');
  const emptyEl = document.getElementById('empty');

  function createMealCard(meal) {
    const isFav = FavoritesStore.has(meal.idMeal);
    const col = document.createElement('div');
    col.className = 'col-12 col-sm-6 col-md-4 col-lg-3';
    col.innerHTML = `
      <div class="card meal-card h-100">
        <img src="${meal.strMealThumb}" class="card-img-top" alt="${meal.strMeal}" />
        <div class="card-body d-flex flex-column">
          <h3 class="h6 mb-2">${meal.strMeal}</h3>
          <div class="mt-auto d-flex align-items-center justify-content-between">
            <a class="btn btn-sm btn-primary" href="recipe.html?id=${meal.idMeal}">View</a>
            <button class="btn btn-sm ${isFav ? 'btn-danger' : 'btn-outline-danger'} favorite-toggle" data-id="${meal.idMeal}">
              <i class="bi ${isFav ? 'bi-heart-fill' : 'bi-heart'}"></i>
            </button>
          </div>
        </div>
      </div>
    `;
    return col;
  }

  function renderMeals(meals) {
    resultsEl.innerHTML = '';
    if (!meals || meals.length === 0) {
      emptyEl.style.display = '';
      return;
    }
    emptyEl.style.display = 'none';
    const frag = document.createDocumentFragment();
    meals.forEach((meal) => frag.appendChild(createMealCard(meal)));
    resultsEl.appendChild(frag);

    resultsEl.querySelectorAll('.favorite-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const nowFav = FavoritesStore.toggle(id);
        btn.classList.toggle('btn-danger', nowFav);
        btn.classList.toggle('btn-outline-danger', !nowFav);
        btn.querySelector('i').className = nowFav ? 'bi bi-heart-fill' : 'bi bi-heart';
      });
    });
  }

  async function populateFilters() {
    try {
      const [categories, areas] = await Promise.all([
        MealDB.listCategories(),
        MealDB.listAreas(),
      ]);
      categories.forEach((c) => {
        const opt = document.createElement('option');
        opt.value = c.strCategory;
        opt.textContent = c.strCategory;
        categorySelect.appendChild(opt);
      });
      areas.forEach((a) => {
        const opt = document.createElement('option');
        opt.value = a.strArea;
        opt.textContent = a.strArea;
        areaSelect.appendChild(opt);
      });
    } catch (e) {
      // ignore population errors
    }
  }

  async function search() {
    const query = queryInput.value.trim();
    const category = categorySelect.value;
    const area = areaSelect.value;

    try {
      let meals = [];
      if (query) {
        meals = await MealDB.searchByName(query);
      } else if (category) {
        meals = await MealDB.filterByCategory(category);
      } else if (area) {
        meals = await MealDB.filterByArea(area);
      } else {
        meals = [];
      }
      renderMeals(meals);
    } catch (e) {
      renderMeals([]);
    }
  }

  function applyQueryParams() {
    const url = new URL(location.href);
    const category = url.searchParams.get('category');
    if (category) {
      // Wait one tick until filters load
      const setLater = () => {
        const opt = Array.from(categorySelect.options).find((o) => o.value === category);
        if (opt) {
          categorySelect.value = category;
          search();
        } else {
          setTimeout(setLater, 100);
        }
      };
      setLater();
    }
  }

  document.getElementById('clear-btn').addEventListener('click', () => {
    queryInput.value = '';
    categorySelect.value = '';
    areaSelect.value = '';
    resultsEl.innerHTML = '';
    emptyEl.style.display = 'none';
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    search();
  });

  // Init
  populateFilters().then(applyQueryParams);
})();


