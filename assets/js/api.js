// TheMealDB API wrapper
const MealDB = (function () {
  const BASE = 'https://www.themealdb.com/api/json/v1/1/';

  async function request(endpoint) {
    const res = await fetch(BASE + endpoint);
    if (!res.ok) throw new Error('Network error');
    return res.json();
  }

  return {
    async searchByName(query) {
      const data = await request(`search.php?s=${encodeURIComponent(query)}`);
      return data.meals || [];
    },
    async filterByIngredient(ingredient) {
      const data = await request(`filter.php?i=${encodeURIComponent(ingredient)}`);
      return data.meals || [];
    },
    async filterByCategory(category) {
      const data = await request(`filter.php?c=${encodeURIComponent(category)}`);
      return data.meals || [];
    },
    async filterByArea(area) {
      const data = await request(`filter.php?a=${encodeURIComponent(area)}`);
      return data.meals || [];
    },
    async lookupById(id) {
      const data = await request(`lookup.php?i=${encodeURIComponent(id)}`);
      return data.meals ? data.meals[0] : null;
    },
    async listCategories() {
      const data = await request('list.php?c=list');
      return data.meals || [];
    },
    async listAreas() {
      const data = await request('list.php?a=list');
      return data.meals || [];
    },
  };
})();


