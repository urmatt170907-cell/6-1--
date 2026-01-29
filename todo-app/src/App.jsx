import { useState } from 'react'
import { useTodoStore } from './Todo.js'
import './App.css'

function App() {
    const [text, setText] = useState('')
    const { todos, addTodo, deleteTodo, toggleTodo } = useTodoStore()

    const handleAdd = () => {
        if (text.trim()) {
            addTodo(text)
            setText('')
        }
    }

    return (
        <div className="container">
            <h2>My Todo List</h2>

            <div className="input-group">
                <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Что нужно сделать?"
                />
                <button className="add-btn" onClick={handleAdd}>Добавить</button>
            </div>

            <ul>
                {todos.map(todo => (
                    <li key={todo.id}>
            <span
                className={`todo-text ${todo.isCompleted ? 'completed' : ''}`}
                onClick={() => toggleTodo(todo.id)}
            >
              {todo.title}
            </span>
                        <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
                            🗑️
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default App
