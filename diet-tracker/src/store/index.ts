import { create } from 'zustand';
import { nanoid } from 'nanoid';
import type { DietStore, Food, DiaryEntry, Goals } from './types';

const STORAGE_KEY = 'diet-tracker-store-v1';

function loadInitialState(): Pick<DietStore, 'foods' | 'diary' | 'goals'> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { foods: getSeedFoods(), diary: [], goals: {} };
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') {
      return { foods: getSeedFoods(), diary: [], goals: {} };
    }
    return {
      foods: Array.isArray(parsed.foods) ? parsed.foods : getSeedFoods(),
      diary: Array.isArray(parsed.diary) ? parsed.diary : [],
      goals: parsed.goals && typeof parsed.goals === 'object' ? parsed.goals : {},
    };
  } catch {
    return { foods: getSeedFoods(), diary: [], goals: {} };
  }
}

function persist(state: Pick<DietStore, 'foods' | 'diary' | 'goals'>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore persistence errors
  }
}

function getSeedFoods(): Food[] {
  return [
    { id: 'seed-chicken', name: 'Chicken Breast (raw)', caloriesPer100g: 165, proteinPer100g: 31, carbsPer100g: 0, fatPer100g: 3.6 },
    { id: 'seed-rice', name: 'White Rice (cooked)', caloriesPer100g: 130, proteinPer100g: 2.4, carbsPer100g: 28, fatPer100g: 0.3 },
    { id: 'seed-egg', name: 'Egg', caloriesPer100g: 155, proteinPer100g: 13, carbsPer100g: 1.1, fatPer100g: 11 },
    { id: 'seed-apple', name: 'Apple', caloriesPer100g: 52, proteinPer100g: 0.3, carbsPer100g: 14, fatPer100g: 0.2 },
  ];
}

export const useDietStore = create<DietStore>((set) => {
  const initial = loadInitialState();

  const api: DietStore = {
    foods: initial.foods,
    diary: initial.diary,
    goals: initial.goals,

    addFood: (food) => {
      const id = nanoid();
      set((s) => {
        const foods = [...s.foods, { ...food, id }];
        persist({ foods, diary: s.diary, goals: s.goals });
        return { foods } as Partial<DietStore>;
      });
      return id;
    },

    updateFood: (foodId, updates) => {
      set((s) => {
        const foods = s.foods.map((f) => (f.id === foodId ? { ...f, ...updates } : f));
        persist({ foods, diary: s.diary, goals: s.goals });
        return { foods } as Partial<DietStore>;
      });
    },

    deleteFoodAndEntries: (foodId) => {
      set((s) => {
        const foods = s.foods.filter((f) => f.id !== foodId);
        const diary = s.diary.filter((e) => e.foodId !== foodId);
        persist({ foods, diary, goals: s.goals });
        return { foods, diary } as Partial<DietStore>;
      });
    },

    addDiaryEntry: (entry) => {
      const id = nanoid();
      set((s) => {
        const diary = [...s.diary, { ...entry, id }];
        persist({ foods: s.foods, diary, goals: s.goals });
        return { diary } as Partial<DietStore>;
      });
      return id;
    },

    updateDiaryEntry: (entryId, updates) => {
      set((s) => {
        const diary = s.diary.map((e) => (e.id === entryId ? { ...e, ...updates } : e));
        persist({ foods: s.foods, diary, goals: s.goals });
        return { diary } as Partial<DietStore>;
      });
    },

    deleteDiaryEntry: (entryId) => {
      set((s) => {
        const diary = s.diary.filter((e) => e.id !== entryId);
        persist({ foods: s.foods, diary, goals: s.goals });
        return { diary } as Partial<DietStore>;
      });
    },

    setGoals: (goals) => {
      set((s) => {
        const merged: Goals = { ...s.goals, ...goals };
        persist({ foods: s.foods, diary: s.diary, goals: merged });
        return { goals: merged } as Partial<DietStore>;
      });
    },

    clearAll: () => {
      set(() => {
        const next = { foods: getSeedFoods(), diary: [], goals: {} };
        persist(next);
        return next;
      });
    },
  };

  return api;
});

export function getNutritionForGrams(food: Food, grams: number) {
  const scale = grams / 100;
  return {
    calories: food.caloriesPer100g * scale,
    protein: food.proteinPer100g * scale,
    carbs: food.carbsPer100g * scale,
    fat: food.fatPer100g * scale,
  };
}

export function summarizeDay(entries: DiaryEntry[], foods: Food[]) {
  const totals = { calories: 0, protein: 0, carbs: 0, fat: 0 };
  for (const e of entries) {
    const food = foods.find((f) => f.id === e.foodId);
    if (!food) continue;
    const n = getNutritionForGrams(food, e.grams);
    totals.calories += n.calories;
    totals.protein += n.protein;
    totals.carbs += n.carbs;
    totals.fat += n.fat;
  }
  return totals;
}
