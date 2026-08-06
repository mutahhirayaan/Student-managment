import { createContext, useContext, useState } from "react";
import useStore from "./useStore";

const authenticateContext = createContext()
const useAuthenticate = () => useContext(authenticateContext)
const { getStore, setStore, clearStore } = useStore()

const init = {
    isLogin: false,
    data: undefined,
    role: null,
    // token: null,
    // userName:null
}
const storeData = getStore()
const AutheticateProvider = ({ children }) => {
    const [auth, setAuth] = useState(storeData ? storeData : init)

    const handleLogIn = (data) => {
        setAuth({
            isLogin: true,
            data: data,
            role: data.role,
            // token : data.token,
            // userName: data.userName
        })
        setStore({
            isLogin: true,
            data: data,
            role: data.role,
            // token : data.token,
            // userName: data.userName
        })
    }
    const handleLogOut = () => {
        setAuth(init)
        clearStore()
    }
    return (
        <authenticateContext.Provider value={{ handleLogIn, handleLogOut, auth }}>
            {children}
        </authenticateContext.Provider>
    )
}
export default useAuthenticate
export { AutheticateProvider }