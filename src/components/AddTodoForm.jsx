import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../features/todoSlice'

const AddTodoForm = () => {

    const [todoText, setTodoText] = useState("")
    const dispatch = useDispatch()

    const handleAddTodo = (e) => {
        e.preventDefault();
        if (todoText.trim()) {
            dispatch(addTodo(todoText))
        }
        setTodoText("")
    }

    return (
        <div className='  '>

            <form onSubmit={handleAddTodo} className=' bg-amber-400 w-2xl p-10 flex'>
                <input value={todoText} onChange={(e) => setTodoText(e.target.value)} className='flex-1 border px-5 py-3 outline-none' type="text" />
                <button className=' bg-green-600 text-white px-5 py-3'>Add Todo</button>
            </form>

        </div>
    )
}

export default AddTodoForm