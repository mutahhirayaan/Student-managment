import React, { useEffect, useState } from 'react'
import Modal from '../../base/Modal'
import useToast from '../../base/toaster/useToaster'
import { useFormik } from 'formik'
import * as yup from 'yup'
import Button from '../../base/Button'
import Input from '../../base/Input'
import { useBooks } from '../../../configuration/crud/useBooks'
import { useAllotments } from '../../../configuration/crud/useAllotments'
import useLoading from '../../../configuration/common/useLoading'

export default function EditBooks({ isOpen, setIsOpen, item, handleRefresh }) {
    const toast = useToast()
    const [books, setBooks] = useState([])
    const { handleBookGetBook1 } = useBooks()
    const { handleAllotmentsUpdate } = useAllotments()
    const { handleStartLoading, handleEndLoading } = useLoading()
    const initialValues = {
        id: "",
        studentId: "",
        bookId: "",
        onDate: "",
        note: ""
    }
    useEffect(() => {
        if (item) {
            setValues({
                id: item.id,
                studentId: item.studentId,
                bookId: item.bookId,
                onDate: item.onDate,
                note: item.note
            })
        }
    }, [item])
    const validationSchema = yup.object().shape({
        id: yup.string().required("Name is Required"),
        studentId: yup.string().required("Name is Required"),
        bookId: yup.string().required("Author is Required"),
        onDate: yup.string().required("Publication is Required"),
    })
    const { values, setValues, errors, touched, isValid, handleBlur, handleChange, handleSubmit } = useFormik({
        initialValues,
        validationSchema,
        onSubmit(val) {
            handleEditAllotment(val)
        }
    })
    const handleEditAllotment = (val) => {
        handleStartLoading()
        handleAllotmentsUpdate(val)
            .then(res => {
                let result = res
                if (result) {
                    toast.open(result.data.message)
                    setIsOpen(false)
                    handleRefresh()
                    handleEndLoading()
                }
            })
            .catch(err => {
                handleEndLoading()
                toast.open(err.massage)
            })
    }
    useEffect(() => {
        handleBooks()
    }, [])
    const handleBooks = () => {
        handleStartLoading()
        handleBookGetBook1()
            .then(res => {
                let resdata = res.data.data
                let resresult = res.data.result
                if (resresult.succeeded) {
                    setBooks(resdata)
                    console.log(resdata)
                    console.log(setBooks)
                }
                else {
                    alert("server Error")
                }
                handleEndLoading()
            })
            .catch(err => {
                handleEndLoading()
                // alert("err.message")
            })
    }
    return (
        <Modal title={"Edit Allotments"} isOpen={isOpen} setIsOpen={setIsOpen}>
            {item &&
                <form onSubmit={handleSubmit} className='flex flex-col gap-3'>
                    <div className='flex flex-col gap-1 w-full'>
                        <label htmlFor="rollNo">Enter Roll No</label>
                        <Input id='rollNo' value={values.studentId} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Roll No" />
                        {touched.studentId && errors.studentId && <p className='text-xs text-red-500'>{errors.studentId}</p>}
                    </div>
                    <div className='flex flex-col gap-1 w-full'>
                        <label htmlFor="bookId">Enter Book Id</label>
                        <Input id='bookId' value={values.bookId} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Book Id" />
                        {touched.bookId && errors.bookId && <p className='text-xs text-red-500'>{errors.bookId}</p>}
                    </div>
                    <div className='flex flex-col gap-1 w-full'>
                        <label htmlFor="onDate">Enter Date</label>
                        <Input type='date' id='onDate' value={values.onDate} onChange={handleChange} onBlur={handleBlur} placeholder="Enter On Date" />
                        {touched.onDate && errors.onDate && <p className='text-xs text-red-500'>{errors.onDate}</p>}
                    </div>
                    <div className='flex flex-col gap-1 w-full'>
                        <label htmlFor="note">Enter Note</label>
                        <Input id='note' value={values.note} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Note" />
                    </div>
                    <div className='flex flex-col gap-1 items-center justify-center'>
                        <button type='submit' disabled={!isValid} className='mr-10 mb-3 px-7 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-medium shadow-lg transition duration-300'>Save</button>
                    </div>
                </form>
            }
        </Modal>
    )
}
