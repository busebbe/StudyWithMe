import Header from './components/Header'
import AddSession from './components/AddSession'
import SessionList from './components/SessionList'
import SubjectChart from './components/SubjectChart'
import WeeklySummary from './components/WeeklySummary'
import MonthlySummary from './components/MonthlySummary'
import GoalTracker from './components/GoalTracker'
import PomodoroTimer from './components/PomodoroTimer'
import MotivationCard from './components/MotivationCard'
import Achievements from './components/Achievements'
import ActivityHeatmap from './components/ActivityHeatmap'
import TodoList from './components/TodoList'
import SettingsPanel from './components/SettingsPanel'
import { useStudy } from './context/StudyContext'
import type { StudySession } from './types'
import { Sun, Moon } from 'lucide-react'
import { Button } from './components/ui/button'

function App() {
  const {
    darkMode,
    addSession,
    toggleDarkMode,
    totalMinutes,
    todayMinutes,
    getLocalDate
  } = useStudy()

  const handlePomodoroComplete = (minutes: number, subject: string) => {
    const newSession: StudySession = {
      id: Date.now().toString(),
      subject,
      duration: minutes,
      date: getLocalDate(),
      notes: 'Pomodoro ile tamamlandı 🍅'
    }
    addSession(newSession)
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground transition-colors duration-300">
      <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-8">
        
        {/* Top Controls */}
        <div className="fixed top-5 right-5 z-50">
           <Button variant="outline" size="icon" className="rounded-full h-12 w-12 shadow-lg bg-background border-muted-foreground/20" onClick={toggleDarkMode}>
            {darkMode ? <Sun className="h-6 w-6 text-orange-500" /> : <Moon className="h-6 w-6 text-indigo-500" />}
          </Button>
        </div>
        <SettingsPanel />

        <Header totalMinutes={totalMinutes} todayMinutes={todayMinutes} />

        <Achievements />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <GoalTracker todayMinutes={todayMinutes} />
          <MotivationCard />
          <TodoList />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PomodoroTimer onSessionComplete={handlePomodoroComplete} />
          <AddSession />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <WeeklySummary />
          <MonthlySummary />
          <SubjectChart />
        </div>

        <SessionList />

        <ActivityHeatmap />
        
        <footer className="text-center text-sm text-muted-foreground py-8">
          StudyWithMe &copy; {new Date().getFullYear()} - İyi çalışmalar! 🚀
        </footer>
      </div>
    </div>
  )
}

export default App