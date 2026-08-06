import React, { useEffect, useState } from 'react'
import Container from '../../base/Container'
import { useFormik } from 'formik'
import * as yup from 'yup'
import Input from '../../base/Input'
import Button from '../../base/Button'
import useToast from '../../base/toaster/useToaster'
import Card from '../../base/Card'
import Modal from '../../base/Modal'
import { useAllotments } from '../../../configuration/crud/useAllotments'
import { useBooks } from '../../../configuration/crud/useBooks'
import useLoading from '../../../configuration/common/useLoading'

export default function AddAllotment() {
  const toast = useToast()
  const { handleAllotmentsAdd } = useAllotments()
  const [books, setBooks] = useState([])
  const { handleBookGetBook1 } = useBooks()
  const { handleStartLoading, handleEndLoading } = useLoading()
  const initialValues = {
    studentId: "",
    bookId: "",
    onDate: "",
    note: ""
  }
  const validationSchema = yup.object().shape({
    studentId: yup.string().required("Name is Required"),
    bookId: yup.string().required("Name is Required"),
    onDate: yup.string().required("Name is Required"),
  })
  const { values, setValues, errors, touched, isValid, handleBlur, handleChange, handleSubmit } = useFormik({
    initialValues,
    validationSchema,
    onSubmit(val) {
      handleAddAllotments(val)
    }
  })
  const handleAddAllotments = (val) => {
    handleStartLoading()
    handleAllotmentsAdd(val)
      .then(res => {
        let result = res.data.data
        toast.open(result.data.message)
        setValues(initialValues)
        handleEndLoading()
      })
      .catch(err => {
        handleEndLoading()
        // toast.open(err.massage)
      })
  }
  return (
    <Container>
      <div className='flex items-center justify-center pt-17'>
        <div className='w-full sm:w-3/4 lg:w-2/3'>
          <Card title={"Add new Allotments"} isBorder={true} borderColor='border-Blue-400 '>
            <form onSubmit={handleSubmit} className='flex flex-col gap-3'>
              <div className='flex flex-col gap-1 w-full'>
                <label htmlFor="studentId">Enter Student Id</label>
                <Input id='studentId' value={values.studentId} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Student Id" />
                {touched.studentId && errors.studentId && <p className='text-xs text-red-500'>{errors.studentId}</p>}
              </div>
              <div className='flex flex-col gap-1 w-full'>
                <label htmlFor="bookId">Enter Book Id</label>
                <Input id='bookId' value={values.bookId} onChange={handleChange} onBlur={handleBlur} placeholder="Enter On Date" />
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
              <div className='flex flex-col gap-1 w-full mt-3'>
                <button type='submit' disabled={!isValid} className='mr-10 mb-3 px-7 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-medium shadow-lg transition duration-300'>Save</button>
              </div>
            </form>
          </Card>
          <Modal title={"add Allotments"}>
            modal test
          </Modal>
        </div>
      </div>
    </Container>
  )
}
