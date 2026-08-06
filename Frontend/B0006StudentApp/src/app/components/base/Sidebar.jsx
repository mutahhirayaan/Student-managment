import React, { useState } from 'react'
import Navbar from './Navbar'
import { Link } from 'react-router-dom'
import { IoHome } from 'react-icons/io5'
import { PiStudentFill } from 'react-icons/pi'
import { FaBookOpen, FaBookOpenReader } from 'react-icons/fa6'
import { MdLogout } from 'react-icons/md'
import useAuthenticate from '../../configuration/auth/useAuthenticate'

function Sidebar() {
    const [isOpen, setIsOpen] = useState(false)
    const { handleLogOut } = useAuthenticate()
    return (
        <>
            {/* <Navbar isOpen={isOpen} setIsOpen={setIsOpen} /> */}
            {/* <aside className={(isOpen ? "translate-x-0" : "") + " fixed top-0 left-0 z-40 h-screen pt-20 transition-transform -translate-x-full"}>
                <div className="h-full px-3 pb-4 overflow-y-auto">
                    <ul className="space-y-2 font-medium">
                        <li className="group w-14 overflow-hidden rounded-lg border-l border-transparent bg-green-200 transition-all duration-500 hover:w-58 hover:border-gray-200 hover:shadow-xl has-[:focus]:w-58 has-[:focus]:shadow-lg">
                            <Link to={'/'}
                                className="peer flex w-full cursor-pointer items-center gap-2.5 px-3 py-2 text-left text-green-800 transition-all active:scale-95">
                                <div className="rounded-lg border-2 border-green-300 bg-green-100 p-1">
                                    <IoHome className='w-5 h-5' />
                                </div>
                                <div className="font-semibold pl-0.5">Dashboard</div>
                            </Link>
                        </li>
                        <li className="group w-14 overflow-hidden rounded-lg border-l border-transparent bg-blue-200 transition-all duration-500 hover:w-58 hover:border-gray-200 hover:shadow-xl has-[:focus]:w-58 has-[:focus]:shadow-lg">
                            <Link to={'/students'}
                                className="peer flex w-full cursor-pointer items-center gap-2.5 px-3 py-2 text-left text-blue-800 transition-all active:scale-95">
                                <div className="rounded-lg border-2 border-blue-300 bg-blue-100 p-1">
                                    <PiStudentFill className='w-5 h-5' />
                                </div>
                                <div className="font-semibold pl-0.5">Students</div>
                            </Link>
                        </li>
                        <li className="group w-14 overflow-hidden rounded-lg border-l border-transparent bg-lime-200 transition-all duration-500 hover:w-58 hover:border-gray-200 hover:shadow-xl has-[:focus]:w-58 has-[:focus]:shadow-lg">
                            <Link to={'/viewbooks'}
                                className="peer flex w-full cursor-pointer items-center gap-2.5 px-3 py-2 text-left text-lime-800 transition-all active:scale-95">
                                <div className="rounded-lg border-2 border-lime-300 bg-lime-100 p-1">
                                    <FaBookOpen className='w-5 h-5' />
                                </div>
                                <div className="font-semibold pl-0.5">Books</div>
                            </Link>
                        </li>
                        <li className="group w-14 overflow-hidden rounded-lg border-l border-transparent bg-purple-200 transition-all duration-500 hover:w-58 hover:border-gray-200 hover:shadow-xl has-[:focus]:w-58 has-[:focus]:shadow-lg">
                            <Link to={'/viewallotments'}
                                className="peer flex w-full cursor-pointer items-center gap-2.5 px-3 py-2 text-left text-purple-700 transition-all active:scale-95">
                                <div className="rounded-lg border-2 border-purple-300 bg-purple-100 p-1">
                                    <FaBookOpenReader className='w-5 h-5' />
                                </div>
                                <div className="font-semibold pl-0.5">Allotments</div>
                            </Link>
                        </li>
                        <li className="group w-14 overflow-hidden rounded-lg border-l border-transparent bg-red-200 transition-all duration-500 hover:w-58 hover:border-gray-200 hover:shadow-xl has-[:focus]:w-58 has-[:focus]:shadow-lg">
                            <Link onClick={handleLogOut}
                                className="peer flex w-full cursor-pointer items-center gap-2.5 px-3 py-2 text-left text-red-800 transition-all active:scale-95">
                                <div className="rounded-lg border-2 border-red-300 bg-red-100 p-1">
                                    <MdLogout className='w-5 h-5' />
                                </div>
                                <div className="font-semibold pl-0.5">LogOut</div>
                            </Link>
                        </li>
                    </ul>
                </div>
            </aside> */}
            {isOpen && <div onClick={() => setIsOpen(pre => !pre)} className='bg-gray-900/50 backdrop-blur-xs fixed inset-0 z-30' />}
        </>
    )
}

export default Sidebar