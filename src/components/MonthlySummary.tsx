import { useStudy } from '../context/StudyContext'
import { Card, CardHeader, CardTitle, CardContent } from './ui/card'
import { Calendar, Clock, BarChart, TrendingUp, TrendingDown } from 'lucide-react'

function MonthlySummary() {
    const { sessions } = useStudy()

    const now = new Date()
    const currentMonth = now.getMonth()
    const currentYear = now.getFullYear()

    const thisMonthSessions = sessions.filter(s => {
        const date = new Date(s.date)
        return date.getMonth() === currentMonth && date.getFullYear() === currentYear
    })

    const thisMonthMinutes = thisMonthSessions.reduce((sum, s) => sum + s.duration, 0)
    const thisMonthDays = new Set(thisMonthSessions.map(s => s.date)).size

    const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1
    const lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear

    const lastMonthSessions = sessions.filter(s => {
        const date = new Date(s.date)
        return date.getMonth() === lastMonth && date.getFullYear() === lastMonthYear
    })

    const lastMonthMinutes = lastMonthSessions.reduce((sum, s) => sum + s.duration, 0)

    const change = lastMonthMinutes > 0
        ? Math.round(((thisMonthMinutes - lastMonthMinutes) / lastMonthMinutes) * 100)
        : thisMonthMinutes > 0 ? 100 : 0

    const formatTime = (mins: number) => {
        const hours = Math.floor(mins / 60)
        const minutes = mins % 60
        if (hours === 0) return `${minutes} dk`
        return `${hours} sa ${minutes} dk`
    }

    const monthNames = [
        'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
        'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
    ]

    return (
        <Card className="h-full">
            <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" /> {monthNames[currentMonth]} Özeti
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="flex flex-col items-center p-2 rounded-lg bg-muted/30">
                        <Clock className="h-6 w-6 mb-2 text-violet-500" />
                        <span className="text-lg font-bold">{formatTime(thisMonthMinutes)}</span>
                        <span className="text-xs text-muted-foreground">Toplam Süre</span>
                    </div>

                    <div className="flex flex-col items-center p-2 rounded-lg bg-muted/30">
                        <Calendar className="h-6 w-6 mb-2 text-blue-500" />
                        <span className="text-lg font-bold">{thisMonthDays}</span>
                        <span className="text-xs text-muted-foreground">Aktif Gün</span>
                    </div>

                    <div className="flex flex-col items-center p-2 rounded-lg bg-muted/30">
                        <BarChart className="h-6 w-6 mb-2 text-orange-500" />
                        <span className={`text-lg font-bold flex items-center gap-1 ${change >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                            {change >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                            {Math.abs(change)}%
                        </span>
                        <span className="text-xs text-muted-foreground">Geçen Aya</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

export default MonthlySummary