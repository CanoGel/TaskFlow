import React from 'react'
import TaskItem from './TaskItem'

export default function TaskList({tasks=[], onToggle, onDelete, onUpdate}){
  if(tasks.length === 0) return <div className="text-center py-6 text-slate-500">No tasks found</div>
  return (
    <div className="space-y-3">
      {tasks.map(t=> (
        <TaskItem key={t.id} task={t} onToggle={onToggle} onDelete={onDelete} onUpdate={onUpdate} />
      ))}
    </div>
  )
}
