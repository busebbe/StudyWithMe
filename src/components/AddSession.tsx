import { useState } from 'react'
import { useStudy } from '../context/StudyContext'
import type { StudySession } from '../types'
import { Plus } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from './ui/card'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { cn } from '../lib/utils'

function AddSession() {
    const { addSession, getSubjects, getLocalDate } = useStudy()
    const [subject, setSubject] = useState('')
    const [duration, setDuration] = useState('')
    const [notes, setNotes] = useState('')

    const subjects = getSubjects()

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if (!subject || !duration) return

        const newSession: StudySession = {
            id: Date.now().toString(),
            subject,
            duration: parseInt(duration),
            date: getLocalDate(),
            notes: notes || undefined
        }

        addSession(newSession)
        setSubject('')
        setDuration('')
        setNotes('')
    }

    return (
        <Card className="h-full">
            <CardHeader className="pb-4">
                <CardTitle className="text-lg flex items-center gap-2">
                    <Plus className="h-5 w-5 text-primary" /> Yeni Çalışma Ekle
                </CardTitle>
            </CardHeader>
            <CardContent>
                <form className="space-y-4" onSubmit={handleSubmit}>
                    <div className="space-y-2">
                        <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            Ders
                        </label>
                        <select 
                            className={cn(
                                "flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
                                !subject && "text-muted-foreground"
                            )}
                            value={subject} 
                            onChange={(e) => setSubject(e.target.value)}
                        >
                            <option value="" disabled>Ders seçin...</option>
                            {subjects.map(s => (
                                <option key={s} value={s} className="text-foreground">{s}</option>
                            ))}
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium leading-none">
                            Süre (dakika)
                        </label>
                        <Input
                            type="number"
                            placeholder="Örn: 45"
                            value={duration}
                            onChange={(e) => setDuration(e.target.value)}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium leading-none">
                            Notlar (opsiyonel)
                        </label>
                        <Input
                            type="text"
                            placeholder="Konu, sayfa vs."
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                        />
                    </div>

                    <Button type="submit" className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-bold transition-all transform hover:scale-[1.02]">
                        Kaydet
                    </Button>
                </form>
            </CardContent>
        </Card>
    )
}

export default AddSession