import { useState } from 'react'
import Header from './components/Header'
import ToDoList from './components/ToDoList'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Create a Vite React app', completed: true },
    { id: 2, text: 'Build reusable todo components', completed: false },
    { id: 3, text: 'Pass state and functions through props', completed: false },
  ])
  const [taskText, setTaskText] = useState('')

  const addTask = (event) => {
    event.preventDefault()

    const trimmedTask = taskText.trim()

    if (!trimmedTask) {
      return
    }

    const newTask = {
      id: Date.now(),
      text: trimmedTask,
      completed: false,
    }

    setTasks((currentTasks) => [...currentTasks, newTask])
    setTaskText('')
  }

  const deleteTask = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    )
  }

  const toggleTaskCompletion = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  const editTask = (taskId, updatedText) => {
    const trimmedTask = updatedText.trim()

    if (!trimmedTask) {
      return
    }

    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, text: trimmedTask } : task,
      ),
    )
  }

  const completedCount = tasks.filter((task) => task.completed).length

  return (
    <main className="app">
      <section className="todo-card">
        <Header totalTasks={tasks.length} completedTasks={completedCount} />

        <form className="todo-form" onSubmit={addTask}>
          <input
            type="text"
            value={taskText}
            onChange={(event) => setTaskText(event.target.value)}
            placeholder="Add a new task..."
            aria-label="New task"
          />
          <button type="submit">Add Task</button>
        </form>

        <ToDoList
          tasks={tasks}
          onDeleteTask={deleteTask}
          onEditTask={editTask}
          onToggleTask={toggleTaskCompletion}
        />
      </section>
    </main>
  )
}

export default App
