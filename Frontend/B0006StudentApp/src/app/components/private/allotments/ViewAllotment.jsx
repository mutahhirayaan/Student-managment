import React, { useEffect, useState } from 'react'
import Container from '../../base/Container'
import { useNavigate } from 'react-router-dom'
import Button from '../../base/Button'
import DeleteAllotment from './DeleteAllotment'
import EditAllotment from './EditAllotment'
import moment from 'moment'
import useLoading from '../../../configuration/common/useLoading'
import { useAllotments } from '../../../configuration/crud/useAllotments'


export default function ViewAllotments() {
    const { handleStartLoading, handleEndLoading } = useLoading()
    const [isEditOpen, setIsEditOpen] = useState(false)
    const [isDeleteOpen, setIsDeleteOpen] = useState(false)
    const [selectedItem, setSelectedItem] = useState()
    const { handleAllotmentsGetAllotment } = useAllotments()
    const [data, setData] = useState([])
    const navigate = useNavigate()
    useEffect(() => {
        handleGetData()
    }, [])
    const handleGetData = () => {
        handleStartLoading()
        handleAllotmentsGetAllotment({ pageNo: 1, pageSize: 20})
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
                // alert(err.message)
            })
    }
    return (
        <Container>
            <div>
                <div className='flex items-center justify-between pt-20'>
                    <h1 className='font-bold text-xl px-10'>View Allotments</h1>
                    <button onClick={() => navigate('/allotment/add')} className='mr-10 mb-3 px-7 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-medium shadow-lg transition duration-300'>Add Allotments</button>
                </div>
                <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
                    <table className="w-full text-sm text-left rtl:text-right text-gray-500 ">
                        <thead className="text-xs text-black bg-purple-300">
                            <tr>
                                <th scope="col" className="px-6 py-3">
                                    Id
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Student Id
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Student
                                </th>

                                <th scope="col" className="px-6 py-3">
                                    Book Id
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Book
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    On Date
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Note
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Action
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((item, index) =>
                                <tr key={index} className="border-b border-gray-200 hover:bg-purple-200 ">
                                    <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap ">
                                        {item.id}
                                    </th>
                                    <td className="px-6 py-4">
                                        {item.studentId}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div>
                                            <div>{item.student.id}</div>
                                            <div>{item.student.name}</div>
                                            <div>{item.student.address}</div>
                                            <div>{item.student.phoneNo}</div>
                                            <div>{item.student.dob}</div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        {item.bookId}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div>
                                            <div>{item.book.name}</div>
                                            <div>{item.book.author}</div>
                                            <div>{item.book.publication}</div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                     {moment(item.onDate).format('L')}
                                    </td>
                                    <td className="px-6 py-4">
                                        {item.note}
                                    </td>
                                    <td className="px-6 py-4 text-right">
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
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            <EditAllotment isOpen={isEditOpen} setIsOpen={setIsEditOpen} item={selectedItem} handleRefresh={handleGetData} />
            <DeleteAllotment isOpen={isDeleteOpen} setIsOpen={setIsDeleteOpen} item={selectedItem} handleRefresh={handleGetData} />
        </Container>
    )
}
