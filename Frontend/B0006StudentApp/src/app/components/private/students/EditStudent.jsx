import React, { useEffect } from 'react'
import useToast from '../../base/toaster/useToaster'
import { useFormik } from 'formik'
import * as yup from 'yup'
import Button from '../../base/Button'
import Input from '../../base/Input'
import moment from 'moment/moment'
import useLoading from '../../../configuration/common/useLoading'
import { useStudents } from '../../../configuration/crud/useStudents'
import Modal from '../../base/Modal'


export default function EditStudent({ isOpen, setIsOpen, item, handleRefresh }) {
    const toast = useToast()
    const { handleStudentsUpdate } = useStudents()
    const { handleStartLoading, handleEndLoading } = useLoading()
    const initialValues = {
        id: "",
        name: "",
        address: "",
        phoneNo: "",
        dob: ""
    }
    useEffect(() => {
        if (item) {
            setValues({
                id: item.id,
                name: item.name,
                address: item.address,
                phoneNo: item.phoneNo,
                dob: moment(item.dob).format("L")
            })
        }
    }, [item])
    const validationSchema = yup.object().shape({
        name: yup.string().required("Name is Required"),
        phoneNo: yup.string().required
            ("Phone No. is Required")
            .min(10, "Invalid phone no.")
            .max(10, "Invalid phone no."),
        dob: yup.string().required("DOB is Required"),
    })
    const { values, setValues, errors, touched, isValid, handleBlur, handleChange, handleSubmit } = useFormik({
        initialValues,
        validationSchema,
        onSubmit(val) {
            handleEditStudent(val)
        }
    })
    const handleEditStudent = (val) => {
        handleStartLoading()
        handleStudentsUpdate(val)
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
        <Modal title={"Edit Student"} isOpen={isOpen} setIsOpen={setIsOpen}>
            {item &&
                <form onSubmit={handleSubmit} className='flex flex-col gap-3'>
                    <div className='flex flex-col gap-1 w-full'>
                        <label htmlFor="name">Enter Name</label>
                        <Input id='name' value={values.name} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Name" />
                        {touched.name && errors.name && <p className='text-xs text-red-500'>{errors.name}</p>}
                    </div>
                    <div className='flex flex-col gap-1 w-full'>
                        <label htmlFor="address">Enter Address</label>
                        <Input id='address' value={values.address} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Address" />
                    </div>
                    <div className='flex flex-col gap-1 w-full'>
                        <label htmlFor="phoneNo">Enter Phone No</label>
                        <Input id='phoneNo' value={values.phoneNo} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Phone Number" />
                        {touched.name && errors.phoneNo && <p className='text-xs text-red-500'>{errors.phoneNo}</p>}
                    </div>
                    <div className='flex flex-col gap-1 w-full'>
                        <label htmlFor="dob">Enter Name</label>
                        <Input type='date' id='dob' value={values.dob} onChange={handleChange} onBlur={handleBlur} placeholder="Enter DOB" />
                        {touched.name && errors.dob && <p className='text-xs text-red-500'>{errors.dob}</p>}
                    </div>
                    <div className='flex flex-col gap-1 w-full mt-3'>
                        <button type='submit' disabled={!isValid} className='mr-10 mb-3 px-7 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-medium shadow-lg transition duration-300'>Save</button>
                    </div>
                </form>
            }
        </Modal>
    )
}
