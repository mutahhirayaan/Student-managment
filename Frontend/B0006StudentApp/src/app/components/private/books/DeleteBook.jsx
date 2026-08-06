import React, { useEffect } from 'react'
import useToast from '../../base/toaster/useToaster'
import { useFormik } from 'formik'
import Button from '../../base/Button'
import Modal from '../../base/Modal'
import useLoading from '../../../configuration/common/useLoading'
import { useBooks } from '../../../configuration/crud/useBooks'

export default function DeleteBook({ isOpen, setIsOpen, item, handleRefresh }) {
    const toast = useToast()
    const { handleBooksDelete } = useBooks()
    const { handleStartLoading, handleEndLoading } = useLoading()
    const initialValues = { id: "" }
    useEffect(() => {
        if (item) {
            setValues({ id: item.id, })
        }
    }, [item])
    const { setValues, isValid, handleSubmit } = useFormik({
        initialValues,
        onSubmit(val) {
            handleDeleteBooks(val)
        }
    })
    const handleDeleteBooks = (val) => {
        handleStartLoading()
        handleBooksDelete(val)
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
        <Modal title={"Delete Books"} isOpen={isOpen} setIsOpen={setIsOpen}>
            <form onSubmit={handleSubmit}>
                <h1 className='text-red-600 font-bold text-xl gap-2'>
                    Are you sure to Delete ?
                </h1>
                <div>
                   <Button type='submit' disabled={!isValid}>Delete</Button>
                   <button type='button' onClick={()=> setIsOpen(false)} className='btn-default'>Cancel</button>
                </div>
            </form>
        </Modal>
    )
}
