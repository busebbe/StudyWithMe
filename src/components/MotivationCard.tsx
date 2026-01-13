import { useState } from 'react'
import { useStudy } from '../context/StudyContext'
import { Card, CardContent } from './ui/card'
import { Flame, Snowflake } from 'lucide-react'

const quotes = [
    { text: "Başarı, her gün tekrarlanan küçük çabaların toplamıdır.", author: "Robert Collier" },
    { text: "Bugün zor olanı yap ki yarın kolay olsun.", author: "Jim Rohn" },
    { text: "Öğrenmenin sınırı yoktur.", author: "Konfüçyüs" },
    { text: "Her uzman bir zamanlar acemiydi.", author: "Helen Hayes" },
    { text: "Kendine inan, yarının başarısı bugünün çabasındadır.", author: "Anonim" },
    { text: "Başarısızlık, başarıya giden yolda sadece bir moladan ibarettir.", author: "Zig Ziglar" },
    { text: "Bugün okuduğun sayfalar, yarının başarısını yazar.", author: "Anonim" },
    { text: "Azim ve kararlılık her şeyin üstesinden gelir.", author: "Leonardo da Vinci" },
]

function MotivationCard() {
    const { sessions, todayMinutes } = useStudy()

    const calculateStreak = () => {
        const uniqueDates = [...new Set(sessions.map(s => s.date))].sort().reverse()
        let streak = 0
        const today = new Date()

        for (let i = 0; i < uniqueDates.length; i++) {
            const checkDate = new Date(today)
            checkDate.setDate(checkDate.getDate() - i)
            const dateStr = checkDate.toISOString().split('T')[0]

            if (uniqueDates.includes(dateStr)) {
                streak++
            } else if (i > 0) {
                break
            }
        }
        return streak
    }

    const streak = calculateStreak()

    const [quote] = useState(() => quotes[Math.floor(Math.random() * quotes.length)])

    const getMotivationEmoji = () => {
        if (todayMinutes >= 120) return '🔥'
        if (todayMinutes >= 60) return '💪'
        if (todayMinutes >= 30) return '👍'
        return '🌱'
    }

    const getStreakMessage = () => {
        if (streak >= 30) return '🏆 Efsane! 30 gün streak!'
        if (streak >= 14) return '⭐ Muhteşem! 2 hafta üst üste!'
        if (streak >= 7) return '🔥 Harika! 1 hafta streak!'
        if (streak >= 3) return '💪 İyi gidiyorsun!'
        if (streak >= 1) return '🌱 Başlangıç güzel!'
        return '📚 Bugün başla!'
    }

    return (
        <Card className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white border-none h-full shadow-lg">
            <CardContent className="p-6 flex flex-col justify-between h-full">
                <div className="flex items-center justify-between border-b border-white/20 pb-4">
                    <div className="flex items-center gap-3">
                        <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm">
                            {streak > 0 ? <Flame className="h-6 w-6 text-orange-300 fill-orange-300" /> : <Snowflake className="h-6 w-6 text-blue-200" />}
                        </div>
                        <div>
                            <div className="text-2xl font-bold leading-none">{streak}</div>
                            <div className="text-xs text-white/80 uppercase tracking-wider font-medium">Gün Streak</div>
                        </div>
                    </div>
                    <div className="bg-white/20 px-3 py-1 rounded-full text-xs backdrop-blur-sm font-medium">
                        {getStreakMessage()}
                    </div>
                </div>

                <div className="py-4">
                    <p className="text-lg italic font-light leading-relaxed opacity-95">"{quote.text}"</p>
                    <p className="text-right text-sm font-medium mt-2 opacity-80">— {quote.author}</p>
                </div>

                <div className="flex items-center gap-3 bg-black/10 p-3 rounded-lg backdrop-blur-sm mt-auto">
                    <span className="text-2xl">{getMotivationEmoji()}</span>
                    <span className="font-medium">
                        {todayMinutes >= 120 ? 'Bugün ateştesin!' :
                            todayMinutes >= 60 ? 'Harika gidiyorsun!' :
                                todayMinutes >= 30 ? 'İyi başlangıç!' :
                                    'Hadi başlayalım!'}
                    </span>
                </div>
            </CardContent>
        </Card>
    )
}

export default MotivationCard