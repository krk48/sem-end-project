import { getMeals } from "./storage";

// Very simple generic RDA (you can show in presentation that this is configurable)
const RDA = {
  calories: 1800,
  protein: 40,
  carbs: 220,
  fats: 50,
};

export const calculateTotals = (meals = getMeals()) => {
  return meals.reduce(
    (totals, m) => ({
      calories: totals.calories + Number(m.calories || 0),
      protein: totals.protein + Number(m.protein || 0),
      carbs: totals.carbs + Number(m.carbs || 0),
      fats: totals.fats + Number(m.fats || 0),
    }),
    { calories: 0, protein: 0, carbs: 0, fats: 0 }
  );
};

export const detectDeficiencies = (totals) => {
  const deficits = [];

  if (totals.calories < RDA.calories * 0.8) {
    deficits.push("Overall calories seem low for age-group.");
  }
  if (totals.protein < RDA.protein) {
    deficits.push("Protein intake is lower than recommended.");
  }
  if (totals.carbs < RDA.carbs * 0.7) {
    deficits.push("Carbohydrate intake may be insufficient.");
  }
  if (totals.fats < RDA.fats * 0.6) {
    deficits.push("Healthy fats seem to be lacking.");
  }

  return { deficits, rda: RDA };
};
