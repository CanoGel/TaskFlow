import React from 'react'

export default function SearchBar({value, onChange}){
  return (
    <div>
      <input value={value} onChange={e=> onChange(e.target.value)} placeholder="Search tasks..." className="w-full px-3 py-2 border border-slate-300 rounded bg-white text-slate-900 focus:outline-none transition-colors duration-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
    </div>
  )
}
