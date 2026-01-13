import { useState, useEffect } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from './ui/card'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Target, Pencil, Check } from 'lucide-react'

interface GoalTrackerProps {
    todayMinutes: number
}

function GoalTracker({ todayMinutes }: GoalTrackerProps) {
    const [dailyGoal, setDailyGoal] = useState(() => {
        const saved = localStorage.getItem('dailyGoal')
        return saved ? parseInt(saved) : 120
    })

    const [isEditing, setIsEditing] = useState(false)

    useEffect(() => {
        localStorage.setItem('dailyGoal', dailyGoal.toString())
    }, [dailyGoal])

    const progress = Math.min((todayMinutes / dailyGoal) * 100, 100)
    const isCompleted = todayMinutes >= dailyGoal

    return (
        <Card className={`h-full transition-all duration-300 ${isCompleted ? 'bg-gradient-to-br from-teal-50 to-emerald-50 border-emerald-200 dark:from-emerald-900/20 dark:to-teal-900/20 dark:border-emerald-800' : ''}`}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <Target className="h-4 w-4 text-primary" /> Günlük Hedef
                </CardTitle>
                {isEditing ? (
                    <div className="flex items-center gap-2">
                        <Input
                            type="number"
                            className="w-20 h-8 text-sm"
                            value={dailyGoal}
                            onChange={(e) => setDailyGoal(parseInt(e.target.value) || 0)}
                            min="1"
                        />
                        <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => setIsEditing(false)}>
                            <Check className="h-4 w-4 text-green-600" />
                        </Button>
                    </div>
                ) : (
                    <Button variant="ghost" size="sm" className="h-8 text-xs font-normal" onClick={() => setIsEditing(true)}>
                        <Pencil className="h-3 w-3 mr-1" /> {dailyGoal} dk
                    </Button>
                )}
            </CardHeader>
            <CardContent>
                <div className="mt-2 space-y-4">
                    <div className="h-3 w-full bg-secondary rounded-full overflow-hidden">
                        <div 
                            className={`h-full transition-all duration-700 ease-out rounded-full ${isCompleted ? 'bg-emerald-500' : 'bg-primary'}`}
                            style={{ width: `${progress}%` }} 
                        />
                    </div>
                    
                    <div className="text-center">
                        {isCompleted ? (
                            <span className="text-emerald-600 dark:text-emerald-400 font-bold animate-pulse">
                                🎉 Tebrikler! Hedefe ulaştın!
                            </span>
                        ) : (
                            <div className="flex justify-between items-center text-sm text-muted-foreground">
                                <span>{todayMinutes} dk tamamlandı</span>
                                <span className="font-semibold">{Math.round(progress)}%</span>
                            </div>
                        )}
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

export default GoalTracker