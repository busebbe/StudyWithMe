import CalendarHeatmap from 'react-calendar-heatmap'
import 'react-calendar-heatmap/dist/styles.css'
import { useStudy } from '../context/StudyContext'
import { Calendar } from 'lucide-react'
import { useState, useEffect } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from './ui/card'

interface HeatmapValue {
    date: string
    count: number
}

function ActivityHeatmap() {
    const { sessions } = useStudy()
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768)
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    const today = new Date()

    const startDate = isMobile
        ? new Date(today.getFullYear(), today.getMonth(), today.getDate() - 30)
        : new Date(today.getFullYear(), today.getMonth() - 6, today.getDate())

    const dailyData = sessions.reduce((acc, session) => {
        acc[session.date] = (acc[session.date] || 0) + session.duration
        return acc
    }, {} as Record<string, number>)

    const heatmapData: HeatmapValue[] = Object.entries(dailyData).map(([date, count]) => ({
        date,
        count
    }))

    const getClassForValue = (value: HeatmapValue | null): string => {
        if (!value || !value.count) return 'color-empty'
        if (value.count < 30) return 'color-scale-1'
        if (value.count < 60) return 'color-scale-2'
        if (value.count < 120) return 'color-scale-3'
        return 'color-scale-4'
    }

    const getTitleForValue = (value: HeatmapValue | null): string => {
        if (!value || !value.date) return 'Veri yok'
        return `${value.date}: ${value.count || 0} dakika`
    }

    return (
        <Card>
            <style>{`
                .react-calendar-heatmap text {
                    font-size: 10px;
                    fill: hsl(var(--muted-foreground));
                }
                .react-calendar-heatmap .color-empty {
                    fill: hsl(var(--muted));
                }
                .react-calendar-heatmap .color-scale-1 { fill: #d1fae5; }
                .react-calendar-heatmap .color-scale-2 { fill: #6ee7b7; }
                .react-calendar-heatmap .color-scale-3 { fill: #10b981; }
                .react-calendar-heatmap .color-scale-4 { fill: #047857; }
                
                .dark .react-calendar-heatmap .color-empty {
                    fill: hsl(var(--muted));
                }
                .dark .react-calendar-heatmap .color-scale-1 { fill: #064e3b; }
                .dark .react-calendar-heatmap .color-scale-2 { fill: #065f46; }
                .dark .react-calendar-heatmap .color-scale-3 { fill: #10b981; }
                .dark .react-calendar-heatmap .color-scale-4 { fill: #34d399; }
            `}</style>
            <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" /> Aktivite Haritası
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                    {isMobile ? 'Son 30 gün' : 'Son 6 ay'} - Zinciri kırma! 🔥
                </p>
            </CardHeader>
            <CardContent>
                <div className="w-full overflow-x-auto pb-2">
                    <CalendarHeatmap
                        startDate={startDate}
                        endDate={today}
                        values={heatmapData}
                        classForValue={getClassForValue as (value: unknown) => string}
                        showWeekdayLabels={true}
                        titleForValue={getTitleForValue as (value: unknown) => string}
                        gutterSize={3}
                    />
                </div>
                <div className="flex items-center justify-end gap-2 text-xs text-muted-foreground mt-2">
                    <span>Az</span>
                    <div className="w-3 h-3 rounded-sm bg-[#d1fae5] dark:bg-[#064e3b]"></div>
                    <div className="w-3 h-3 rounded-sm bg-[#6ee7b7] dark:bg-[#065f46]"></div>
                    <div className="w-3 h-3 rounded-sm bg-[#10b981] dark:bg-[#10b981]"></div>
                    <div className="w-3 h-3 rounded-sm bg-[#047857] dark:bg-[#34d399]"></div>
                    <span>Çok</span>
                </div>
            </CardContent>
        </Card>
    )
}

export default ActivityHeatmap