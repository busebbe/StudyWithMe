// Çalışma seansı verisi
export interface StudySession {
    id: string
    subject: string      // Ders adı (Matematik, Tarih vb.)
    duration: number     // Dakika cinsinden süre
    date: string         // Tarih (2025-12-20 formatında)
    notes?: string       // Opsiyonel notlar
}

// Ders/Konu tanımı
export interface Subject {
    id: string
    name: string         // Ders adı
    color: string        // Renk kodu (#6c5ce7 gibi)
}

export interface Todo {
    id: string
    text: string
    completed: boolean
    date: string
}

export type ExamType = 'KPSS' | 'YKS' | 'LGS' | 'ALES' | 'DGS' | 'OZEL'

export interface UserSettings {
    examType: ExamType
    customSubjects: string[]
}