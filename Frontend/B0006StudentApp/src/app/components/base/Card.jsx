import React from 'react'

export default function Card({ children, title, isBorder = true, borderColor = "border-gray-500" }) {
    return (
        <div className={`w-full px-4 py-3 flex flex-col gap-2 rounded-2xl shadow-xl hover:shadow-2xl ${isBorder ? "border-t-4" + borderColor : " "}`}>
            <h1 className='text-lg font-bold'>
                {title}
            </h1>
            <div>
                {children}
            </div>
        </div>
    )
}
