import { useState, useRef } from 'react'
import { useStudy } from '../context/StudyContext'
import { Settings, Plus, X, Check, Download, Upload } from 'lucide-react'
import type { ExamType } from '../types'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Card, CardContent } from './ui/card'
import { cn } from '../lib/utils'

function SettingsPanel() {
    const {
        settings,
        updateSettings,
        addCustomSubject,
        removeCustomSubject,
        getSubjects,
        sessions,
        todos,
        importData
    } = useStudy()

    const [isOpen, setIsOpen] = useState(false)
    const [newSubject, setNewSubject] = useState('')
    const fileInputRef = useRef<HTMLInputElement>(null)

    const examTypes: { value: ExamType; label: string; desc: string }[] = [
        { value: 'YKS', label: 'YKS', desc: 'Üniversite Sınavı' },
        { value: 'LGS', label: 'LGS', desc: 'Liseye Geçiş' },
        { value: 'KPSS', label: 'KPSS', desc: 'Kamu Personeli' },
        { value: 'ALES', label: 'ALES', desc: 'Akademik Personel' },
        { value: 'DGS', label: 'DGS', desc: 'Dikey Geçiş' },
        { value: 'OZEL', label: 'Özel', desc: 'Kendi Derslerim' },
    ]

    const handleAddSubject = () => {
        if (newSubject.trim()) {
            addCustomSubject(newSubject.trim())
            setNewSubject('')
        }
    }

    const handleExport = () => {
        const data = {
            sessions,
            todos,
            settings,
            exportDate: new Date().toISOString()
        }
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `study-backup-${new Date().toISOString().split('T')[0]}.json`
        a.click()
        URL.revokeObjectURL(url)
    }

    const handleImportClick = () => {
        fileInputRef.current?.click()
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        const reader = new FileReader()
        reader.onload = (event) => {
            try {
                const json = JSON.parse(event.target?.result as string)
                if (window.confirm('Mevcut verilerin üzerine yedek dosyasını yüklemek istiyor musun?')) {
                    importData(json)
                    setIsOpen(false)
                }
            } catch {
                alert('Dosya formatı hatalı!')
            }
        }
        reader.readAsText(file)
        e.target.value = ''
    }

    return (
        <>
            <Button
                variant="outline"
                size="icon"
                className="fixed top-5 left-5 z-50 rounded-full h-12 w-12 shadow-lg bg-background"
                onClick={() => setIsOpen(true)}
            >
                <Settings className="h-6 w-6 text-primary" />
            </Button>

            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <Card className="w-full max-w-lg max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in duration-200">
                        <div className="flex justify-between items-center p-6 border-b sticky top-0 bg-card z-10">
                            <h2 className="text-xl font-bold flex items-center gap-2">
                                <Settings className="h-5 w-5 text-primary" /> Ayarlar
                            </h2>
                            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                                <X className="h-5 w-5" />
                            </Button>
                        </div>

                        <CardContent className="space-y-6 pt-6">
                            {/* Veri Yönetimi */}
                            <div className="space-y-3">
                                <h3 className="font-semibold text-lg border-b pb-2">💾 Veri Yönetimi</h3>
                                <div className="flex gap-3">
                                    <Button onClick={handleExport} className="flex-1 bg-blue-600 hover:bg-blue-700">
                                        <Download className="mr-2 h-4 w-4" /> Yedekle
                                    </Button>
                                    <Button onClick={handleImportClick} className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                                        <Upload className="mr-2 h-4 w-4" /> Geri Yükle
                                    </Button>
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        className="hidden"
                                        accept=".json"
                                        onChange={handleFileChange}
                                    />
                                </div>
                            </div>

                            {/* Sınav Türü */}
                            <div className="space-y-3">
                                <h3 className="font-semibold text-lg border-b pb-2">📚 Sınav Türü</h3>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                    {examTypes.map(exam => (
                                        <div
                                            key={exam.value}
                                            onClick={() => updateSettings({ examType: exam.value })}
                                            className={cn(
                                                "cursor-pointer p-3 rounded-lg border-2 text-center transition-all relative hover:border-primary/50",
                                                settings.examType === exam.value
                                                    ? "border-primary bg-primary/5"
                                                    : "border-muted hover:bg-muted/50"
                                            )}
                                        >
                                            <span className="block font-bold text-sm">{exam.label}</span>
                                            <span className="block text-xs text-muted-foreground">{exam.desc}</span>
                                            {settings.examType === exam.value && (
                                                <div className="absolute top-1 right-1 text-primary">
                                                    <Check className="h-3 w-3" />
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Özel Ders Ekle */}
                            <div className="space-y-3">
                                <h3 className="font-semibold text-lg border-b pb-2">➕ Özel Ders Ekle</h3>
                                <p className="text-sm text-muted-foreground">Kendi derslerini ekleyebilirsin.</p>
                                <div className="flex gap-2">
                                    <Input
                                        placeholder="Ders adı..."
                                        value={newSubject}
                                        onChange={e => setNewSubject(e.target.value)}
                                        onKeyPress={e => e.key === 'Enter' && handleAddSubject()}
                                    />
                                    <Button onClick={handleAddSubject} size="icon">
                                        <Plus className="h-4 w-4" />
                                    </Button>
                                </div>

                                {settings.customSubjects.length > 0 && (
                                    <div className="flex flex-wrap gap-2 mt-2">
                                        {settings.customSubjects.map(subject => (
                                            <div key={subject} className="flex items-center gap-1 bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300 px-3 py-1 rounded-full text-sm">
                                                {subject}
                                                <button onClick={() => removeCustomSubject(subject)} className="hover:text-red-500">
                                                    <X className="h-3 w-3" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Mevcut Dersler */}
                            <div className="space-y-3">
                                <h3 className="font-semibold text-lg border-b pb-2">📋 Mevcut Dersler</h3>
                                <div className="flex flex-wrap gap-2">
                                    {getSubjects().map(subject => (
                                        <span key={subject} className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-xs font-medium border">
                                            {subject}
                                        </span>
                                    ))}
                                    {getSubjects().length === 0 && (
                                        <p className="text-muted-foreground text-sm italic">Henüz ders eklenmedi</p>
                                    )}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}
        </>
    )
}

export default SettingsPanel