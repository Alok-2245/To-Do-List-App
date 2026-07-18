function Header({ totalTasks, completedTasks }) {
  return (
    <header className="header">
      <p className="eyebrow">React To-Do List</p>
      <h1>Plan your day</h1>
      <p className="summary">
        {completedTasks} of {totalTasks} tasks completed
      </p>
    </header>
  )
}

export default Header
