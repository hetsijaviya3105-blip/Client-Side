// Favorites storage helpers using localStorage
const FavoritesStore = (function () {
  const KEY = 'favoriteMeals';

  function getIds() {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function setIds(ids) {
    localStorage.setItem(KEY, JSON.stringify(Array.from(new Set(ids))));
  }

  return {
    getAll() {
      return getIds();
    },
    add(id) {
      const ids = getIds();
      if (!ids.includes(id)) ids.push(id);
      setIds(ids);
    },
    remove(id) {
      const ids = getIds().filter((x) => x !== id);
      setIds(ids);
    },
    toggle(id) {
      const ids = getIds();
      if (ids.includes(id)) {
        setIds(ids.filter((x) => x !== id));
        return false;
      }
      ids.push(id);
      setIds(ids);
      return true;
    },
    has(id) {
      return getIds().includes(id);
    },
    clear() {
      setIds([]);
    },
  };
})();


