import type { ExamType } from "../types"

// Sınav türlerine göre dersler
export const examSubjects: Record<ExamType, string[]> = {
    'KPSS': ['Türkçe', 'Matematik', 'Tarih', 'Coğrafya', 'Vatandaşlık', 'Güncel Bilgiler'],
    'YKS': ['Türkçe', 'Matematik', 'Fizik', 'Kimya', 'Biyoloji', 'Tarih', 'Coğrafya', 'Felsefe', 'Din Kültürü', 'İngilizce'],
    'LGS': ['Türkçe', 'Matematik', 'Fen Bilimleri', 'Sosyal Bilgiler', 'İngilizce', 'Din Kültürü'],
    'ALES': ['Türkçe', 'Matematik', 'Sözel Mantık', 'Sayısal Mantık'],
    'DGS': ['Türkçe', 'Matematik', 'Sözel Yetenek', 'Sayısal Yetenek'],
    'OZEL': []
}

// Ders renkleri
export const subjectColorMap: Record<string, string> = {
    'Türkçe': '#8b5cf6',
    'Matematik': '#3b82f6',
    'Tarih': '#f97316',
    'Coğrafya': '#10b981',
    'Vatandaşlık': '#ec4899',
    'Güncel Bilgiler': '#6366f1',
    'Fizik': '#06b6d4',
    'Kimya': '#84cc16',
    'Biyoloji': '#14b8a6',
    'Felsefe': '#a855f7',
    'Din Kültürü': '#eab308',
    'İngilizce': '#ef4444',
    'Fen Bilimleri': '#22c55e',
    'Sosyal Bilgiler': '#f59e0b',
    'Sözel Mantık': '#7c3aed',
    'Sayısal Mantık': '#2563eb',
    'Sözel Yetenek': '#c026d3',
    'Sayısal Yetenek': '#0891b2',
    'Pomodoro': '#ef4444',
}