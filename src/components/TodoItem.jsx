import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { deleteTodo, updateTodo } from '../features/todoSlice'

const TodoItem = ({ todo }) => {

    const dispatch = useDispatch()

    const [editMode, setEditMode] = useState(false)
    const [editTodoText, setEditTodoText] = useState("")

    const handleEditTodo = (todoText) => {
        setEditMode(true)
        setEditTodoText(todoText)
    }

    const handleSaveTodo = () => {
        dispatch(updateTodo({ id: todo.id, editTodoText }))
        setEditMode(false)
    }

    const handleCancelTodo = () => {
        setEditMode(false)
    }

    return (
        <div className=' flex justify-between  p-5 bg-rose-400'>
            {
                !editMode ? <h1 className=' font-bold text-xl' >{todo.todoText}</h1> 
                : 
                <input className='border w-full px-5 py-2 outline-none' type="text" onChange={(e) => setEditTodoText(e.target.value)} value={editTodoText} name="" id="" />
            }

            {
                !editMode ? <div className=' flex gap-2'>
                    <button className='bg-gray-400 px-2 py-1' onClick={() => handleEditTodo(todo.todoText)}>Edit</button>
                    <button
                        onClick={() => dispatch(deleteTodo(todo.id))} className=' bg-red-600 px-2 py-1'>
                        Delete
                    </button>
                </div> :
                    <div className=' flex gap-2'>
                        <button className='bg-gray-400 px-2 py-1' onClick={handleCancelTodo}>Cancel</button>
                        <button onClick={handleSaveTodo}
                            className=' bg-green-600 px-2 py-1'>
                            Save
                        </button>
                    </div>
            }

        </div>
    )
}

export default TodoItem