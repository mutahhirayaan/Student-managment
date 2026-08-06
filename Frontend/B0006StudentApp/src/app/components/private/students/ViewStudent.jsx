import React, { useEffect, useState } from 'react'
import useLoading from '../../../configuration/common/useLoading'
import { useNavigate } from 'react-router-dom'
import Container from '../../base/Container'
import Button from '../../base/Button'
import EditStudent from './EditStudent'
import DeleteStudent from './DeleteStudent'
import { useStudents } from '../../../configuration/crud/useStudents'
import moment from 'moment'


export default function ViewStudent() {
    const { handleStartLoading, handleEndLoading } = useLoading()
    const [isEditOpen, setIsEditOpen] = useState(false)
    const [isDeleteOpen, setIsDeleteOpen] = useState(false)
    const [selectedItem, setSelectedItem] = useState()
    const { handleStudentsGetStudents } = useStudents()
    const [data, setData] = useState([])
    const navigate = useNavigate()
    useEffect(() => {
        handleGetData()
    }, [])
    const handleGetData = () => {
        handleStartLoading()
        handleStudentsGetStudents({ pageNo: 1, pageSize: 10})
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
                <div className='flex items-center justify-between pt-20 '>
                    <h1 className='font-bold text-xl px-10'>View Students</h1>
                    <button onClick={() => navigate('/student/add')} className='mr-10 mb-3 px-7 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-medium shadow-lg transition duration-300'>Add Students</button>
                </div>
                <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
                    <table className="w-full text-sm text-left rtl:text-right text-gray-500 ">
                        <thead className="text-xs text-black bg-blue-300">
                            <tr>
                                <th scope="col" className="px-6 py-3">
                                    Id
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Name
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Address
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Phone
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    DOB
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Action
                                </th>
                            </tr>
                        </thead>
                        <tbody className=''>
                            {data.map((item, index) =>
                                <tr key={index} className="border-b border-gray-200 hover:bg-blue-100 ">
                                    <th scope="row" className="px-6 py-4 font-medium text-black whitespace-nowrap ">
                                        {item.id}
                                    </th>
                                    <td className="px-6 py-4">
                                        {item.name}
                                    </td> 
                                    <td className="px-6 py-4">
                                        {item.address}
                                    </td>
                                    <td className="px-6 py-4">
                                        {item.phoneNo}
                                    </td>
                                    <td className="px-6 py-4">
                                        {moment(item.dob).format("L")}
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
            <EditStudent isOpen={isEditOpen} setIsOpen={setIsEditOpen} item={selectedItem} handleRefresh={handleGetData} />
            <DeleteStudent isOpen={isDeleteOpen} setIsOpen={setIsDeleteOpen} item={selectedItem} handleRefresh={handleGetData} />
        </Container>
    )
}
