import React from 'react'

const options = [
  {key:'all', label:'All'},
  {key:'completed', label:'Completed'},
  {key:'pending', label:'Pending'},
  {key:'high', label:'High Priority'},
  {key:'medium', label:'Medium Priority'},
  {key:'low', label:'Low Priority'},
]

export default function FilterButtons({value, onChange}){
  return (
    <div className="flex flex-wrap gap-2">
      {options.map(o=> (
        <button key={o.key} onClick={()=> onChange(o.key)} className={`px-3 py-1 rounded text-sm transition ${value===o.key? 'bg-sky-600 text-white border-sky-600':'bg-white border border-slate-300 text-slate-700 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-200'}`}>
          {o.label}
        </button>
      ))}
    </div>
  )
}
