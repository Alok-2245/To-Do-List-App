import { useState } from 'react'

function ToDoItem({ task, onDeleteTask, onEditTask, onToggleTask }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedText, setEditedText] = useState(task.text)

  const saveEditedTask = (event) => {
    event.preventDefault()

    if (!editedText.trim()) {
      return
    }

    onEditTask(task.id, editedText)
    setIsEditing(false)
  }

  const cancelEditing = () => {
    setEditedText(task.text)
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <li className="todo-item editing">
        <form className="edit-form" onSubmit={saveEditedTask}>
          <input
            type="text"
            value={editedText}
            onChange={(event) => setEditedText(event.target.value)}
            aria-label={`Edit ${task.text}`}
            autoFocus
          />
          <div className="item-actions">
            <button type="submit">Save</button>
            <button type="button" onClick={cancelEditing}>
              Cancel
            </button>
          </div>
        </form>
      </li>
    )
  }

  return (
    <li className={`todo-item ${task.completed ? 'completed' : ''}`}>
      <label>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleTask(task.id)}
        />
        <span>{task.text}</span>
      </label>
      <div className="item-actions">
        <button type="button" onClick={() => setIsEditing(true)}>
          Edit
        </button>
        <button type="button" onClick={() => onDeleteTask(task.id)}>
          Delete
        </button>
      </div>
    </li>
  )
}

export default ToDoItem
