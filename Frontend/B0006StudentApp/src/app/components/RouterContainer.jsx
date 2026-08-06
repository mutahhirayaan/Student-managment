import React from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './base/Navbar'
import Login from './auth/Login'
import Home from './private/Home'
import AddStudent from './private/students/AddStudent'
import AddBook from './private/books/AddBook'
import ViewAllotments from './private/allotments/ViewAllotment'
import AddAllotment from './private/allotments/AddAllotment'
import ViewStudent from './private/students/viewStudent'
import ViewBook from './private/books/ViewBook'
import useAuthenticate from '../configuration/auth/useAuthenticate'
import ViewUser from './private/user/ViewUser'
import AddUser from './private/user/AddUser'
import UserHome from './private/UserHome'
import UserViewStudent from './private/students/UserViewStudent'
import UserViewBook from './private/books/UserViewBook'
import UserViewAllotment from './private/allotments/UserViewAllotment'


export default function RouterContainer() {
    const { auth } = useAuthenticate()
    return (
        <>
            <BrowserRouter>
                {auth?.isLogin && <Navbar />}
                <Routes>
                    {!auth?.isLogin && (
                        <>
                            <Route path="/login" element={<Login />} />
                            <Route path="*" element={<Navigate to="/login" replace />} />
                        </>
                    )}
                    {auth?.isLogin && auth?.role === 102 && (
                        <>
                            <Route path="/userhome" element={<UserHome />} />
                            <Route path="/viewstudent" element={<UserViewStudent />} />
                            <Route path="/viewbook" element={<UserViewBook />} />
                            <Route path="/viewallotment" element={<UserViewAllotment />} />
                            <Route path="/user" element={<ViewUser />} />
                            <Route path="*" element={<Navigate to="/userhome" replace />} />
                        </>
                    )}
                    {auth?.isLogin && auth?.role === 101 && <Navbar /> && (
                        <>
                            <Route path="/home" element={<Home />} />
                            <Route path="/student" element={<ViewStudent />} />
                            <Route path="/student/add" element={<AddStudent />} />
                            <Route path="/book" element={<ViewBook />} />
                            <Route path="/book/add" element={<AddBook />} />
                            <Route path="/allotment" element={<ViewAllotments />} />
                            <Route path="/allotment/add" element={<AddAllotment />} />
                            <Route path="/user" element={<ViewUser />} />
                            <Route path="/user/add" element={<AddUser />} />
                            <Route path="*" element={<Navigate to="/home" replace />} />
                        </>
                    )}
                </Routes>
            </BrowserRouter>
        </>
    )
}