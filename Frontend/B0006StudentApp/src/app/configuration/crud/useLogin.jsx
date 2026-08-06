import { createAxios } from "./createAxios"

export const useLogin = () => {

    const handleUserAuthenticate = async (param) => {
        let res = await createAxios().post(`/ApplicationUser/Authenticate`, param)
        return res
    }
    return {
        handleUserAuthenticate
    }
}