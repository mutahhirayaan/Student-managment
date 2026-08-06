import { createContext, useContext, useState } from "react";

const loadingContext = createContext()
const useLoading = () => useContext(loadingContext)

const LoadingProvider = ({ children }) => {
    const [loading, setLoading] = useState(false)

    const handleStartLoading = () => {
        setLoading(true)
    }
    const handleEndLoading = () => {
        setLoading(false)
    }
    return (
        <loadingContext.Provider value={{ handleStartLoading, handleEndLoading, loading }}>
            {children}
        </loadingContext.Provider>
    )
}
export default useLoading
export { LoadingProvider }