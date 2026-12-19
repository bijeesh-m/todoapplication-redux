import React from 'react'
import { useSelector } from 'react-redux'

const Cart = () => {

    const { cart } = useSelector((state) => state.cart)

    console.log(cart);


    return (
        <div className=' h-[50vh] bg-amber-200'>

            {
                cart.map((item) => {
                    return (
                        <div key={item.id} className=' justify-between flex border p-5'>
                            <h1>{item.name}</h1>
                            <p>{item.quantity}</p>
                            <button className=' bg-red-600'>Delete</button>
                        </div>
                    )
                })
            }
        </div>
    )
}

export default Cart