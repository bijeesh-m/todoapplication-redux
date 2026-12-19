import React from 'react'
import { useSelector } from 'react-redux'

const Header = () => {

    const { cart } = useSelector((state) => state.cart)

    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0)

    return (
        <div className=' bg-black text-white h-20 p-10 flex justify-end items-center '>
            <h1 className=' text-4xl'>Cart : {totalItems}</h1>
        </div>
    )
}

export default Header