import { router } from '@inertiajs/react'
import { useState, useContext, useCallback, useEffect, useRef } from "react"
import { UserContext } from "../../../Contexts/userContext";
import { ModalContext } from "../../../Contexts/modalContext";
import "../../../../css/styles/forum/SettingsModal.css";

import { doesImageExist, formatDate } from "../../../utils/format";

import { editAvatar } from '@/routes/profile';

import { Avatar, Button } from "@mui/material";
//import SearchIcon from "@mui/icons-material/Search";
//import { ImageOutlined } from "@mui/icons-material";


const defaultFormFields = {
    profilePicSettings: ""
}

const SettingsModal = () => {
    const { currentUser } = useContext(UserContext);
    const { setShowModals } = useContext(ModalContext);
    const [formFields, setFormFields] = useState(defaultFormFields);
    const { profilePicSettings } = formFields;
    const pasteRef = useRef(false);
    const [errorMessages, setErrorMessages] = useState({});


    const clickedFormWrapperHandler = useCallback(
        (event) => {
            if (event.target !== document.getElementsByClassName("settingsWrapper")[0]) {
                if (event.target.closest(".settingsWrapper") !== document.getElementsByClassName("settingsWrapper")[0]) {
                    if (event.target !== document.documentElement) {
                        setShowModals({
                            showLogin: false,
                            showSignUp: false,
                            showDisplayNameRegister: false,
                            showSettings: false
                        });
                    }
                }
            }
        }, [])

    useEffect(() => {
        window.addEventListener("mousedown", clickedFormWrapperHandler, true);
        return () => { window.removeEventListener("mousedown", clickedFormWrapperHandler, true); };
    }, []);


    const setProfilePic = async (profilePicURL) => {
        const ImageExistResponse = await doesImageExist(profilePicURL)

        if (ImageExistResponse || profilePicURL == "") {
            try {
                router.post(editAvatar().url, { url: profilePicURL })

            } catch (error) {
                alert(`Something went wrong. ${error} (Save avatar Error: 805)`);
                return;
            }
        }
        else {
            setErrorMessages({ ...errorMessages, profilePicError: true });
        }
    };

    const handleSubmitProfilePic = async (event) => {
        event.preventDefault();
        setProfilePic(profilePicSettings);
    };

    const handleChangeProfilePic = (event) => {
        setFormFields(formFields => ({ ...formFields, [event.target.id]: event.target.value }));
        if (pasteRef.current) {
            setProfilePic(event.target.value);
            pasteRef.current = false;
        }
    };

    const handlePasteProfilePic = (event) => {
        pasteRef.current = true;
    };


    const handleClickNameEdit = (event) => {
        setShowModals({
            showLogin: false,
            showSignUp: false,
            showDisplayNameRegister: true,
            disposableDisplayNameRegister: true
        });
    };


    return (
        <aside className="settingsAside">
            <div className="settingsWrapper">

                <section className="topForumMainTiles">
                    <Avatar src={currentUser?.user?.avatar} />
                    <div className="topInfoForumMainTiles">
                        <h3>{currentUser?.user?.name + (currentUser?.user?.sameNameCounter > 1 ? ' #' + currentUser?.user?.sameNameCounter : '')}</h3>
                        <p>{formatDate(new Date(), false)}</p>
                    </div>
                </section>

                <section className="editModalInput">

                    <h4>Profile:</h4>

                    <form onSubmit={handleSubmitProfilePic} className="optionLine">
                        <label htmlFor="profilePicSettings">Profile picture:</label>
                        <input placeholder="https:// link to the image " type="search" name="profilePicSettings" id="profilePicSettings" onChange={handleChangeProfilePic} onPaste={handlePasteProfilePic} value={profilePicSettings} autoComplete="off" />
                        <div><Button variant="outlined" type="submit">Load</Button></div>
                    </form>
                    {errorMessages?.profilePicError && <p className="alert1">Not a valid link to the image.</p>}

                    <form className="optionLine">
                        <label htmlFor="profilePicSettings">Display name:</label>
                        <div className="optionValue">{currentUser?.user?.name + (currentUser?.user?.sameNameCounter > 1 ? ' #' + currentUser?.user?.sameNameCounter : '')}</div>
                        <div><Button variant="outlined" onClick={handleClickNameEdit}>Edit</Button></div>
                    </form>

                </section>

            </div>
        </aside>
    );
}

export default SettingsModal;