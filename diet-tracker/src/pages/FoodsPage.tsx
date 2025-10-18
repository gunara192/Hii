import { useState } from 'react';
import { useDietStore } from '../store';
import type { Food } from '../store/types';

export function FoodsPage() {
  const foods = useDietStore((s) => s.foods);
  const addFood = useDietStore((s) => s.addFood);
  const updateFood = useDietStore((s) => s.updateFood);
  const deleteFoodAndEntries = useDietStore((s) => s.deleteFoodAndEntries);

  const [form, setForm] = useState<Omit<Food, 'id'>>({
    name: '',
    caloriesPer100g: 0,
    proteinPer100g: 0,
    carbsPer100g: 0,
    fatPer100g: 0,
  });

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim()) return;
    addFood(form);
    setForm({ name: '', caloriesPer100g: 0, proteinPer100g: 0, carbsPer100g: 0, fatPer100g: 0 });
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Foods</h1>

      <form onSubmit={onSubmit} className="grid grid-cols-2 md:grid-cols-6 gap-3 bg-white p-4 rounded border">
        <input className="border rounded px-2 py-1 bg-white" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="border rounded px-2 py-1 bg-white" type="number" placeholder="kcal/100g" value={form.caloriesPer100g} onChange={(e) => setForm({ ...form, caloriesPer100g: Number(e.target.value) })} />
        <input className="border rounded px-2 py-1 bg-white" type="number" placeholder="protein/100g" value={form.proteinPer100g} onChange={(e) => setForm({ ...form, proteinPer100g: Number(e.target.value) })} />
        <input className="border rounded px-2 py-1 bg-white" type="number" placeholder="carbs/100g" value={form.carbsPer100g} onChange={(e) => setForm({ ...form, carbsPer100g: Number(e.target.value) })} />
        <input className="border rounded px-2 py-1 bg-white" type="number" placeholder="fat/100g" value={form.fatPer100g} onChange={(e) => setForm({ ...form, fatPer100g: Number(e.target.value) })} />
        <button className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700" type="submit">Add</button>
      </form>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm bg-white rounded border">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="p-2 text-left">Name</th>
              <th className="p-2 text-right">kcal/100g</th>
              <th className="p-2 text-right">P</th>
              <th className="p-2 text-right">C</th>
              <th className="p-2 text-right">F</th>
              <th className="p-2"></th>
            </tr>
          </thead>
          <tbody>
            {foods.map((f) => (
              <tr key={f.id} className="border-t">
                <td className="p-2">
                  <input className="border rounded px-2 py-1 bg-white w-full" value={f.name} onChange={(e) => updateFood(f.id, { name: e.target.value })} />
                </td>
                <td className="p-2 text-right">
                  <input className="border rounded px-2 py-1 bg-white w-24 text-right" type="number" value={f.caloriesPer100g} onChange={(e) => updateFood(f.id, { caloriesPer100g: Number(e.target.value) })} />
                </td>
                <td className="p-2 text-right">
                  <input className="border rounded px-2 py-1 bg-white w-20 text-right" type="number" value={f.proteinPer100g} onChange={(e) => updateFood(f.id, { proteinPer100g: Number(e.target.value) })} />
                </td>
                <td className="p-2 text-right">
                  <input className="border rounded px-2 py-1 bg-white w-20 text-right" type="number" value={f.carbsPer100g} onChange={(e) => updateFood(f.id, { carbsPer100g: Number(e.target.value) })} />
                </td>
                <td className="p-2 text-right">
                  <input className="border rounded px-2 py-1 bg-white w-20 text-right" type="number" value={f.fatPer100g} onChange={(e) => updateFood(f.id, { fatPer100g: Number(e.target.value) })} />
                </td>
                <td className="p-2 text-right">
                  <button className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700" onClick={() => deleteFoodAndEntries(f.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      
    </div>
  );
}
