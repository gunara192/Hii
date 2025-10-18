import { useDietStore } from '../store';

export function ImportExport() {
  const foods = useDietStore((s) => s.foods);
  const diary = useDietStore((s) => s.diary);
  const goals = useDietStore((s) => s.goals);
  // setGoals is not used directly here; import/export uses localStorage for simplicity
  const clearAll = useDietStore((s) => s.clearAll);

  function exportJson() {
    const blob = new Blob([JSON.stringify({ foods, diary, goals }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'diet-data.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  async function importJson(ev: React.ChangeEvent<HTMLInputElement>) {
    const file = ev.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!parsed || typeof parsed !== 'object') return;
      // Basic merge: replace all
      // Use store clear then apply
      clearAll();
      // temporarily set via localStorage to keep it simple
      localStorage.setItem('diet-tracker-store-v1', JSON.stringify({
        foods: Array.isArray(parsed.foods) ? parsed.foods : [],
        diary: Array.isArray(parsed.diary) ? parsed.diary : [],
        goals: parsed.goals && typeof parsed.goals === 'object' ? parsed.goals : {},
      }));
      // Reload to let store pick up
      location.reload();
    } catch {
      // ignore
    }
  }

  return (
    <div className="flex items-center gap-3">
      <button className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700" onClick={exportJson}>Export JSON</button>
      <label className="bg-gray-700 text-white px-3 py-1 rounded hover:bg-gray-800 cursor-pointer">
        Import JSON
        <input type="file" accept="application/json" className="hidden" onChange={importJson} />
      </label>
      
    </div>
  );
}
