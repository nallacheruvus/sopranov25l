import useTime from "./usePromise"

const MainComp = () => {
    useTime(5000);
    return <h1>Component Loaded...!</h1>
}

export default MainComp;