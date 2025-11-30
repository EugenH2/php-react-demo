import { createContext, useState } from "react"

const defaultShowModals = {
    showLogin: false,
    showSignUp: false,
    showDisplayNameRegister: false,
    showSettings: false
}

export const ModalContext = createContext({
    showModals: {},
    setShowModals: () => null,
    showMobileMenu: false,
    setShowMobileMenu: () => null
});

export const ModalProvider = ({ children }) => {
    const [showModals, setShowModals] = useState(defaultShowModals);
    const [showMobileMenu, setShowMobileMenu] = useState(false);

    return <ModalContext.Provider value={{ showModals, setShowModals, showMobileMenu, setShowMobileMenu }}>{children}</ModalContext.Provider>;
};