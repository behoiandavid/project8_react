import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { addTodo, toggleTodo } from './todosSlice'

export default function Todos() {
    const todos = useSelector(state => state.todos.items)
    const dispatch = useDispatch()
    const [text, setText] = useState('')

    return (
        <div>
            <input value={text} onChange={e => setText(e.target.value)} />
            <button onClick={() => { dispatch(addTodo(text)); setText('') }}>Add</button>
            <ul>
                {todos.map(t => (
                    <li key={t.id} onClick={() => dispatch(toggleTodo(t.id))}>
                        {t.text} {t.done ? '✅' : '❌'}
                    </li>
                ))}
            </ul>
        </div>
    )
}