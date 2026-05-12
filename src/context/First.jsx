import { useContext } from "react";
import { MyContext } from "./Context";

export default function First() {
    const { setName } = useContext(MyContext);

    return (
        <div>
            <input
                type="text"
                placeholder="Enter Name"
                onChange={(e) => setName(e.target.value)}
            />
        </div>
    );
}