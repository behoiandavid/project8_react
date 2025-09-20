import React from 'react'
import Todos from './features/todos/Todos'

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Redux Toolkit Demo</h1>
      <Todos />
    </div>
  )
}