import { useState, useContext } from "react"
import { ModalContext } from "../../../Contexts/modalContext";
import "../../../../css/styles/forum/ForumIndex.css";

import ForumSidebar from "./ForumSidebar"
import ForumMain from "./forumMain/ForumMain"
import ContactsSidebar from "./ContactsSidebar"
import LoginB from "../account/LoginB";
import Register from "../account/Register";
import DisplayNameRegister from "../account/DisplayNameRegister";
import SettingsModal from "./SettingsModal"


const defaultShowMenus = {
    showDropDownProfile: false
}

function ForumIndex() {
    const { showModals } = useContext(ModalContext);
    const [showMenus, setShowMenus] = useState(defaultShowMenus);

    return (
        <>
            <div className="forum">

                <ForumSidebar propShowMenus={{ showMenus, setShowMenus }} />
                <ForumMain />
                <ContactsSidebar />


                {showModals.showSignUp && <Register />}
                {showModals.showLogin && <LoginB />}
                {showModals.showDisplayNameRegister &&
                    <DisplayNameRegister disposable={showModals.disposableDisplayNameRegister} />}
                {showModals.showSettings && <SettingsModal />}

            </div >
        </>
    );
}

export default ForumIndex;