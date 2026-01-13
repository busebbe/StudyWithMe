import { useState } from 'react'
import { useStudy } from '../context/StudyContext'
import { Plus, Check, Trash2, ListChecks } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from './ui/card'
import { Button } from './ui/button'
import { Input } from './ui/input'
import type { Todo } from '../types'
import { cn } from '../lib/utils'

function TodoList() {
    const { todos, addTodo, toggleTodo, deleteTodo, getLocalDate } = useStudy()
    const [newTodo, setNewTodo] = useState('')

    const today = getLocalDate()
    const todayTodos = todos.filter(t => t.date === today)
    const completedCount = todayTodos.filter(t => t.completed).length

    const handleAdd = (e: React.FormEvent) => {
        e.preventDefault()
        if (!newTodo.trim()) return

        const todo: Todo = {
            id: Date.now().toString(),
            text: newTodo,
            completed: false,
            date: today
        }
        addTodo(todo)
        setNewTodo('')
    }

    return (
        <Card className="h-full flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <ListChecks className="h-4 w-4 text-primary" /> Bugünün Görevleri
                </CardTitle>
                <div className="bg-primary/10 text-primary px-2 py-0.5 rounded-full text-xs font-bold">
                    {completedCount}/{todayTodos.length}
                </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col gap-3">
                <form className="flex gap-2" onSubmit={handleAdd}>
                    <Input
                        type="text"
                        placeholder="Görev ekle..."
                        value={newTodo}
                        onChange={(e) => setNewTodo(e.target.value)}
                        className="h-9"
                    />
                    <Button type="submit" size="icon" className="h-9 w-9 shrink-0">
                        <Plus className="h-4 w-4" />
                    </Button>
                </form>

                <div className="flex-1 overflow-y-auto max-h-[150px] space-y-2 pr-1 custom-scrollbar">
                    {todayTodos.length === 0 ? (
                        <div className="text-center py-6 text-muted-foreground text-sm flex flex-col items-center gap-2">
                            <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center opacity-50">
                                <ListChecks className="h-4 w-4" />
                            </div>
                            Henüz görev eklenmedi
                        </div>
                    ) : (
                        todayTodos.map(todo => (
                            <div 
                                key={todo.id} 
                                className={cn(
                                    "group flex items-center gap-3 p-2 rounded-md border transition-all hover:bg-muted/50",
                                    todo.completed ? "bg-muted/30 border-transparent" : "bg-card"
                                )}
                            >
                                <button 
                                    className={cn(
                                        "h-5 w-5 rounded border flex items-center justify-center transition-colors",
                                        todo.completed ? "bg-primary border-primary text-primary-foreground" : "border-muted-foreground/30 hover:border-primary"
                                    )}
                                    onClick={() => toggleTodo(todo.id)}
                                >
                                    {todo.completed && <Check className="h-3.5 w-3.5" />}
                                </button>
                                
                                <span className={cn(
                                    "flex-1 text-sm truncate transition-all",
                                    todo.completed ? "text-muted-foreground line-through decoration-muted-foreground/50" : "text-foreground"
                                )}>
                                    {todo.text}
                                </span>
                                
                                <Button 
                                    variant="ghost" 
                                    size="icon" 
                                    className="h-6 w-6 opacity-0 group-hover:opacity-100 text-destructive hover:text-destructive hover:bg-destructive/10 transition-opacity"
                                    onClick={() => deleteTodo(todo.id)}
                                >
                                    <Trash2 className="h-3 w-3" />
                                </Button>
                            </div>
                        ))
                    )}
                </div>
            </CardContent>
        </Card>
    )
}

export default TodoList