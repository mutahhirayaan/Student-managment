import React, { useState } from 'react'
import Card from './Card'
import { FaRegWindowClose } from "react-icons/fa";


export default function Modal({ children, title, isOpen, setIsOpen }) {
    return (
        <>
            <div className={`${isOpen ? "" : "hidden"} flex items-center justify-center z-[60] overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 w-full md:inset-0 h-[calc(100%-1rem)] max-h-full pt-10`}>
                <div className='flex items-center justify-center gap-2 w-full '>
                    <div className='relative w-full max-w-2xl rounded-2xl max-h-full bg-white'>
                        <Card
                            title=
                            {<div className='flex items-center justify-between gap-2'>
                                <div>
                                    {title}
                                </div>
                                <div>
                                    <button onClick={() => setIsOpen(pre => !pre)} className='text-body bg-transparent hover:bg-neutral-tertiary hover:text-heading rounded-base text-sm w-9 h-9 ms-auto inline-flex justify-center items-center'>
                                        <FaRegWindowClose className='w-10 h-10' />
                                    </button>
                                </div>
                            </div>
                            }
                            isBorder={true} borderColor='border-blue-400'>
                            {children}
                        </Card>
                    </div>
                </div>
            </div>
            {isOpen && <div className='bg-gray-700/70 fixed inset-0 z-50'></div>}
            {isOpen && <div className='backdrop-blur-xs fixed inset-0 z-50'></div>}

        </>
    )
}
