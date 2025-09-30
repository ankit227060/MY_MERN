// To understand class component.

import { useEffect, useState } from "react"
function FunctionCom({ name }) {

    const [num, setNum] = useState(45);

    async function fetchData() {
        console.log("data fetching...");
    }
    // let timer = setInterval(() => {
    //     console.log("hello function component");
    // }, 1000)
    //handling life cycle methods alone
    useEffect(() => {
        fetchData();

        // return function () {
        //     clearInterval(timer)
        // }
    }, [num])


    return (
        <div>
            <h1>{name}</h1>
            <h1>
                Functional Component
            </h1>
            <button onClick={() => setNum(num + 1)} className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-blue-600 ">increment</button>
            <p>
                {num}
            </p>
        </div>
    )
}
export default FunctionCom