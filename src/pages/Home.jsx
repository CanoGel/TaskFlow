import React, { useState, useMemo, useEffect } from 'react'
import Navbar from '../components/Navbar'
import TaskForm from '../components/TaskForm'
import TaskList from '../components/TaskList'
import SearchBar from '../components/SearchBar'
import FilterButtons from '../components/FilterButtons'
import StatsDashboard from '../components/StatsDashboard'
import useLocalStorage from '../hooks/useLocalStorage'
import { filterTasks } from '../utils/taskHelpers'

export default function Home(){
  const [tasks, setTasks] = useLocalStorage('tasks', [])
  const [theme, setTheme] = useLocalStorage('theme', 'light')
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(()=>{
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const toggleTheme = ()=> setTheme(theme === 'dark' ? 'light' : 'dark')

  const addTask = (task) => setTasks([task, ...tasks])
  const updateTask = (id, patch) => setTasks(tasks.map(t=> t.id===id? {...t,...patch}: t))
  const deleteTask = (id) => setTasks(tasks.filter(t=> t.id!==id))

  const visible = useMemo(()=> filterTasks(tasks, {query, filter}), [tasks, query, filter])

  return (
    <div className="container mx-auto p-4 text-slate-900 dark:text-slate-100">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-1">
          <StatsDashboard tasks={tasks} />
          <div className="mt-6">
            <TaskForm onAdd={addTask} />
          </div>
        </div>
        <div className="lg:col-span-2">
          <div className="flex flex-col gap-4">
            <SearchBar value={query} onChange={setQuery} />
            <FilterButtons value={filter} onChange={setFilter} />
            <TaskList tasks={visible} onToggle={(id, status)=> updateTask(id,{status})} onDelete={deleteTask} onUpdate={updateTask} />
          </div>
        </div>
      </div>
    </div>
  )
}
