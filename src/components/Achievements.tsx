import { useStudy } from '../context/StudyContext'
import { Card, CardHeader, CardTitle, CardContent } from './ui/card'
import { cn } from '../lib/utils'

function Achievements() {
    const { sessions, totalMinutes } = useStudy()

    const uniqueDays = new Set(sessions.map(s => s.date)).size
    const uniqueSubjects = new Set(sessions.map(s => s.subject)).size

    const achievements = [
        {
            id: 'first',
            icon: '🎯',
            title: 'İlk Adım',
            desc: 'İlk çalışmanı kaydet',
            unlocked: sessions.length >= 1
        },
        {
            id: 'ten',
            icon: '📚',
            title: 'Kitap Kurdu',
            desc: '10 çalışma tamamla',
            unlocked: sessions.length >= 10
        },
        {
            id: 'hour',
            icon: '⏰',
            title: 'Bir Saat',
            desc: 'Toplam 1 saat çalış',
            unlocked: totalMinutes >= 60
        },
        {
            id: 'fivehour',
            icon: '🏅',
            title: 'Maraton',
            desc: 'Toplam 5 saat çalış',
            unlocked: totalMinutes >= 300
        },
        {
            id: 'tenhour',
            icon: '🏆',
            title: 'Şampiyon',
            desc: 'Toplam 10 saat çalış',
            unlocked: totalMinutes >= 600
        },
        {
            id: 'week',
            icon: '📅',
            title: 'Düzenli',
            desc: '7 farklı gün çalış',
            unlocked: uniqueDays >= 7
        },
        {
            id: 'multi',
            icon: '🎨',
            title: 'Çok Yönlü',
            desc: '5 farklı ders çalış',
            unlocked: uniqueSubjects >= 5
        },
        {
            id: 'fifty',
            icon: '👑',
            title: 'Kral',
            desc: '50 çalışma tamamla',
            unlocked: sessions.length >= 50
        },
    ]

    const unlockedCount = achievements.filter(a => a.unlocked).length

    return (
        <Card className="w-full">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xl font-bold flex items-center gap-2">
                    🏅 Rozetler
                </CardTitle>
                <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold">
                    {unlockedCount} / {achievements.length}
                </div>
            </CardHeader>
            <CardContent className="pt-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-4">
                    {achievements.map(achievement => (
                        <div
                            key={achievement.id}
                            className={cn(
                                "flex flex-col items-center justify-center p-3 rounded-lg border transition-all duration-300",
                                achievement.unlocked 
                                    ? "bg-gradient-to-br from-amber-50 to-orange-50 border-orange-200 scale-100 dark:from-amber-900/20 dark:to-orange-900/20 dark:border-orange-900/50" 
                                    : "bg-muted border-transparent grayscale opacity-50 hover:opacity-75"
                            )}
                            title={achievement.desc}
                        >
                            <span className="text-3xl mb-2 filter drop-shadow-sm">{achievement.icon}</span>
                            <span className={cn(
                                "text-[10px] font-bold text-center uppercase tracking-wide",
                                achievement.unlocked ? "text-orange-600 dark:text-orange-400" : "text-muted-foreground"
                            )}>
                                {achievement.title}
                            </span>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}

export default Achievements