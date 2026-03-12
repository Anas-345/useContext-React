import { useContext } from "react"
import { CountContext } from "../Context/CountContext"

export default function Button() {
        const {setCount} = useContext(CountContext)
    return <>
        <button onClick={() => setCount(prev => prev + 1)}>Click Me</button>
    </>
}