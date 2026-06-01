import React from 'react'
import { BsMoon, BsSun } from 'react-icons/bs'

export default function Navbar({theme, onToggleTheme}){
  const isDark = theme === 'dark'

  return (
    <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between py-4 border-b border-slate-200 dark:border-slate-700">
      <div>
        <h1 className="text-2xl font-semibold">TaskFlow</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">Manage tasks with ease</p>
      </div>
      <button type="button" onClick={onToggleTheme} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800">
        {isDark ? <BsMoon /> : <BsSun />}
        {isDark ? 'Dark Mode' : 'Light Mode'}
      </button>
    </header>
  )
}
