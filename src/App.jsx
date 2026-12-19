import { useDispatch, useSelector } from "react-redux"
import { increment, incrementByValue } from "./features/counterSlice"
import { useState } from "react"
import TodoApp from "./components/TodoApp"
import Header from "./components/Header"
import Cart from "./components/Cart"
import { addToCart } from "./features/cartSlice"

const App = () => {


  const products = [

    {
      id:1,
      name:"Keyboard",
      price:1500,
    },
    {
      id:2,
      name:"Mouse",
      price:750,
    },
    {
      id:3,
      name:"Headphone",
      price:1200,
    },
  ]

  const dispatch = useDispatch()

  const handleAddToCart = (product)=>{
    dispatch(addToCart({prodId:product.id, name:product.name}))
  }
  
  return (
    <div className=' h-screen '>


    {/* <TodoApp/> */}


    <Header/>

    <div className=" grid grid-cols-3 gap-10 p-10">
      {
        products.map((product)=>{
          return(
            <div className=" border p-10 flex  gap-3 flex-col items-center h-fit" key={product.id}>
                <h1 className=" text-2xl font-bold">{product.name}</h1>
                <h1 className=" text-3xl font-bold">{product.price}</h1>
                <button className=" bg-green-600 px-4 py-2 w-full" onClick={()=>handleAddToCart(product)}>Add To Cart</button>
            </div>
          )
        })
      }
    </div>


<Cart/>




    </div>
  )
}

export default App