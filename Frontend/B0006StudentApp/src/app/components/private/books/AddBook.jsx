import React from 'react'
import Container from '../../base/Container'
import { useFormik } from 'formik'
import * as yup from 'yup'
import Input from '../../base/Input'
import Button from '../../base/Button'
import useToast from '../../base/toaster/useToaster'
import Card from '../../base/Card'
import Modal from '../../base/Modal'
import { useBooks } from '../../../configuration/crud/useBooks'
import useLoading from '../../../configuration/common/useLoading'

export default function AddBook() {
    const toast = useToast()
    const { handleBooksAdd } = useBooks()
    const { handleStartLoading, handleEndLoading } = useLoading()
    const initialValues = {
        name: "",
        author: "",
        publication: "",
    }
    const validationSchema = yup.object().shape({
        name: yup.string().required("Name is Required"),
        author: yup.string().required("Author is Required"),
        publication: yup.string().required("Publication is Required"),
    })
    const { values, setValues, errors, touched, isValid, handleBlur, handleChange, handleSubmit } = useFormik({
        initialValues,
        validationSchema,
        onSubmit(val) {
            handleAddBooks(val)
        }
    })
    const handleAddBooks = (val) => {
        handleStartLoading()
        handleBooksAdd(val)
            .then(res => {
                let result = res.data
                toast.open(result.message)
                setValues(initialValues)
                handleEndLoading()
            })
            .catch(err => {
                handleEndLoading()
                toast.open(err.massage)
            })
    }
    return (
        <Container>
            <div className='flex items-center justify-center pt-20'>
                <div className='w-full sm:w-3/4 lg:w-2/3'>
                    <Card title={"Add new Books"} isBorder={true} borderColor='border-Blue-400 '>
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
                                <Input id='publication' value={values.publication} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Publication" />
                                {touched.publication && errors.publication && <p className='text-xs text-red-500'>{errors.publication}</p>}
                            </div>
                            <div className='flex flex-col gap-1 w-full mt-3'>
                                <button type='submit' disabled={!isValid} className='mr-10 mb-3 px-7 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-medium shadow-lg transition duration-300'>Save</button>
                            </div>
                        </form>
                    </Card>
                    <Modal title={"add Books"}>
                        modal test
                    </Modal>
                </div>
            </div>
        </Container>
    )
}
