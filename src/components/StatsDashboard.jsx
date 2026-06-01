import React, { useMemo } from 'react'

export default function StatsDashboard({tasks=[]}){
  const stats = useMemo(()=>{
    const total = tasks.length
    const completed = tasks.filter(t=> t.status==='completed').length
    const pending = total - completed
    const rate = total? Math.round((completed/total)*100):0
    return {total, completed, pending, rate}
  },[tasks])

  return (
    <div className="bg-white p-4 rounded shadow transition-colors duration-300 dark:bg-slate-800">
      <h3 className="font-semibold mb-2 text-slate-900 dark:text-slate-100">Summary</h3>
      <div className="grid grid-cols-2 gap-2 text-sm">
        <div className="p-2 bg-slate-50 rounded dark:bg-slate-900">Total<br/><strong>{stats.total}</strong></div>
        <div className="p-2 bg-slate-50 rounded dark:bg-slate-900">Completed<br/><strong>{stats.completed}</strong></div>
        <div className="p-2 bg-slate-50 rounded dark:bg-slate-900">Pending<br/><strong>{stats.pending}</strong></div>
        <div className="p-2 bg-slate-50 rounded dark:bg-slate-900">Completion<br/><strong>{stats.rate}%</strong></div>
      </div>
    </div>
  )
}
