import React from 'react'
import useToast from '../../base/toaster/useToaster'
import { useStudents } from '../../../configuration/crud/useStudents'
import useLoading from '../../../configuration/common/useLoading'
import { useFormik } from 'formik'
import * as yup from 'yup'
import Container from '../../base/Container'
import Input from '../../base/Input'
import Button from '../../base/Button'
import Card from '../../base/Card'
import Modal from '../../base/Modal'


export default function AddStudent() {
    const toast = useToast()
    const { handleStudentsAdd } = useStudents()
    const { handleStartLoading, handleEndLoading } = useLoading()
    const initialValues = {
        name: "",
        address: "",
        phoneNo: "",
        dob: ""
    }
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
            handleAddStudent(val)
        }
    })
    const handleAddStudent = (val) => {
        handleStartLoading()
        handleStudentsAdd(val)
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
                    <Card title={"Add new students"} isBorder={true} borderColor='border-Blue-400'>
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
                                <button type='submit' disabled={!isValid}className='mr-10 px-7 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-medium shadow-lg transition duration-300' >Save</button>
                            </div>
                        </form>
                    </Card>
                    <Modal title={"add Student"}>
                        Modal test
                    </Modal>
                </div>
            </div>
        </Container>
    )
}
