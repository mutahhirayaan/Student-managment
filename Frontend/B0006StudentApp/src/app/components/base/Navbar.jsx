import React, { useState } from 'react'
import useAuthenticate from '../../configuration/auth/useAuthenticate'
import { Link } from 'react-router-dom'
import { TbAlignRight } from 'react-icons/tb'

function Navbar() {
    const { auth, handleLogOut } = useAuthenticate()
    const [Open, setOpen] = useState(false)

    if (!auth?.isLogin) return null;

    return (
        <>
            <nav className="fixed w-full z-50 backdrop-blur-lg bg-white/10 border-b border-white/20">
                <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
                    <Link to={"/home"} className="text-xl font-semibold">Student Managment</Link>
                    {auth.role === 101 && (
                        <div className="hidden md:flex items-center gap-8 text-sm text-/80">
                            <Link to={"/student"} className="hover:text-white transition">Students</Link>
                            <Link to={"/book"} className="hover:text-white transition">Books</Link>
                            <Link to={"/allotment"} className="hover:text-white transition">Allotments</Link>
                            <Link to={"/user"} className="hover:text-white transition">Users</Link>
                            <Link onClick={handleLogOut} className="ml-4 px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-medium shadow-lg transition duration-300">
                                Logout
                            </Link>
                        </div>
                    )}
                    {auth.role === 102 && (
                        <div className="hidden md:flex items-center gap-8 text-sm text-/80">
                            <Link to={"/viewstudent"} className="hover:text-white transition">Students</Link>
                            <Link to={"/viewbook"} className="hover:text-white transition">Books</Link>
                            <Link to={"/viewallotment"} className="hover:text-white transition">Allotments</Link>
                            <Link onClick={handleLogOut} className="ml-4 px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-medium shadow-lg transition duration-300">
                                Logout
                            </Link>
                        </div>
                    )}
                    <button onClick={() => setOpen(!Open)} className="md:hidden text-2xl">
                        <TbAlignRight />
                    </button>
                </div>
                {Open && auth.role === 101 && (
                    <div className="md:hidden bg-white/10 backdrop-blur-lg border-t border-white/20 px-6 py-4 space-y-3 text-black/80">
                        <Link to={"/student"} className="block hover:text-white">Students</Link>
                        <Link to={"/book"} className="block hover:text-white">Books</Link>
                        <Link to={"/allotment"} className="block hover:text-white">Allotments</Link>
                        <Link to={"/user"} className="block hover:text-white">Users</Link>
                        <Link onClick={handleLogOut} className="ml-0 px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-medium shadow-lg transition duration-300">
                            Logout
                        </Link>
                    </div>
                )}
                {Open && auth.role === 102 && (
                    <div className="md:hidden bg-white/10 backdrop-blur-lg border-t border-white/20 px-6 py-4 space-y-3 text-black/80">
                        <Link to={"/viewstudent"} className="block hover:text-white">Students</Link>
                        <Link to={"/viewbook"} className="block hover:text-white">Books</Link>
                        <Link to={"/viewallotment"} className="block hover:text-white">Allotments</Link>
                        <Link onClick={handleLogOut} className="ml-0 px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-medium shadow-lg transition duration-300">
                            Logout
                        </Link>
                    </div>
                )}
            </nav>
        </>
    )
}
export default Navbar