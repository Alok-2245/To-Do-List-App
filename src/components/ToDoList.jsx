import ToDoItem from './ToDoItem'

function ToDoList({ tasks, onDeleteTask, onEditTask, onToggleTask }) {
  if (tasks.length === 0) {
    return <p className="empty-state">No tasks yet. Add one to get started.</p>
  }

  return (
    <ul className="todo-list">
      {tasks.map((task) => (
        <ToDoItem
          key={task.id}
          task={task}
          onDeleteTask={onDeleteTask}
          onEditTask={onEditTask}
          onToggleTask={onToggleTask}
        />
      ))}
    </ul>
  )
}

export default ToDoList
