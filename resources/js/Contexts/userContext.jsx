import { usePage } from "@inertiajs/react";
import { createContext, useState, useEffect } from "react"


export const UserContext = createContext({
    currentUser: null,
    setCurrentUser: () => null
});

export const UserProvider = ({ children }) => {
    const page = usePage();
    const auth = page?.props?.auth;
    const [currentUser, setCurrentUser] = useState(null);

    useEffect(() => {
        if (page?.props?.auth.user) {
            setCurrentUser(auth);
        }
    }, [auth]);


    return <UserContext.Provider value={{ currentUser, setCurrentUser }}>{children}</UserContext.Provider>;
};