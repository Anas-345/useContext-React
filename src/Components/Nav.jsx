import { useContext } from "react";
import Button from "./Button";
import { CountContext } from "../Context/CountContext";

export default function Nav() {
    const {count} = useContext(CountContext)
    return <>
    <h1>{count}</h1>
    <Button />
    </>
}