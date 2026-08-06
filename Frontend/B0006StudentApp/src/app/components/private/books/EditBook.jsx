import React, { useEffect } from 'react'
import useToast from '../../base/toaster/useToaster'
import { useFormik } from 'formik'
import * as yup from 'yup'
import Button from '../../base/Button'
import Input from '../../base/Input'
import Modal from '../../base/Modal'
import { useBooks } from '../../../configuration/crud/useBooks'
import useLoading from '../../../configuration/common/useLoading'

export default function EditBook({ isOpen, setIsOpen, item, handleRefresh }) {
    const toast = useToast()
    const { handleBooksUpdate } = useBooks()
    const { handleStartLoading, handleEndLoading } = useLoading()
    const initialValues = {
        id: "",
        name: "",
        author: "",
        publication: "",
    }
    useEffect(() => {
        if (item) {
            setValues({
                id: item.id,
                name: item.name,
                author: item.author,
                publication: item.publication,
            })
        }
    }, [item])
    const validationSchema = yup.object().shape({
        name: yup.string().required("Name is Required"),
        author: yup.string().required("Author is Required"),
        publication: yup.string().required("Publication is Required"),
    })
    const { values, setValues, errors, touched, isValid, handleBlur, handleChange, handleSubmit } = useFormik({
        initialValues,
        validationSchema,
        onSubmit(val) {
            handleEditBooks(val)
        }
    })
    const handleEditBooks = (val) => {
        handleStartLoading()
        handleBooksUpdate(val)
            .then(res => {
                let result = res.data
                toast.open(result.message)
                setIsOpen(false)
                handleRefresh()
                handleEndLoading()
            })
            .catch(err => {
                handleEndLoading()
                toast.open(err.massage)
            })
    }

    return (
        <Modal title={"Edit books"} isOpen={isOpen} setIsOpen={setIsOpen}>
            {item &&
                <form onSubmit={handleSubmit} className='flex flex-col gap-3'>
                    <div className='flex flex-col gap-1 w-full'>
                        <label htmlFor="name">Enter Name</label>
                        <Input id='name' value={values.name} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Name" />
                        {touched.name && errors.name && <p className='text-xs text-red-500'>{errors.name}</p>}
                    </div>
                    <div className='flex flex-col gap-1 w-full'>
                        <label htmlFor="author">Enter Author</label>
                        <Input id='author' value={values.author} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Author" />
                    </div>
                    <div className='flex flex-col gap-1 w-full'>
                        <label htmlFor="publication">Enter Publication</label>
                        <Input id='publication' value={values.publication} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Publisher" />
                        {touched.name && errors.publication && <p className='text-xs text-red-500'>{errors.publication}</p>}
                    </div>
                    <div className='flex flex-col gap-1 w-full mt-3'>
                        <button type='submit' disabled={!isValid} className='mr-10 mb-3 px-7 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-medium shadow-lg transition duration-300'>Save</button>
                    </div>
                </form>
            }
        </Modal>
    )
}
