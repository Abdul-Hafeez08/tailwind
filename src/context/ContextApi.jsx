import { createContext, useState } from "react";

export const MyContext = createContext();

export default function MyProvider({ children }) {
    const [name, setName] = useState("");

    return (
        <MyContext.Provider value={{ name, setName }}>
            {children}
        </MyContext.Provider>
    );
}