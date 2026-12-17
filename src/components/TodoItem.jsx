import React from 'react'
import { useDispatch } from 'react-redux'
import { deleteTodo } from '../features/todoSlice'

const TodoItem = ({ todo }) => {

    const dispatch = useDispatch()

    return (
        <div className=' flex justify-between  p-5 bg-rose-400'>
            <h1 className=' font-bold text-xl'>{todo.todoText}</h1>
            <div className=' flex gap-2'>
                <button className='bg-gray-400 px-2 py-1'>Edit</button>
                <button 
                onClick={() => dispatch(deleteTodo(todo.id))} className=' bg-red-600 px-2 py-1'>
                    Delete
                </button>
            </div>
        </div>
    )
}

export default TodoItem