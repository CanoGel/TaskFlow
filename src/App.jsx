import React from 'react'
import Home from './pages/Home'

export default function App(){
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <Home />
    </div>
  )
}
