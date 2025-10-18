import { addDays, format, startOfWeek } from 'date-fns';
import { useMemo, useState } from 'react';
import { useDietStore, summarizeDay } from '../store';

function startOfWeekIso(date: Date) {
  return startOfWeek(date, { weekStartsOn: 1 });
}

function iso(date: Date) {
  return format(date, 'yyyy-MM-dd');
}

export function PlannerPage() {
  const foods = useDietStore((s) => s.foods);
  const diary = useDietStore((s) => s.diary);
  const goals = useDietStore((s) => s.goals);

  const [anchor, setAnchor] = useState<Date>(startOfWeekIso(new Date()));

  const days = useMemo(() => {
    return Array.from({ length: 7 }).map((_, i) => addDays(anchor, i));
  }, [anchor]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Weekly Planner</h1>

      <div className="flex gap-3">
        <button className="btn-primary" onClick={() => setAnchor(addDays(anchor, -7))}>Prev</button>
        <div className="px-2 py-1">Week of {format(anchor, 'MMM d, yyyy')}</div>
        <button className="btn-primary" onClick={() => setAnchor(addDays(anchor, 7))}>Next</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-7 gap-3">
        {days.map((d) => {
          const dIso = iso(d);
          const entries = diary.filter((e) => e.date === dIso);
          const totals = summarizeDay(entries, foods);
          const pct = goals.dailyCalories ? Math.min(100, Math.round((totals.calories / goals.dailyCalories) * 100)) : undefined;
          return (
            <div key={dIso} className="bg-white border rounded p-3">
              <div className="font-medium">{format(d, 'EEE')}</div>
              <div className="text-xs text-gray-500">{dIso}</div>
              <div className="mt-2 text-sm">kcal {Math.round(totals.calories)}</div>
              {pct != null && (
                <div className="mt-1 h-2 bg-gray-200 rounded">
                  <div className="h-2 bg-blue-600 rounded" style={{ width: `${pct}%` }} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
