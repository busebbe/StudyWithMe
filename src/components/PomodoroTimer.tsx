import { useState, useEffect, useRef } from 'react'
import { Play, Pause, RotateCcw, Coffee, BookOpen } from 'lucide-react'
import { useStudy } from '../context/StudyContext'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { cn } from '../lib/utils'

interface PomodoroTimerProps {
    onSessionComplete: (minutes: number, subject: string) => void
}

function PomodoroTimer({ onSessionComplete }: PomodoroTimerProps) {
    const { getSubjects } = useStudy()
    const [mode, setMode] = useState<'work' | 'break'>('work')
    const [timeLeft, setTimeLeft] = useState(25 * 60)
    const [isRunning, setIsRunning] = useState(false)
    const [completedPomodoros, setCompletedPomodoros] = useState(0)
    const [showModal, setShowModal] = useState(false)
    const [selectedSubject, setSelectedSubject] = useState('')
    const audioRef = useRef<HTMLAudioElement | null>(null)

    const subjects = getSubjects()
    const workTime = 25 * 60
    const breakTime = 5 * 60

    const playSound = () => {
        if (audioRef.current) {
            audioRef.current.play().catch(() => { })
        }
    }

    useEffect(() => {
        let interval: number | undefined

        if (isRunning && timeLeft > 0) {
            interval = window.setInterval(() => {
                setTimeLeft(prev => prev - 1)
            }, 1000)
        } else if (timeLeft === 0 && isRunning) {
            if (mode === 'work') {
                playSound()
                // eslint-disable-next-line react-hooks/set-state-in-effect
                setCompletedPomodoros(prev => prev + 1)
                setShowModal(true)
                setIsRunning(false)
            } else if (mode === 'break') {
                playSound()
                setMode('work')
                setTimeLeft(workTime)
                setIsRunning(false)
            }
        }

        return () => clearInterval(interval)
    }, [isRunning, timeLeft, mode, workTime])

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60)
        const secs = seconds % 60
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }

    const handleModalSubmit = () => {
        if (selectedSubject) {
            onSessionComplete(25, selectedSubject)
            setSelectedSubject('')
            setShowModal(false)
            setMode('break')
            setTimeLeft(breakTime)
        }
    }

    const handleModalSkip = () => {
        setShowModal(false)
        setMode('break')
        setTimeLeft(breakTime)
    }

    const progress = mode === 'work'
        ? ((workTime - timeLeft) / workTime) * 100
        : ((breakTime - timeLeft) / breakTime) * 100

    return (
        <Card className={cn(
            "h-full transition-colors duration-500",
            mode === 'work' ? "border-violet-200 dark:border-violet-900" : "border-emerald-200 dark:border-emerald-900"
        )}>
            <audio ref={audioRef} src="https://actions.google.com/sounds/v1/alarms/beep_short.ogg" />

            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="flex items-center gap-2 text-lg">
                    <BookOpen className="h-5 w-5 text-primary" /> Pomodoro
                </CardTitle>
                <div className="bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 px-3 py-1 rounded-full text-xs font-bold">
                    🍅 {completedPomodoros}
                </div>
            </CardHeader>

            <CardContent className="flex flex-col items-center gap-6">
                <div className="flex gap-2 p-1 bg-muted rounded-lg">
                    <button 
                        className={cn(
                            "px-4 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-2",
                            mode === 'work' 
                                ? "bg-background shadow-sm text-foreground" 
                                : "text-muted-foreground hover:text-foreground"
                        )}
                        onClick={() => { setMode('work'); setTimeLeft(workTime); setIsRunning(false) }}
                    >
                        <BookOpen className="h-4 w-4" /> Çalışma
                    </button>
                    <button 
                         className={cn(
                            "px-4 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-2",
                            mode === 'break' 
                                ? "bg-background shadow-sm text-foreground" 
                                : "text-muted-foreground hover:text-foreground"
                        )}
                        onClick={() => { setMode('break'); setTimeLeft(breakTime); setIsRunning(false) }}
                    >
                        <Coffee className="h-4 w-4" /> Mola
                    </button>
                </div>

                <div className="relative">
                    <svg className="transform -rotate-90 w-48 h-48">
                        <circle 
                            className="stroke-muted" 
                            cx="96" cy="96" r="88" 
                            fill="none" strokeWidth="8" 
                        />
                        <circle 
                            className={cn(
                                "transition-all duration-1000 ease-linear",
                                mode === 'work' ? "stroke-violet-500" : "stroke-emerald-500"
                            )}
                            cx="96" cy="96" r="88" 
                            fill="none" strokeWidth="8"
                            strokeDasharray={552.92} 
                            strokeDashoffset={552.92 - (552.92 * progress) / 100}
                            strokeLinecap="round"
                        />
                    </svg>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl font-bold tabular-nums tracking-tighter">
                        {formatTime(timeLeft)}
                    </div>
                </div>

                <div className="flex gap-3 w-full justify-center">
                    {!isRunning ? (
                        <Button 
                            onClick={() => setIsRunning(true)}
                            className={cn(
                                "w-28 font-bold",
                                mode === 'work' ? "bg-violet-600 hover:bg-violet-700" : "bg-emerald-600 hover:bg-emerald-700"
                            )}
                        >
                            <Play className="h-4 w-4 mr-2" /> Başlat
                        </Button>
                    ) : (
                        <Button 
                            onClick={() => setIsRunning(false)}
                            className="w-28 bg-amber-500 hover:bg-amber-600 text-white font-bold"
                        >
                            <Pause className="h-4 w-4 mr-2" /> Duraklat
                        </Button>
                    )}
                    <Button variant="outline" size="icon" onClick={() => { setIsRunning(false); setTimeLeft(mode === 'work' ? workTime : breakTime) }}>
                        <RotateCcw className="h-4 w-4" />
                    </Button>
                </div>

                <p className="text-sm text-muted-foreground text-center">
                    {mode === 'work' ? '📚 Çalışma zamanı! Odaklan.' : '☕ Mola zamanı! Dinlen.'}
                </p>
            </CardContent>

            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                    <Card className="w-full max-w-sm">
                        <CardHeader className="text-center">
                            <CardTitle className="text-xl text-primary">🎉 Tebrikler!</CardTitle>
                            <p className="text-muted-foreground">25 dakika tamamlandı.</p>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Hangi dersi çalıştın?</label>
                                <select 
                                    className="w-full h-10 px-3 rounded-md border bg-background"
                                    value={selectedSubject} 
                                    onChange={(e) => setSelectedSubject(e.target.value)}
                                >
                                    <option value="">Ders seçin...</option>
                                    {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                            </div>
                            <div className="flex gap-2">
                                <Button 
                                    className="flex-1" 
                                    onClick={handleModalSubmit} 
                                    disabled={!selectedSubject}
                                >
                                    Kaydet
                                </Button>
                                <Button variant="secondary" className="flex-1" onClick={handleModalSkip}>
                                    Atla
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}
        </Card>
    )
}

export default PomodoroTimer