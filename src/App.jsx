import { useDispatch, useSelector } from "react-redux"
import { increment, incrementByValue } from "./features/counterSlice"
import { useState } from "react"
import TodoApp from "./components/TodoApp"

const App = () => {

  
  return (
    <div className=' h-screen flex justify-center '>


    <TodoApp/>


    </div>
  )
}

export default App