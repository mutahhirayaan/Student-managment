const useStore = () => {
    const setStore = (data) => {
        sessionStorage.setItem('B0006student', JSON.stringify(data))
    }
    const getStore = () => {
        let data = sessionStorage.getItem('B0006student')
        if (data)
            return JSON.parse(data)
        else
            return null
    }
    const clearStore = () => {
        sessionStorage.clear('B0006student')
    }
    return (
        {
            setStore,
            getStore,
            clearStore
        }
    )
}
export default useStore