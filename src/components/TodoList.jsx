import React from 'react'
import TodoItem from './TodoItem'
import { useSelector } from 'react-redux'

const TodoList = () => {

    const { todos } = useSelector((state) => state.todos)


    console.log(todos);


    return (
        <div className=' bg-amber-200 min-h-80 p-2'>

            {
                todos.map((todo) => {
                    return (
                        <TodoItem todo={todo} key={todo.id} />
                    )
                })
            }

        </div>
    )
}

export default TodoList