function genId(){
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2,9)}`
}

export function createTask({title, description, dueDate, priority}){
  return {
    id: genId(),
    title,
    description: description||'',
    status: 'pending',
    priority: priority||'low',
    dueDate: dueDate||null,
    createdAt: new Date().toISOString()
  }
}

export function filterTasks(tasks, {query='', filter='all'}){
  const q = query.trim().toLowerCase()
  return tasks.filter(t=>{
    if(q){
      const inText = (t.title + ' ' + (t.description||'')).toLowerCase().includes(q)
      if(!inText) return false
    }
    if(filter === 'all') return true
    if(filter === 'completed') return t.status === 'completed'
    if(filter === 'pending') return t.status === 'pending'
    if(filter === 'high') return t.priority === 'high'
    if(filter === 'medium') return t.priority === 'medium'
    if(filter === 'low') return t.priority === 'low'
    return true
  })
}
