import { useDietStore } from '../store';
import { useState } from 'react';

export function GoalsPage() {
  const existing = useDietStore((s) => s.goals);
  const setGoals = useDietStore((s) => s.setGoals);
  const clearAll = useDietStore((s) => s.clearAll);

  const [dailyCalories, setDailyCalories] = useState<number | ''>(existing.dailyCalories ?? '');
  const [proteinGrams, setProteinGrams] = useState<number | ''>(existing.proteinGrams ?? '');
  const [carbsGrams, setCarbsGrams] = useState<number | ''>(existing.carbsGrams ?? '');
  const [fatGrams, setFatGrams] = useState<number | ''>(existing.fatGrams ?? '');

  function save(e: React.FormEvent) {
    e.preventDefault();
    setGoals({
      dailyCalories: dailyCalories === '' ? undefined : Number(dailyCalories),
      proteinGrams: proteinGrams === '' ? undefined : Number(proteinGrams),
      carbsGrams: carbsGrams === '' ? undefined : Number(carbsGrams),
      fatGrams: fatGrams === '' ? undefined : Number(fatGrams),
    });
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Goals</h1>

      <form onSubmit={save} className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-white p-4 rounded border">
        <div className="space-y-1">
          <label className="block text-xs text-gray-500">Daily calories</label>
          <input className="border rounded px-2 py-1 bg-white" type="number" value={dailyCalories} onChange={(e) => setDailyCalories(e.target.value === '' ? '' : Number(e.target.value))} />
        </div>
        <div className="space-y-1">
          <label className="block text-xs text-gray-500">Protein (g)</label>
          <input className="border rounded px-2 py-1 bg-white" type="number" value={proteinGrams} onChange={(e) => setProteinGrams(e.target.value === '' ? '' : Number(e.target.value))} />
        </div>
        <div className="space-y-1">
          <label className="block text-xs text-gray-500">Carbs (g)</label>
          <input className="border rounded px-2 py-1 bg-white" type="number" value={carbsGrams} onChange={(e) => setCarbsGrams(e.target.value === '' ? '' : Number(e.target.value))} />
        </div>
        <div className="space-y-1">
          <label className="block text-xs text-gray-500">Fat (g)</label>
          <input className="border rounded px-2 py-1 bg-white" type="number" value={fatGrams} onChange={(e) => setFatGrams(e.target.value === '' ? '' : Number(e.target.value))} />
        </div>
        <div className="col-span-full flex gap-3">
          <button className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700" type="submit">Save</button>
          <button className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700" type="button" onClick={() => clearAll()}>Reset data</button>
        </div>
      </form>

      
    </div>
  );
}
