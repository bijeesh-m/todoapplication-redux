import React from 'react'
import AddTodoForm from './AddTodoForm'
import TodoList from './TodoList'

const TodoApp = () => {
    return (
        <div className=' pt-36'>
            <AddTodoForm />
            <TodoList />
        </div>
    )
}

export default TodoApp