import { useState } from 'react'
import { useStudy } from '../context/StudyContext'
import { Trash2, History, Edit2, Check, X, Search } from 'lucide-react'
import type { StudySession } from '../types'
import { Card, CardHeader, CardTitle, CardContent } from './ui/card'
import { Button } from './ui/button'
import { Input } from './ui/input'

function SessionList() {
    const { sessions, deleteSession, updateSession, getSubjectColor } = useStudy()
    const [filter, setFilter] = useState('all')
    const [searchTerm, setSearchTerm] = useState('')
    const [editingId, setEditingId] = useState<string | null>(null)
    const [editData, setEditData] = useState<{ duration: string; notes: string }>({ duration: '', notes: '' })

    const subjects = [...new Set(sessions.map(s => s.subject))]

    const filteredSessions = sessions.filter(s => {
        const matchSubject = filter === 'all' || s.subject === filter
        const matchSearch = searchTerm === '' || 
            s.subject.toLowerCase().includes(searchTerm.toLowerCase()) || 
            (s.notes && s.notes.toLowerCase().includes(searchTerm.toLowerCase()))
        return matchSubject && matchSearch
    })

    const startEdit = (session: StudySession) => {
        setEditingId(session.id)
        setEditData({
            duration: session.duration.toString(),
            notes: session.notes || ''
        })
    }

    const cancelEdit = () => {
        setEditingId(null)
        setEditData({ duration: '', notes: '' })
    }

    const saveEdit = (id: string, subject: string, date: string) => {
        if (!editData.duration) return
        updateSession(id, {
            id,
            subject,
            duration: parseInt(editData.duration),
            date,
            notes: editData.notes || undefined
        })
        setEditingId(null)
        setEditData({ duration: '', notes: '' })
    }

    const handleDelete = (id: string) => {
        if (window.confirm('Bu çalışma kaydını silmek istediğine emin misin?')) {
            deleteSession(id)
        }
    }

    if (sessions.length === 0) {
        return (
            <Card className="text-center p-8 text-muted-foreground">
                <div className="flex flex-col items-center gap-2">
                    <History className="h-10 w-10 opacity-20" />
                    <p>📭 Henüz çalışma kaydı yok. Hadi bir tane ekle!</p>
                </div>
            </Card>
        )
    }

    return (
        <Card>
            <CardHeader className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4">
                <CardTitle className="text-lg flex items-center gap-2">
                    <History className="h-5 w-5 text-primary" /> Çalışma Geçmişi
                </CardTitle>
                <div className="flex gap-2 w-full sm:w-auto">
                    <div className="relative flex-1 sm:w-40">
                        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input 
                            placeholder="Ara..." 
                            className="pl-8 h-9" 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <select 
                        className="h-9 rounded-md border border-input bg-background px-3 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring"
                        value={filter} 
                        onChange={(e) => setFilter(e.target.value)}
                    >
                        <option value="all">Tüm Dersler</option>
                        {subjects.map(subject => (
                            <option key={subject} value={subject}>{subject}</option>
                        ))}
                    </select>
                </div>
            </CardHeader>
            <CardContent>
                <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                    {filteredSessions.length === 0 ? (
                        <p className="text-center text-muted-foreground text-sm py-4">Kayıt bulunamadı.</p>
                    ) : (
                        filteredSessions.map(session => (
                            <div key={session.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3 rounded-lg border bg-card hover:shadow-sm transition-all">
                                {editingId === session.id ? (
                                    <div className="flex flex-1 items-center gap-2 w-full">
                                        <div className="flex-1 flex gap-2">
                                            <Input
                                                type="number"
                                                className="w-20 h-8"
                                                value={editData.duration}
                                                onChange={(e) => setEditData({ ...editData, duration: e.target.value })}
                                                placeholder="Süre"
                                            />
                                            <Input
                                                type="text"
                                                className="flex-1 h-8"
                                                value={editData.notes}
                                                onChange={(e) => setEditData({ ...editData, notes: e.target.value })}
                                                placeholder="Notlar"
                                            />
                                        </div>
                                        <div className="flex gap-1">
                                            <Button size="icon" variant="ghost" className="h-8 w-8 text-green-600" onClick={() => saveEdit(session.id, session.subject, session.date)}>
                                                <Check className="h-4 w-4" />
                                            </Button>
                                            <Button size="icon" variant="ghost" className="h-8 w-8 text-red-600" onClick={cancelEdit}>
                                                <X className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <div className="flex items-center gap-3 flex-1">
                                            <span 
                                                className="px-3 py-1 rounded-full text-white text-xs font-medium shadow-sm" 
                                                style={{ background: getSubjectColor(session.subject) }}
                                            >
                                                {session.subject}
                                            </span>
                                            <div className="flex flex-col">
                                                <span className="text-sm font-bold">{session.duration} dk</span>
                                                <span className="text-xs text-muted-foreground">{session.date}</span>
                                            </div>
                                            {session.notes && (
                                                <span className="hidden sm:inline-block text-sm text-muted-foreground ml-2 border-l pl-2 italic truncate max-w-[200px]">
                                                    {session.notes}
                                                </span>
                                            )}
                                        </div>
                                        <div className="flex gap-1 ml-auto">
                                            <Button size="icon" variant="ghost" className="h-8 w-8 text-primary opacity-50 hover:opacity-100" onClick={() => startEdit(session)}>
                                                <Edit2 className="h-3.5 w-3.5" />
                                            </Button>
                                            <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive opacity-50 hover:opacity-100" onClick={() => handleDelete(session.id)}>
                                                <Trash2 className="h-3.5 w-3.5" />
                                            </Button>
                                        </div>
                                        {/* Mobile notes view */}
                                        {session.notes && (
                                            <div className="w-full sm:hidden text-xs text-muted-foreground mt-1 border-t pt-1">
                                                {session.notes}
                                            </div>
                                        )}
                                    </>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </CardContent>
        </Card>
    )
}

export default SessionList