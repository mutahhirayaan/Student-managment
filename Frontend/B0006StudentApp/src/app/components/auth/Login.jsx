import React, { useState } from 'react'
import Input from '../base/Input'
import { FaUser } from "react-icons/fa6"
import { FaKey } from "react-icons/fa6"
import { useFormik } from 'formik'
import * as yup from 'yup'
import Button from '../base/Button'
import useToast from '../base/toaster/useToaster'
import useLoading from '../../configuration/common/useLoading'
import { useLogin } from '../../configuration/crud/useLogin'
import useAuthenticate from '../../configuration/auth/useAuthenticate'
import { useNavigate } from 'react-router-dom'


const validationSchema = yup.object().shape({
    userName: yup.string().required("User name is required"),
    password: yup.string().required("Password is required"),
})
const initialValues = {
    userName: "",
    password: ""
}
export default function Login() {
    const navigate = useNavigate()
    const { handleStartLoading, handleEndLoading } = useLoading()
    const { handleUserAuthenticate } = useLogin()
    const { handleLogIn } = useAuthenticate()
    const toast = useToast()

    const { values, errors, touched, handleChange, handleBlur, handleSubmit, isValid } = useFormik({
        initialValues,
        validationSchema,
        onSubmit(val) {
            toast.open("I am opened")
            handleStartLoading()
            handleUserAuthenticate(val).then(res => {
                let data = res.data
                if (data.result.succedded) {
                    handleLogIn(data)
                }
                else {
                    alert(data.result.massage)
                }
                handleEndLoading()
            })
                .catch(err => {
                    alert(err.massage)
                    handleEndLoading()
                })
        }
    })
    return (
        <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 to-blue-600">
            <div className="absolute w-96 h-96 bg-blue-400/20 blur-3xl rounded-full top-10 right-10"></div>
            <div className="absolute w-96 h-72 bg-blue-300/20 blur-3xl rounded-full bottom-10 left-10"></div>
            <form onSubmit={handleSubmit}>
                <div className="relative bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl rounded-2xl p-8 text-white">
                    <div className="flex justify-center text-2xl font-semibold mb-6">
                        <h2>Login</h2>
                    </div>
                    <div className="mb-4">
                        <label className="text-sm text-white/70">User Name</label>
                        <input id="userName" value={values.userName} onChange={handleChange} onBlur={handleBlur}
                            icon={<FaUser className='text-blue-500' />} placeholder='Enter user' className="w-full mt-1 px-4 py-2 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-cyan-400 text-white placeholder-white/50" />
                        {touched.userName && errors.userName && <div className='text-xs text-red-500'> {errors.userName}</div>}
                    </div>
                    <div className="mb-4 relative">
                        <label className="text-sm text-white/70">Password</label>
                        <input id="password" value={values.password} onChange={handleChange} onBlur={handleBlur} type="password"
                            icon={<FaKey className='text-blue-500' />} placeholder='Enter password' className="w-full mt-1 px-4 py-2 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-cyan-400 text-white placeholder-white/50" />
                        {touched.password && errors.password && <div className='text-xs text-red-500'> {errors.password}</div>}
                    </div>
                    <div>
                        <button type="submit" disabled={!isValid} className="w-full py-2 bg-blue-800 hover:bg-blue-900 rounded-lg font-semibold transition duration-300 shadow-lg">
                            Login
                        </button>
                    </div>
                    <div className="flex items-center my-6">
                        <div className="flex-1 h-px bg-white/20"></div>
                        <span className="px-3 text-sm text-white/60">or continue with</span>
                        <div className="flex-1 h-px bg-white/20"></div>
                    </div>
                    <div className="flex justify-center gap-4">
                        <button className="bg-white/10 hover:bg-white/20 p-3 rounded-lg transition">
                            G
                        </button>
                        <button className="bg-white/10 hover:bg-white/20 p-3 rounded-lg transition">
                            GH
                        </button>
                        <button className="bg-white/10 hover:bg-white/20 p-3 rounded-lg transition">
                            F
                        </button>
                    </div>
                    <p className="text-center text-sm text-white/60 mt-6">
                        Don’t have an account?{" "}
                        <a href="#" className="text-cyan-300 hover:underline">
                            Register
                        </a>
                    </p>
                </div>
            </form>
        </div >
    )
}