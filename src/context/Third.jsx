import { useContext } from "react";
import { MyContext } from "./Context";

export default function Third() {
    const { name } = useContext(MyContext);

    return <h1>{name}</h1>;
}