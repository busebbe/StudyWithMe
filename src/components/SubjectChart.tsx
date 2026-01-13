import { useStudy } from '../context/StudyContext'
import { PieChart as PieChartIcon } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from './ui/card'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'

function SubjectChart() {
    const { sessions, getSubjectColor } = useStudy()

    const subjectTotals = sessions.reduce((acc, session) => {
        acc[session.subject] = (acc[session.subject] || 0) + session.duration
        return acc
    }, {} as Record<string, number>)

    const data = Object.entries(subjectTotals)
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value)

    if (sessions.length === 0) return null

    return (
        <Card className="h-full">
            <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                    <PieChartIcon className="h-5 w-5 text-primary" /> Ders Dağılımı
                </CardTitle>
            </CardHeader>
            <CardContent className="h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={40}
                            outerRadius={70}
                            paddingAngle={2}
                            dataKey="value"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={getSubjectColor(entry.name)} />
                            ))}
                        </Pie>
                        <Tooltip 
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            formatter={(value: number | undefined) => [`${value} dk`, 'Süre']}
                        />
                        <Legend wrapperStyle={{ fontSize: '10px' }} />
                    </PieChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    )
}

export default SubjectChart