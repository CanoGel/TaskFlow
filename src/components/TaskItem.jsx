import React, { useState } from 'react'

export default function TaskItem({task, onToggle, onDelete, onUpdate}){
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(task.title)
  const [description, setDescription] = useState(task.description)

  const save = ()=>{
    onUpdate(task.id, {title, description})
    setEditing(false)
  }

  return (
    <div className="bg-white p-3 rounded shadow flex gap-3 items-start transition-colors duration-300 dark:bg-slate-800">
      <input type="checkbox" checked={task.status==='completed'} onChange={e=> onToggle(task.id, e.target.checked? 'completed':'pending')} className="mt-1 h-5 w-5 rounded border-slate-300 text-sky-600 focus:ring-sky-500" />
      <div className="flex-1">
        {editing? (
          <div>
            <input value={title} onChange={e=> setTitle(e.target.value)} className="w-full mb-1 px-2 py-1 border border-slate-300 rounded bg-white text-slate-900 transition-colors duration-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
            <textarea value={description} onChange={e=> setDescription(e.target.value)} className="w-full mb-1 px-2 py-1 border border-slate-300 rounded bg-white text-slate-900 transition-colors duration-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
            <div className="flex gap-2">
              <button onClick={save} className="px-3 py-1 bg-green-600 text-white rounded">Save</button>
              <button onClick={()=> setEditing(false)} className="px-3 py-1 border border-slate-300 rounded bg-white text-slate-900 transition-colors duration-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">Cancel</button>
            </div>
          </div>
        ) : (
          <div>
            <div className={`font-medium ${task.status==='completed'? 'line-through text-slate-400 dark:text-slate-500':'text-slate-900 dark:text-slate-100'}`}>{task.title}</div>
            {task.description && <div className="text-sm text-slate-600 dark:text-slate-300">{task.description}</div>}
            <div className="text-xs text-slate-500 mt-1 dark:text-slate-400">Priority: {task.priority} • Due: {task.dueDate||'—'}</div>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-2">
        {!editing && <button onClick={()=> setEditing(true)} className="text-sm text-sky-600">Edit</button>}
        <button onClick={()=> onDelete(task.id)} className="text-sm text-red-600">Delete</button>
      </div>
    </div>
  )
}
