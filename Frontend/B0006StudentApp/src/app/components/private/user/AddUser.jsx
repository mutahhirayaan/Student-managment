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
import { useUser } from '../../../configuration/crud/useUser'


export default function AddStudent() {
    const toast = useToast()
    const { handleUserAdd } = useUser()
    const { handleStartLoading, handleEndLoading } = useLoading()
    const initialValues = {
        id: "",
        userName: "",
        phoneNumber: "",
        email: "",
        fullName: "",
        address: "",
        role: ""
    }
    const validationSchema = yup.object().shape({
        userName: yup.string().required("Name is Required"),
        phoneNumber: yup.string().required
            ("Phone No. is Required")
            .min(10, "Invalid phone no.")
            .max(10, "Invalid phone no."),
        email: yup.string().required("Email is Required"),
        fullName: yup.string().required("Fullname is Required"),
        role: yup.string().required("Role is Required"),
    })
    const { values, setValues, errors, touched, isValid, handleBlur, handleChange, handleSubmit } = useFormik({
        initialValues,
        validationSchema,
        onSubmit(val) {
            handleAddUser(val)
        }
    })
    const handleAddUser = (val) => {
        handleStartLoading()
        handleUserAdd(val)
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
            <div className='flex items-center justify-center pt-18'>
                <div className='w-full sm:w-3/4 lg:w-2/3'>
                    <Card title={"Add User"} isBorder={true} borderColor='border-Blue-400'>
                        <form onSubmit={handleSubmit} className='flex flex-col gap-3'>
                            <div className='flex flex-col gap-1 w-full'>
                                <label htmlFor="userName">Enter User Name</label>
                                <Input id='userName' value={values.userName} onChange={handleChange} onBlur={handleBlur} placeholder="Enter userName" />
                                {touched.userName && errors.userName && <p className='text-xs text-red-500'>{errors.userName}</p>}
                            </div>
                            <div className='flex flex-col gap-1 w-full'>
                                <label htmlFor="phoneNumber">Enter Phone No</label>
                                <Input id='phoneNumber' value={values.phoneNumber} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Phone Number" />
                                {touched.phoneNumber && errors.phoneNumber && <p className='text-xs text-red-500'>{errors.phoneNumber}</p>}
                            </div>
                            <div className='flex flex-col gap-1 w-full'>
                                <label htmlFor="email">Enter email</label>
                                <Input id='email' value={values.email} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Email" />
                                {touched.email && errors.email && <p className='text-xs text-red-500'>{errors.email}</p>}
                            </div>
                            <div className='flex flex-col gap-1 w-full'>
                                <label htmlFor="fullName">Enter Full Name</label>
                                <Input id='fullName' value={values.fullName} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Full Name" />
                                {touched.fullName && errors.fullName && <p className='text-xs text-red-500'>{errors.fullName}</p>}
                            </div>
                            <div className='flex flex-col gap-1 w-full'>
                                <label htmlFor="address">Enter Address</label>
                                <Input id='address' value={values.address} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Address" />
                            </div>
                            <div className='flex flex-col gap-1 w-full'>
                                <label htmlFor="role">Enter Role</label>
                                <Input id='role' value={values.role} onChange={(e) => setValues({ ...values, role: Number(e.target.value) })} onBlur={handleBlur} placeholder="Enter Role" />
                                {touched.role && errors.role && (<p className='text-xs text-red-500'>{errors.role}</p>)}
                            </div>
                            <div className='flex flex-col gap-1 w-full mt-3'>
                                <button type='submit' disabled={!isValid} className='mr-10 px-7 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-medium shadow-lg transition duration-300'>Save</button>
                            </div>
                        </form>
                    </Card>
                    <Modal title={"add user"}>
                        Modal test
                    </Modal>
                </div>
            </div>
        </Container>
    )
}
