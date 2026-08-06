import { createContext, useContext, useState } from "react";
import Toaster from "./Toaster";

const toastContext = createContext()
const useToast = () => useContext(toastContext)

const ToastProvider = ({ children }) => {
    const [toast, setToast] = useState([])
    const open = (text) => {
        let id = Date.now()
        setToast([...toast, { id: id, text: text }])
        setTimeout(() => close(id), 3000)
    }
    const close = (id) => setToast(t => t.filter(item => id != item.id))
    return (
        <toastContext.Provider value={{ open }}>
            {children}
            {toast.length > 0 &&
                <div class="fixed flex items-center flex-col gap-4 w-full max-w-xs p-4 z-50 divide-x rtl:divide-x-reverse divide-gray-200 right-5 bottom-5 ">
                    {toast.map(item =>
                        <Toaster close={close} text={item.text} id={item.id} />
                    )}
                </div>
            }
        </toastContext.Provider>
    )
}
export default useToast
export { ToastProvider }