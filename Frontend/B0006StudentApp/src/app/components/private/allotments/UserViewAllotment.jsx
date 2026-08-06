import React, { useEffect, useState } from 'react'
import Container from '../../base/Container'
import { useNavigate } from 'react-router-dom'
import moment from 'moment'
import useLoading from '../../../configuration/common/useLoading'
import { useAllotments } from '../../../configuration/crud/useAllotments'


export default function UserViewAllotment() {
    const { handleStartLoading, handleEndLoading } = useLoading()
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
                alert(err.message)
            })
    }
    return (
        <Container>
            <div className='pt-17'>
                <div className='font-bold text-2xl text-center mb-3'>
                    View Allotments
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
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </Container>
    )
}
