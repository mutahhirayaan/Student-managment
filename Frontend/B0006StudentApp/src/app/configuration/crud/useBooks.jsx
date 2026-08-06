import React from 'react'
import useAuthenticate from '../auth/useAuthenticate'
import { createAxiosWithToken } from './createAxios'

export const useBooks = () => {
    const { auth } = useAuthenticate()
    const handleBookGetBook1 = async (id) => {
        let res = await createAxiosWithToken(auth.data.token).get(`/Book/GetBook?Id=${id}`)
        return res
    }
    const handleBooksGetBook = async (param) => {
        let res = await createAxiosWithToken(auth.data.token).get(`/Book/GetBooks?PageNo=${param.pageNo}&PageSize=${param.pageSize}`)
        return res
    }
    const handleBooksAdd = async (param) => {
        let res = await createAxiosWithToken(auth.data.token).post(`/Book/Add`, param)
        return res
    }
    const handleBooksUpdate = async (param) => {
        let res = await createAxiosWithToken(auth.data.token).post(`/Book/Update`, param)
        return res
    }
    const handleBooksDelete = async (param) => {
        let res = await createAxiosWithToken(auth.data.token).delete(`/Book/Delete?Id=${param.id}`)
        return res
    }
    
    return {
        handleBookGetBook1,
        handleBooksGetBook,
        handleBooksAdd,
        handleBooksUpdate,
        handleBooksDelete
    }
}
