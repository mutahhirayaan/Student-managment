import React, { useEffect, useState } from 'react'
import Container from '../../base/Container'
import { useNavigate } from 'react-router-dom'
import Button from '../../base/Button'
import EditBook from './EditBook'
import DeleteBook from './DeleteBook'
import useLoading from '../../../configuration/common/useLoading'
import { useBooks } from '../../../configuration/crud/useBooks'

export default function ViewBook() {
    const { handleStartLoading, handleEndLoading } = useLoading()
    const [isEditOpen, setIsEditOpen] = useState(false)
    const [isDeleteOpen, setIsDeleteOpen] = useState(false)
    const [selectedItem, setSelectedItem] = useState()
    const { handleBooksGetBook } = useBooks()
    const [data, setData] = useState([])
    const navigate = useNavigate()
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
            <div>
                <div className='flex items-center justify-between pt-20'>
                    <h1 className='font-bold text-xl px-10'>View Books</h1>
                    <button onClick={() => navigate('/book/add')} className='mr-10 mb-3 px-7 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-medium shadow-lg transition duration-300'>Add Books</button>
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
                                <th scope="col" className="px-6 py-3">
                                    Action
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
            <EditBook isOpen={isEditOpen} setIsOpen={setIsEditOpen} item={selectedItem} handleRefresh={handleGetData} />
            <DeleteBook isOpen={isDeleteOpen} setIsOpen={setIsDeleteOpen} item={selectedItem} handleRefresh={handleGetData} />
        </Container>
    )
}
