import React, { useState } from 'react'
import { createTask } from '../utils/taskHelpers'

export default function TaskForm({onAdd}){
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [priority, setPriority] = useState('low')

  const submit = e =>{
    e.preventDefault()
    if(!title.trim()) return
    const task = createTask({title: title.trim(), description: description.trim(), dueDate, priority})
    onAdd(task)
    setTitle(''); setDescription(''); setDueDate(''); setPriority('low')
  }

  return (
    <form onSubmit={submit} className="bg-white p-4 rounded shadow transition-colors duration-300 dark:bg-slate-800">
      <h3 className="font-semibold mb-2 text-slate-900 dark:text-slate-100">New Task</h3>
      <input value={title} onChange={e=> setTitle(e.target.value)} placeholder="Title" className="w-full mb-2 px-3 py-2 border border-slate-300 bg-white text-slate-900 rounded transition-colors duration-300 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
      <textarea value={description} onChange={e=> setDescription(e.target.value)} placeholder="Description" className="w-full mb-2 px-3 py-2 border border-slate-300 bg-white text-slate-900 rounded transition-colors duration-300 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
      <div className="flex flex-col gap-2 sm:flex-row">
        <input type="date" value={dueDate} onChange={e=> setDueDate(e.target.value)} className="px-3 py-2 border border-slate-300 rounded bg-white text-slate-900 transition-colors duration-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
        <select value={priority} onChange={e=> setPriority(e.target.value)} className="px-3 py-2 border border-slate-300 rounded bg-white text-slate-900 transition-colors duration-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button className="ml-auto bg-sky-600 text-white px-4 py-2 rounded">Add</button>
      </div>
    </form>
  )
}
