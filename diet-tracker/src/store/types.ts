export type Food = {
  id: string;
  name: string;
  caloriesPer100g: number; // kcal per 100g
  proteinPer100g: number;  // grams per 100g
  carbsPer100g: number;    // grams per 100g
  fatPer100g: number;      // grams per 100g
};

export type DiaryEntry = {
  id: string;
  date: string; // YYYY-MM-DD
  foodId: string;
  grams: number; // consumed grams
};

export type Goals = {
  dailyCalories?: number;
  proteinGrams?: number;
  carbsGrams?: number;
  fatGrams?: number;
};

export type DietStore = {
  foods: Food[];
  diary: DiaryEntry[];
  goals: Goals;

  // Food actions
  addFood: (food: Omit<Food, 'id'>) => string;
  updateFood: (foodId: string, updates: Partial<Omit<Food, 'id'>>) => void;
  deleteFoodAndEntries: (foodId: string) => void;

  // Diary actions
  addDiaryEntry: (entry: Omit<DiaryEntry, 'id'>) => string;
  updateDiaryEntry: (entryId: string, updates: Partial<Omit<DiaryEntry, 'id'>>) => void;
  deleteDiaryEntry: (entryId: string) => void;

  // Goal actions
  setGoals: (goals: Goals) => void;
  clearAll: () => void;
};
