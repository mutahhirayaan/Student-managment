import React, { useEffect, useState } from 'react'
import { useUser } from '../../../configuration/crud/useUser'
import useLoading from '../../../configuration/common/useLoading'
import Container from '../../base/Container'
import { useNavigate } from 'react-router-dom'

export default function ViewUser() {
    const { handleStartLoading, handleEndLoading } = useLoading()
    const { handleGetUser } = useUser()
    const [data, setData] = useState([])
    const navigate = useNavigate()
    useEffect(() => {
        handleGetData()
    }, [])
    const handleGetData = () => {
        handleStartLoading()
        handleGetUser()
            .then(res => {
                let resdata = res.data.data
                let resresult = res.data.result
                if (resresult.succedded) {
                    setData(resdata)
                }
                else {
                    alert("Server error")
                }
                handleEndLoading()
            })
            .catch(err => {
                handleEndLoading()
                alert(err.message)
            })
        }
  return (
     <Container>
                <div>
                    <div className='flex items-center justify-between pt-20'>
                        <h1 className='font-bold text-xl px-10'>View Users</h1>
                        <button onClick={() => navigate('/user/add')} className='mr-10 mb-3 px-7 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-medium shadow-lg transition duration-300'>Add User</button>
                    </div>
                    <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
                        <table className="w-full text-sm text-left rtl:text-right text-gray-500 ">
                            <thead className="text-xs text-black bg-blue-300">
                                <tr>
                                    <th scope="col" className="px-6 py-3">
                                        Id
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        User Name
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Phone No.
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Email
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Full Name
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Address
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Role
                                    </th>
                                    {/* <th scope="col" className="px-6 py-3">
                                        Action
                                    </th> */}
                                </tr>
                            </thead>
                            <tbody className=''>
                                {data.map((item, index) =>
                                    <tr key={index} className="border-b border-gray-200 hover:bg-blue-100 ">
                                        <th scope="row" className="px-6 py-4 font-medium text-black whitespace-nowrap ">
                                            {item.id}
                                        </th>
                                        <td className="px-6 py-4">
                                            {item.userName}
                                        </td> 
                                        <td className="px-6 py-4">
                                            {item.phoneNumber}
                                        </td>
                                        <td className="px-6 py-4">
                                            {item.email}
                                        </td>
                                        <td className="px-6 py-4">
                                            {item.fullName}
                                        </td>
                                        <td className="px-6 py-4">
                                            {item.address}
                                        </td>
                                        <td className="px-6 py-4">
                                            {item.role}
                                        </td>
                                        {/* <td className="px-6 py-4 text-right">
                                            <div className='flex items-center justify-center gap-2'>
                                                <button onClick={() => {
                                                    setSelectedItem(item)
                                                    setIsEditOpen(true)
                                                }} className="font-medium text-blue-600 dark:text-blue-500 hover:underline">Edit</button>
                                                <button onClick={() => {
                                                    setSelectedItem(item)
                                                    setIsDeleteOpen(true)
                                                }} className="font-medium text-red-600 dark:text-red-500 hover:underline">Delete</button>
                                            </div>
                                        </td> */}
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </Container>
  )
}