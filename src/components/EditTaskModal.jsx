import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'

export default function EditTaskModal({ open, task, onClose, onSave }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('medium')
  const dialogRef = useRef(null)

  useEffect(() => {
    if (open && task) {
      setTitle(task.title)
      setDescription(task.description || '')
      setPriority(task.priority || 'medium')
    }
  }, [open, task])

  if (!open || !task) return null

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60">
      <div ref={dialogRef} className="w-full max-w-md rounded-xl border border-neutral-800 bg-neutral-900 p-5 shadow">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Edit Task</h3>
          <button onClick={onClose} className="text-neutral-400 hover:text-neutral-200" aria-label="Close"><X size={18} /></button>
        </div>
        <div className="mt-4 space-y-3">
          <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
          <textarea className="input min-h-[120px]" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" />
          <div className="flex items-center gap-2">
            <label className="text-sm text-neutral-400">Priority</label>
            <select className="input max-w-40" value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <div className="flex gap-3 pt-2">
            <button className="btn" onClick={() => onSave({ ...task, title: title.trim(), description: description.trim(), priority })}>Save</button>
            <button className="inline-flex items-center rounded-lg px-4 py-2 text-sm border border-neutral-700 hover:bg-neutral-800" onClick={onClose}>Cancel</button>
          </div>
        </div>
      </div>
    </div>
  )
} 