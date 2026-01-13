import { Target, Award, Clock } from 'lucide-react'
import { useStudy } from '../context/StudyContext'
import { Card, CardContent } from './ui/card'

interface HeaderProps {
    totalMinutes: number
    todayMinutes: number
}

const examLabels: Record<string, string> = {
    'KPSS': 'KPSS Hazırlık',
    'YKS': 'YKS Hazırlık',
    'LGS': 'LGS Hazırlık',
    'ALES': 'ALES Hazırlık',
    'DGS': 'DGS Hazırlık',
    'OZEL': 'Kişisel Çalışma'
}

function Header({ totalMinutes, todayMinutes }: HeaderProps) {
    const { settings } = useStudy()

    const formatTime = (mins: number) => {
        const hours = Math.floor(mins / 60)
        const minutes = mins % 60
        if (hours === 0) return `${minutes} dk`
        return `${hours} sa ${minutes} dk`
    }

    return (
        <div className="flex flex-col space-y-6 text-center md:text-left">
            <div className="flex flex-col md:flex-row justify-between items-center bg-card p-6 rounded-xl border shadow-sm">
                <div>
                    <h1 className="text-4xl font-extrabold tracking-tight text-primary">StudyWithMe</h1>
                    <p className="text-muted-foreground mt-2 text-lg">
                        {examLabels[settings.examType] || 'Çalışma Takip Sistemi'}
                    </p>
                </div>

                <div className="flex gap-4 mt-6 md:mt-0 flex-wrap justify-center">
                    <Card className="bg-gradient-to-br from-emerald-500 to-teal-500 border-none text-white shadow-lg transform hover:scale-105 transition-transform duration-200">
                        <CardContent className="flex flex-col items-center justify-center p-4 w-32 h-32">
                            <Target className="w-8 h-8 mb-2 opacity-90" />
                            <span className="text-xs font-medium opacity-90 uppercase tracking-wider">Bugün</span>
                            <span className="text-2xl font-bold mt-1">{formatTime(todayMinutes)}</span>
                        </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-violet-500 to-purple-500 border-none text-white shadow-lg transform hover:scale-105 transition-transform duration-200">
                        <CardContent className="flex flex-col items-center justify-center p-4 w-32 h-32">
                            <Award className="w-8 h-8 mb-2 opacity-90" />
                            <span className="text-xs font-medium opacity-90 uppercase tracking-wider">Toplam</span>
                            <span className="text-2xl font-bold mt-1">{formatTime(totalMinutes)}</span>
                        </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-pink-500 to-rose-500 border-none text-white shadow-lg transform hover:scale-105 transition-transform duration-200">
                        <CardContent className="flex flex-col items-center justify-center p-4 w-32 h-32">
                            <Clock className="w-8 h-8 mb-2 opacity-90" />
                            <span className="text-xs font-medium opacity-90 uppercase tracking-wider">Oturum</span>
                            <span className="text-2xl font-bold mt-1">{Math.floor(totalMinutes / 45)}</span>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}

export default Header