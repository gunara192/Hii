import { format } from 'date-fns';
import { useState } from 'react';
import { useDietStore, summarizeDay, getNutritionForGrams } from '../store';

function todayIso() {
  return format(new Date(), 'yyyy-MM-dd');
}

export function DiaryPage() {
  const foods = useDietStore((s) => s.foods);
  const diary = useDietStore((s) => s.diary);
  const addDiaryEntry = useDietStore((s) => s.addDiaryEntry);
  const updateDiaryEntry = useDietStore((s) => s.updateDiaryEntry);
  const deleteDiaryEntry = useDietStore((s) => s.deleteDiaryEntry);

  const [date, setDate] = useState<string>(todayIso());
  const [foodId, setFoodId] = useState<string>(foods[0]?.id ?? '');
  const [grams, setGrams] = useState<number>(100);

  const dayEntries = diary.filter((e) => e.date === date);
  const totals = summarizeDay(dayEntries, foods);

  function submitAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!foodId || grams <= 0) return;
    addDiaryEntry({ date, foodId, grams });
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Diary</h1>

      <form onSubmit={submitAdd} className="flex flex-wrap gap-3 items-end bg-white p-4 rounded border">
        <div className="space-y-1">
          <label className="block text-xs text-gray-500">Date</label>
          <input className="border rounded px-2 py-1 bg-white" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div className="space-y-1">
          <label className="block text-xs text-gray-500">Food</label>
          <select className="border rounded px-2 py-1 bg-white" value={foodId} onChange={(e) => setFoodId(e.target.value)}>
            {foods.map((f) => (
              <option key={f.id} value={f.id}>{f.name}</option>
            ))}
          </select>
        </div>
        <div className="space-y-1">
          <label className="block text-xs text-gray-500">Grams</label>
          <input className="border rounded px-2 py-1 bg-white w-28" type="number" value={grams} onChange={(e) => setGrams(Number(e.target.value))} />
        </div>
        <button className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700" type="submit">Add</button>
      </form>

      <div className="bg-white rounded border">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="p-2 text-left">Food</th>
              <th className="p-2 text-right">Grams</th>
              <th className="p-2 text-right">kcal</th>
              <th className="p-2 text-right">P</th>
              <th className="p-2 text-right">C</th>
              <th className="p-2 text-right">F</th>
              <th className="p-2"></th>
            </tr>
          </thead>
          <tbody>
            {dayEntries.map((e) => {
              const food = foods.find((f) => f.id === e.foodId);
              if (!food) return null;
              const n = getNutritionForGrams(food, e.grams);
              return (
                <tr key={e.id} className="border-t">
                  <td className="p-2">{food.name}</td>
                  <td className="p-2 text-right">
                    <input className="border rounded px-2 py-1 bg-white w-24 text-right" type="number" value={e.grams} onChange={(ev) => updateDiaryEntry(e.id, { grams: Number(ev.target.value) })} />
                  </td>
                  <td className="p-2 text-right">{Math.round(n.calories)}</td>
                  <td className="p-2 text-right">{n.protein.toFixed(1)}</td>
                  <td className="p-2 text-right">{n.carbs.toFixed(1)}</td>
                  <td className="p-2 text-right">{n.fat.toFixed(1)}</td>
                  <td className="p-2 text-right">
                    <button className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700" onClick={() => deleteDiaryEntry(e.id)}>Delete</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-white border rounded p-3 text-center font-medium">kcal {Math.round(totals.calories)}</div>
        <div className="bg-white border rounded p-3 text-center font-medium">P {totals.protein.toFixed(1)} g</div>
        <div className="bg-white border rounded p-3 text-center font-medium">C {totals.carbs.toFixed(1)} g</div>
        <div className="bg-white border rounded p-3 text-center font-medium">F {totals.fat.toFixed(1)} g</div>
      </div>

      
    </div>
  );
}
