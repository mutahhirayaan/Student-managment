import React from 'react'

export default function Input({ icon, ...rest }) {
    return (
        <div className='relative'>
            <div className='absolute inset-y-0 start-0 flex items-center ps-2.5 pointer-events-none'>
                {icon ? icon : '@'}
            </div>
            <input {...rest} className=' outline-none border-b-1 w-full text-sm rounded-lg px-3 py-2 ps-8.5'/>
        </div>
    )
}