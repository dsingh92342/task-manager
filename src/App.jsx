import { useEffect, useMemo, useState } from 'react'
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'
import { v4 as uuidv4 } from 'uuid'
import dayjs from 'dayjs'
import './index.css'

const DEFAULT_COLUMNS = [
  { id: 'todo', title: 'To Do' },
  { id: 'inprogress', title: 'In Progress' },
  { id: 'review', title: 'Review' },
  { id: 'done', title: 'Done' },
]

function loadState() {
  try {
    const raw = localStorage.getItem('task-manager-state')
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

function saveState(state) {
  localStorage.setItem('task-manager-state', JSON.stringify(state))
}

function App() {
  const persisted = useMemo(() => loadState(), [])
  const [columns] = useState(DEFAULT_COLUMNS)
  const [tasksByColumn, setTasksByColumn] = useState(
    persisted?.tasksByColumn ?? {
      todo: [],
      inprogress: [],
      review: [],
      done: [],
    },
  )
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [newTaskDescription, setNewTaskDescription] = useState('')
  const [newTaskPriority, setNewTaskPriority] = useState('medium')

  useEffect(() => {
    saveState({ tasksByColumn })
  }, [tasksByColumn])

  function addTask() {
    const title = newTaskTitle.trim()
    if (!title) return
    const task = {
      id: uuidv4(),
      title,
      description: newTaskDescription.trim(),
      priority: newTaskPriority,
      createdAt: Date.now(),
    }
    setTasksByColumn((prev) => ({ ...prev, todo: [task, ...prev.todo] }))
    setNewTaskTitle('')
    setNewTaskDescription('')
    setNewTaskPriority('medium')
  }

  function deleteTask(columnId, taskId) {
    setTasksByColumn((prev) => ({
      ...prev,
      [columnId]: prev[columnId].filter((t) => t.id !== taskId),
    }))
  }

  function onDragEnd(result) {
    const { source, destination } = result
    if (!destination) return

    const fromCol = source.droppableId
    const toCol = destination.droppableId

    if (fromCol === toCol && source.index === destination.index) return

    setTasksByColumn((prev) => {
      const fromTasks = Array.from(prev[fromCol])
      const [moved] = fromTasks.splice(source.index, 1)
      const toTasks = fromCol === toCol ? fromTasks : Array.from(prev[toCol])
      toTasks.splice(destination.index, 0, moved)
      return {
        ...prev,
        [fromCol]: fromCol === toCol ? toTasks : fromTasks,
        [toCol]: toTasks,
      }
    })
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-10 border-b border-neutral-800 bg-neutral-950/80 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-brand-600 grid place-items-center text-white font-bold">TM</div>
            <h1 className="text-lg font-semibold text-white">Task Manager</h1>
          </div>
          <a className="btn" href="https://react.dev" target="_blank" rel="noreferrer">About</a>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl px-4 py-6 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          <div className="lg:col-span-1">
            <section className="card">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-400">New Task</h2>
              <div className="mt-3 space-y-3">
                <input
                  className="input"
                  placeholder="Task title"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                />
                <textarea
                  className="input min-h-[96px]"
                  placeholder="Description"
                  value={newTaskDescription}
                  onChange={(e) => setNewTaskDescription(e.target.value)}
                />
                <div className="flex items-center gap-2">
                  <label className="text-sm text-neutral-400">Priority</label>
                  <select
                    className="input max-w-40"
                    value={newTaskPriority}
                    onChange={(e) => setNewTaskPriority(e.target.value)}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                <button className="btn w-full" onClick={addTask}>Add Task</button>
              </div>
            </section>

            <section className="mt-4 card">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-400">Today</h2>
              <p className="mt-2 text-sm text-neutral-300">{dayjs().format('dddd, MMM D')}</p>
            </section>
          </div>

          <div className="lg:col-span-3">
            <DragDropContext onDragEnd={onDragEnd}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {columns.map((column) => (
                  <Droppable droppableId={column.id} key={column.id}>
                    {(provided) => (
                      <div ref={provided.innerRef} {...provided.droppableProps} className="card min-h-[300px]">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold">{column.title}</h3>
                          <span className="text-xs text-neutral-400">{tasksByColumn[column.id]?.length ?? 0}</span>
                        </div>
                        <div className="mt-3 space-y-3">
                          {tasksByColumn[column.id]?.map((task, index) => (
                            <Draggable draggableId={task.id} index={index} key={task.id}>
                              {(provided, snapshot) => (
                                <div
                                  ref={provided.innerRef}
                                  {...provided.draggableProps}
                                  {...provided.dragHandleProps}
                                  className={`rounded-lg border border-neutral-800 bg-neutral-900 p-3 transition-shadow ${snapshot.isDragging ? 'ring-2 ring-brand-600 shadow-card' : ''}`}
                                >
                                  <div className="flex items-start justify-between gap-3">
                                    <div>
                                      <p className="font-medium">{task.title}</p>
                                      {task.description && (
                                        <p className="mt-1 text-sm text-neutral-400 line-clamp-3">{task.description}</p>
                                      )}
                                      <div className="mt-2 flex items-center gap-2 text-xs text-neutral-400">
                                        <span className={`inline-flex items-center rounded px-2 py-0.5 capitalize ${
                                          task.priority === 'high' ? 'bg-red-500/20 text-red-400' :
                                          task.priority === 'medium' ? 'bg-amber-500/20 text-amber-400' :
                                          'bg-emerald-500/20 text-emerald-400'
                                        }`}>{task.priority}</span>
                                        <span>•</span>
                                        <span>{dayjs(task.createdAt).fromNow?.() || dayjs(task.createdAt).format('MMM D')}</span>
                                      </div>
                                    </div>
                                    <button
                                      className="text-neutral-500 hover:text-red-400"
                                      onClick={() => deleteTask(column.id, task.id)}
                                      title="Delete"
                                    >
                                      ✕
                                    </button>
                                  </div>
                                </div>
                              )}
                            </Draggable>
                          ))}
                          {provided.placeholder}
                        </div>
                      </div>
                    )}
                  </Droppable>
                ))}
              </div>
            </DragDropContext>
          </div>
        </div>
      </main>

      <footer className="border-t border-neutral-800 py-4 text-center text-xs text-neutral-500">
        Built with React + Vite + Tailwind
      </footer>
    </div>
  )
}

export default App
