import { createContext, useContext, useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import type { StudySession, Todo, UserSettings } from '../types'
import { examSubjects, subjectColorMap } from '../lib/constants'

interface ImportData {
    sessions?: StudySession[]
    todos?: Todo[]
    settings?: UserSettings
}

interface StudyContextType {
    sessions: StudySession[]
    todos: Todo[]
    darkMode: boolean
    settings: UserSettings
    addSession: (session: StudySession) => void
    deleteSession: (id: string) => void
    updateSession: (id: string, updatedSession: StudySession) => void
    addTodo: (todo: Todo) => void
    toggleTodo: (id: string) => void
    deleteTodo: (id: string) => void
    toggleDarkMode: () => void
    updateSettings: (newSettings: Partial<UserSettings>) => void
    addCustomSubject: (subject: string) => void
    removeCustomSubject: (subject: string) => void
    totalMinutes: number
    todayMinutes: number
    getSubjects: () => string[]
    getSubjectColor: (subject: string) => string
    getLocalDate: () => string
    importData: (data: ImportData) => void
}

const StudyContext = createContext<StudyContextType | undefined>(undefined)

export function StudyProvider({ children }: { children: ReactNode }) {
    // --- YARDIMCI FONKSİYON: Yerel Tarih ---
    const getLocalDate = () => {
        const date = new Date()
        const offset = date.getTimezoneOffset()
        const localDate = new Date(date.getTime() - (offset * 60 * 1000))
        return localDate.toISOString().split('T')[0]
    }

    const [sessions, setSessions] = useState<StudySession[]>(() => {
        const saved = localStorage.getItem('studySessions')
        return saved ? JSON.parse(saved) : []
    })

    const [todos, setTodos] = useState<Todo[]>(() => {
        const saved = localStorage.getItem('studyTodos')
        return saved ? JSON.parse(saved) : []
    })

    const [darkMode, setDarkMode] = useState<boolean>(() => {
        const saved = localStorage.getItem('darkMode')
        return saved ? JSON.parse(saved) : false
    })

    const [settings, setSettings] = useState<UserSettings>(() => {
        const saved = localStorage.getItem('userSettings')
        return saved ? JSON.parse(saved) : { examType: 'KPSS', customSubjects: [] }
    })

    useEffect(() => {
        localStorage.setItem('studySessions', JSON.stringify(sessions))
    }, [sessions])

    useEffect(() => {
        localStorage.setItem('studyTodos', JSON.stringify(todos))
    }, [todos])

    useEffect(() => {
        localStorage.setItem('darkMode', JSON.stringify(darkMode))
        document.body.className = darkMode ? 'dark' : ''
    }, [darkMode])

    useEffect(() => {
        localStorage.setItem('userSettings', JSON.stringify(settings))
    }, [settings])

    // --- IMPORT FONKSİYONU ---
    const importData = (data: ImportData) => {
        try {
            if (data.sessions) setSessions(data.sessions)
            if (data.todos) setTodos(data.todos)
            if (data.settings) setSettings(data.settings)
            alert('Veriler başarıyla yüklendi! 🎉')
        } catch (error) {
            alert('Veri yüklenirken hata oluştu. Dosya bozuk olabilir.')
            console.error(error as Error)
        }
    }

    const addSession = (session: StudySession) => {
        setSessions((prev: StudySession[]) => [session, ...prev])
    }

    const deleteSession = (id: string) => {
        setSessions((prev: StudySession[]) => prev.filter(s => s.id !== id))
    }

    const updateSession = (id: string, updatedSession: StudySession) => {
        setSessions((prev: StudySession[]) =>
            prev.map(s => s.id === id ? updatedSession : s)
        )
    }

    const addTodo = (todo: Todo) => {
        setTodos((prev: Todo[]) => [todo, ...prev])
    }

    const toggleTodo = (id: string) => {
        setTodos((prev: Todo[]) =>
            prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
        )
    }

    const deleteTodo = (id: string) => {
        setTodos((prev: Todo[]) => prev.filter(t => t.id !== id))
    }

    const toggleDarkMode = () => {
        setDarkMode((prev: boolean) => !prev)
    }

    const updateSettings = (newSettings: Partial<UserSettings>) => {
        setSettings(prev => ({ ...prev, ...newSettings }))
    }

    const addCustomSubject = (subject: string) => {
        if (subject && !settings.customSubjects.includes(subject)) {
            setSettings(prev => ({
                ...prev,
                customSubjects: [...prev.customSubjects, subject]
            }))
        }
    }

    const removeCustomSubject = (subject: string) => {
        setSettings(prev => ({
            ...prev,
            customSubjects: prev.customSubjects.filter(s => s !== subject)
        }))
    }

    const getSubjects = (): string[] => {
        const baseSubjects = examSubjects[settings.examType] || []
        return [...baseSubjects, ...settings.customSubjects]
    }

    const getSubjectColor = (subject: string): string => {
        if (subjectColorMap[subject]) return subjectColorMap[subject]
        const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f97316', '#eab308', '#22c55e', '#14b8a6', '#06b6d4', '#3b82f6']
        const index = subject.length % colors.length
        return colors[index]
    }

    // İstatistikler için tarihi düzelt
    const today = getLocalDate()
    const totalMinutes = sessions.reduce((sum, s) => sum + s.duration, 0)
    const todayMinutes = sessions
        .filter(s => s.date === today)
        .reduce((sum, s) => sum + s.duration, 0)

    return (
        <StudyContext.Provider value={{
            sessions,
            todos,
            darkMode,
            settings,
            addSession,
            deleteSession,
            updateSession,
            addTodo,
            toggleTodo,
            deleteTodo,
            toggleDarkMode,
            updateSettings,
            addCustomSubject,
            removeCustomSubject,
            totalMinutes,
            todayMinutes,
            getSubjects,
            getSubjectColor,
            getLocalDate, // Dışa aktarıldı
            importData    // Dışa aktarıldı
        }}>
            {children}
        </StudyContext.Provider>
    )
}

export function useStudy() {
    const context = useContext(StudyContext)
    if (!context) {
        throw new Error('useStudy must be used within StudyProvider')
    }
    return context
}