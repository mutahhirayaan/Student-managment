import React from 'react'
import useAuthenticate from '../auth/useAuthenticate'
import { createAxiosWithToken } from './createAxios'

export const useAllotments = () => {
    const { auth } = useAuthenticate()
    const handleAllotmentsGetAllotment = async (param) => {
        let res = await createAxiosWithToken(auth.data.token).get(`/Allotment/GetAllotments?PageNo=${param.pageNo}&PageSize=${param.pageSize}`)
        return res
    }
    const handleAllotmentsAdd = async (param) => {
        let res = await createAxiosWithToken(auth.data.token).post(`/Allotment/Add`, param)
        return res
    }
        const handleAllotmentsUpdate = async (param) => {
        let res = await createAxiosWithToken(auth.data.token).post(`/Allotment/Update`, param)
        return res
    }
    const handleAllotmentsDelete = async (param) => {
        let res = await createAxiosWithToken(auth.data.token).delete(`/Allotment/Delete?Id=${param.id}`)
        return res
    }
    return {
        handleAllotmentsGetAllotment,
        handleAllotmentsAdd,
        handleAllotmentsUpdate,
        handleAllotmentsDelete
    }
}
