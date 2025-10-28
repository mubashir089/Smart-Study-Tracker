import React from 'react';

export default function TaskList({ tasks, onDelete, onToggleComplete, onEdit }) {
  if (!tasks || tasks.length === 0)
    return <div className="text-gray-600 p-3">No tasks yet — add one!</div>;

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <div key={task._id} className="p-3 bg-white rounded shadow flex justify-between items-center">
          <div>
            <div className="flex items-center space-x-3">
              <input type="checkbox" checked={task.status === 'completed'} onChange={() => onToggleComplete(task)} />
              <div>
                <div className={`${task.status === 'completed' ? 'line-through text-gray-400' : ''}`}>
                  {task.taskName}
                </div>
                <div className="text-sm text-gray-500">
                  {task.subject} · {task.estimatedTime} min · {task.priority}
                </div>
              </div>
            </div>
          </div>
          <div className="space-x-2">
            <button onClick={() => onEdit(task)} className="text-sm px-2 py-1 border rounded">Edit</button>
            <button onClick={() => onDelete(task._id)} className="text-sm px-2 py-1 border rounded text-red-600">Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
