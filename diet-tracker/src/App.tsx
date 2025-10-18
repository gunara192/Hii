import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { useDietStore } from './store'
import { FoodsPage } from './pages/FoodsPage'
import { DiaryPage } from './pages/DiaryPage'
import { GoalsPage } from './pages/GoalsPage'
import { PlannerPage } from './pages/PlannerPage'
import { ImportExport } from './pages/ImportExport'

function App() {
  const goals = useDietStore((s) => s.goals)

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 text-gray-900">
        <header className="border-b bg-white">
          <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
            <Link to="/" className="text-xl font-semibold">Diet Tracker</Link>
            <nav className="flex gap-4 text-sm">
              <Link to="/diary" className="hover:underline">Diary</Link>
              <Link to="/foods" className="hover:underline">Foods</Link>
              <Link to="/planner" className="hover:underline">Planner</Link>
              <Link to="/goals" className="hover:underline">Goals</Link>
            </nav>
          </div>
        </header>

        <main className="mx-auto max-w-5xl px-4 py-6">
          <Routes>
            <Route path="/" element={<DiaryPage />} />
            <Route path="/diary" element={<DiaryPage />} />
            <Route path="/foods" element={<FoodsPage />} />
            <Route path="/planner" element={<PlannerPage />} />
            <Route path="/goals" element={<GoalsPage />} />
          </Routes>

          <div className="mt-10 flex items-center justify-between">
            <ImportExport />
            <div className="text-xs text-gray-500">
            {goals.dailyCalories ? (
              <p>Daily goal: {Math.round(goals.dailyCalories)} kcal</p>
            ) : (
              <p>No daily calorie goal set.</p>
            )}
            </div>
          </div>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
