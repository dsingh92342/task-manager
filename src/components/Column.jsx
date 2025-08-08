import { memo } from 'react'
import { Droppable, Draggable } from '@hello-pangea/dnd'
import TaskCard from './TaskCard'

function ColumnBase({ column, tasks, onDeleteTask, onEditTask }) {
  return (
    <Droppable droppableId={column.id}>
      {(provided) => (
        <div ref={provided.innerRef} {...provided.droppableProps} className="card min-h-[300px]">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">{column.title}</h3>
            <span className="text-xs text-neutral-400">{tasks.length}</span>
          </div>
          <div className="mt-3 space-y-3">
            {tasks.map((task, index) => (
              <Draggable draggableId={task.id} index={index} key={task.id}>
                {(prov, snapshot) => (
                  <div
                    ref={prov.innerRef}
                    {...prov.draggableProps}
                    {...prov.dragHandleProps}
                    className={`transition-shadow ${snapshot.isDragging ? 'ring-2 ring-indigo-600 shadow' : ''}`}
                  >
                    <TaskCard task={task} onDelete={() => onDeleteTask(column.id, task.id)} onEdit={onEditTask} />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        </div>
      )}
    </Droppable>
  )
}

const Column = memo(ColumnBase, (prev, next) => {
  return (
    prev.column.id === next.column.id &&
    prev.column.title === next.column.title &&
    prev.tasks === next.tasks &&
    prev.onDeleteTask === next.onDeleteTask &&
    prev.onEditTask === next.onEditTask
  )
})

export default Column 