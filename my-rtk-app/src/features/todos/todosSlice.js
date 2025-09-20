import { createSlice } from '@reduxjs/toolkit'

const todosSlice = createSlice({
    name: 'todos',
    initialState: { items: [] },
    reducers: {
        addTodo: (state, action) => {
            state.items.push({ id: Date.now(), text: action.payload, done: false })
        },
        toggleTodo: (state, action) => {
            const todo = state.items.find(t => t.id === action.payload)
            if (todo) todo.done = !todo.done
        }
    }
})

export const { addTodo, toggleTodo } = todosSlice.actions
export default todosSlice.reducer