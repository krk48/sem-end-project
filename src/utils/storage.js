// Generic safe helpers
export const loadFromStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    console.error("loadFromStorage error", err);
    return fallback;
  }
};

export const saveToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error("saveToStorage error", err);
  }
};

// Keys
export const STORAGE_KEYS = {
  USERS: "nutri_users",
  CURRENT_USER: "nutri_current_user",
  MEALS: "nutri_meals",
};

// Auth helpers
export const getUsers = () => loadFromStorage(STORAGE_KEYS.USERS, []);

export const saveUsers = (users) => saveToStorage(STORAGE_KEYS.USERS, users);

export const getCurrentUser = () =>
  loadFromStorage(STORAGE_KEYS.CURRENT_USER, null);

export const setCurrentUser = (user) =>
  saveToStorage(STORAGE_KEYS.CURRENT_USER, user);

export const clearCurrentUser = () =>
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);

// Meal helpers
export function getMeals() {
  const user = getCurrentUser();
  if (!user) return [];
  return JSON.parse(localStorage.getItem(`mealHistory_${user.email}`) || "[]");
}

export function saveMeals(meals) {
  const user = getCurrentUser();
  if (!user) return;
  localStorage.setItem(`mealHistory_${user.email}`, JSON.stringify(meals));
}
