import React, { useEffect, useState } from 'react'
import useLoading from '../../../configuration/common/useLoading'
import Container from '../../base/Container'
import { useStudents } from '../../../configuration/crud/useStudents'
import moment from 'moment'


export default function UserViewStudent() {
    const { handleStartLoading, handleEndLoading } = useLoading()
    const { handleStudentsGetStudents } = useStudents()
    const [data, setData] = useState([])
    useEffect(() => {
        handleGetData()
    }, [])
    const handleGetData = () => {
        handleStartLoading()
        handleStudentsGetStudents({ pageNo: 1, pageSize: 20 })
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
            <div className='pt-16'>
                <div className='font-bold text-2xl text-center mb-3'>
                    View Students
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
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </Container>
    )
}
