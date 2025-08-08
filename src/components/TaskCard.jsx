import { memo, useMemo } from 'react'
import { Trash2, Pencil } from 'lucide-react'

function PriorityPill({ priority }) {
  const cls = useMemo(() => {
    if (priority === 'high') return 'bg-red-500/20 text-red-400'
    if (priority === 'medium') return 'bg-amber-500/20 text-amber-400'
    return 'bg-emerald-500/20 text-emerald-400'
  }, [priority])
  return <span className={`inline-flex items-center rounded px-2 py-0.5 text-xs capitalize ${cls}`}>{priority}</span>
}

function TaskCardBase({ task, onEdit, onDelete }) {
  return (
    <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-medium truncate" title={task.title}>{task.title}</p>
          {task.description && (
            <p className="mt-1 text-sm text-neutral-400 line-clamp-3">{task.description}</p>
          )}
          <div className="mt-2 flex items-center gap-2 text-xs text-neutral-400">
            <PriorityPill priority={task.priority} />
          </div>
        </div>
        <div className="shrink-0 flex items-center gap-2">
          <button className="text-neutral-400 hover:text-indigo-400" title="Edit" onClick={() => onEdit(task)}>
            <Pencil size={16} />
          </button>
          <button className="text-neutral-400 hover:text-red-400" title="Delete" onClick={() => onDelete(task.id)}>
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}

const TaskCard = memo(TaskCardBase, (prev, next) => {
  return (
    prev.task.id === next.task.id &&
    prev.task.title === next.task.title &&
    prev.task.description === next.task.description &&
    prev.task.priority === next.task.priority &&
    prev.onDelete === next.onDelete &&
    prev.onEdit === next.onEdit
  )
})

export default TaskCard 