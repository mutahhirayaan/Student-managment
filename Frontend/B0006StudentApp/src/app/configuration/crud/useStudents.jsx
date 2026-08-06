import React from 'react'
import useAuthenticate from '../auth/useAuthenticate'
import { createAxiosWithToken } from './createAxios'

export const useStudents = () => {
    const { auth } = useAuthenticate()
    const handleStudentsGetStudents = async (param) => {
        let res = await createAxiosWithToken(auth.data.token).get(`/Student/GetStudents?PageNo=${param.pageNo}&PageSize=${param.pageSize}`)
        return res
    }
    const handleStudentsAdd = async (param) => {
        let res = await createAxiosWithToken(auth.data.token).post(`/Student/Add`, param)
        return res
    }
        const handleStudentsUpdate = async (param) => {
        let res = await createAxiosWithToken(auth.data.token).post(`/Student/Update`, param)
        return res
    }
    const handleStudentsDelete = async (param) => {
        let res = await createAxiosWithToken(auth.data.token).delete(`/Student/Delete?Id=${param.id}`)
        return res
    }
    return {
        handleStudentsGetStudents,
        handleStudentsAdd,
        handleStudentsUpdate,
        handleStudentsDelete
    }
}
