import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './style.css'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export default function App() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')

  // Fetch tasks on component mount
  useEffect(() => {
    fetchTasks()
  }, [])

  // Fetch all tasks from backend
  async function fetchTasks() {
    try {
      const res = await axios.get(`${API}/tasks`)
      setTasks(res.data)
    } catch (err) {
      console.error('Error fetching tasks:', err)
    }
  }

  // Add a new task
  async function addTask(e) {
    e.preventDefault()
    if (!title) return
    try {
      await axios.post(`${API}/tasks`, { title })
      setTitle('')
      fetchTasks()
    } catch (err) {
      console.error('Error adding task:', err)
    }
  }

  // Toggle task done status
  async function toggleDone(task) {
    try {
      const res = await axios.put(`${API}/tasks/${task._id}`, { done: !task.done })
      setTasks(tasks.map(t => (t._id === res.data._id ? res.data : t)))
    } catch (err) {
      console.error('Error updating task:', err)
    }
  }

  // Delete task
  async function deleteTask(task) {
    try {
      await axios.delete(`${API}/tasks/${task._id}`)
      setTasks(tasks.filter(t => t._id !== task._id))
    } catch (err) {
      console.error('Error deleting task:', err)
    }
  }

  return (
    <div>
      <h1>MERN TODO</h1>

      {/* Add Task Form */}
      <form onSubmit={addTask}>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="New task"
        />
        <button type="submit">Add</button>
      </form>

      {/* Task List */}
      <ul>
        {tasks.map(t => (
          <li key={t._id} className={t.done ? 'done' : ''}>
            <span onClick={() => toggleDone(t)}>{t.title}</span>
            <button onClick={() => deleteTask(t)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
