import React, { useEffect, useState } from 'react'
import Container from '../../base/Container'
import { useNavigate } from 'react-router-dom'
import useLoading from '../../../configuration/common/useLoading'
import { useBooks } from '../../../configuration/crud/useBooks'

export default function UserViewBook() {
    const { handleStartLoading, handleEndLoading } = useLoading()
    const { handleBooksGetBook } = useBooks()
    const [data, setData] = useState([])
    useEffect(() => {
        handleGetData()
    }, [])
    const handleGetData = () => {
        handleStartLoading()
        handleBooksGetBook({ pageNo: 1, pageSize: 20 })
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
                    View Books
                </div>
                <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
                    <table className="w-full text-sm text-left rtl:text-right text-gray-500 ">
                        <thead className="text-xs text-black bg-lime-200">
                            <tr>
                                <th scope="col" className="px-6 py-3">
                                    Id
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Name
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Author
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Publication
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((item, index) =>
                                <tr key={index} className="border-b border-gray-200 hover:bg-lime-100 ">
                                    <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap ">
                                        {item.id}
                                    </th>
                                    <td className="px-6 py-4">
                                        {item.name}
                                    </td>
                                    <td className="px-6 py-4">
                                        {item.author}
                                    </td>
                                    <td className="px-6 py-4">
                                        {item.publication}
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
