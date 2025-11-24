let fullfilled = false;
let promise = null;

const useTime = (ms) => {
    if (!fullfilled) {
        throw promise || new Promise((res) => {
            setTimeout(() => {
                fullfilled = true;
                res();
            }, ms);
        })
    }
}

export default useTime;