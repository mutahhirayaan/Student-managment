import React from 'react'
import useAuthenticate from '../auth/useAuthenticate'
import { createAxiosWithToken } from './createAxios'

export const useUser = () => {
    const { auth } = useAuthenticate()
    const handleGetUser = async (param) => {
        let res = await createAxiosWithToken(auth.data.token).get(`/ApplicationUser/GetAll`, param)
        return res
    }
    const handleUserAdd = async (param) =>{
        let res = await createAxiosWithToken(auth.data.token).post(`/ApplicationUser/Add`, param)
        return res
    }
    const handleUserUpdate = async (param) =>{
        let res = await createAxiosWithToken(auth.data.token).post(`/ApplicationUser/Update`, param)
        return res
    }
    return{
        handleGetUser,
        handleUserAdd,
        handleUserUpdate
    }
}
