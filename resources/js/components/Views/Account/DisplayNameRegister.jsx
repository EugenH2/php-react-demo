import { router } from '@inertiajs/react'
import { useContext, useEffect, useState, useCallback } from "react"
import { UserContext } from "../../../Contexts/userContext";
import { ModalContext } from "../../../Contexts/modalContext";
import "../../../../css/styles/account/Authentication.css";

import { formatDate } from "../../../utils/format";

import { editName } from '@/routes/profile';
import { getSameNameCounter } from '@/routes/profile';

import axios from 'axios';
import { Avatar } from "@mui/material";


const defaultFormFields = {
    username: ""
}

const defaultPreview = {
    usernamePreview: "",
    sameNameCounter: 0
}


const DisplayNameRegister = ({ disposable = false }) => {
    const [formFields, setFormFields] = useState(defaultFormFields);
    const [preview, setPreview] = useState(defaultPreview);
    const { setShowModals } = useContext(ModalContext);
    const { currentUser, setCurrentUser } = useContext(UserContext);


    const clickedFormWrapperHandler = useCallback(
        (event) => {
            if (event.target !== document.getElementsByClassName("formWrapper")[0]) {
                if (event.target.closest(".formWrapper") !== document.getElementsByClassName("formWrapper")[0]) {
                    setShowModals({
                        showLogin: false,
                        showSignUp: false,
                        showDisplayNameRegister: false
                    });

                    window.removeEventListener("mousedown", clickedFormWrapperHandler, true);
                }
            }
        }
        , [])

    useEffect(() => {
        if (disposable) {
            window.addEventListener("mousedown", clickedFormWrapperHandler, true);
            return () => { window.removeEventListener("mousedown", clickedFormWrapperHandler, true); };
        }
    }, []);


    const requestSameNameCounter = async (username) => {
        if (!username) { return; }

        try {
            axios.post(getSameNameCounter().url, { name: username })
                .then(({ data }) => {
                    if (username?.trim().toLowerCase() === currentUser?.user?.name?.trim().toLowerCase()) {
                        setPreview({ usernamePreview: username, sameNameCounter: currentUser?.user?.sameNameCounter });
                    }
                    else {
                        setPreview({ usernamePreview: username, sameNameCounter: data.sameNameCounter + 1 });
                    }
                })
                .catch((error) => {
                    console.log(error);
                });
        }
        catch (error) { console.log(error); }
    }


    const handleChange = (event) => {
        const username = event.target.value.replace(/#/g, '');
        setFormFields({ username: username });
        requestSameNameCounter(username.trim());
    };


    const handleSubmit = async (event) => {
        event.preventDefault();
        event.target[1].disabled = true;

        try {
            const username = formFields.username.trim();
            router.post(editName().url, { name: username });

        } catch (error) {
            alert(`Something went wrong. ${error} (Name registration Error: 804)`);
            event.target[1].disabled = false;
            return;
        }

        event.target[1].disabled = false;
        setCurrentUser(null);

        setShowModals({
            showLogin: false,
            showSignUp: false,
            showDisplayNameRegister: false
        });
    };

    const handleSkip = async (event) => {
        setShowModals({
            showLogin: false,
            showSignUp: false,
            showDisplayNameRegister: false
        });

        try {
            router.post(editName().url, { name: 'Anonymous' })

        } catch (error) {
            alert(`Something went wrong. ${error} (Name registration Error: 804)`);
            return;
        }

        setCurrentUser(null);
    }


    return (
        <aside className="authenticationAside">
            <div className="formWrapper">

                <h2>This is the name by which <br /> you will be known here.</h2>

                <form onSubmit={handleSubmit}>

                    <p>
                        <label htmlFor="displayName">Username:</label>
                        <input type="text" name="username" id="displayName" onChange={handleChange} value={formFields.username} autoComplete="username" autoCapitalize="off" autoCorrect="off" spellCheck="false" maxLength="40" required />
                    </p>

                    <p className="formParagraph">It can be anything non-abusive. Or be anonymous and <span onClick={handleSkip}>skip</span>.</p>

                    {formFields.username.length > 0 &&
                        <>
                            <p className="formParagraph">Preview:</p>
                            <article id="userNamePreview" className="forumMainTiles">

                                <section className="topForumMainTiles">

                                    <Avatar src={currentUser?.user?.avatar} />
                                    <div className="topInfoForumMainTiles">
                                        <h3>{preview.usernamePreview + (preview.sameNameCounter > 1 ? ' #' + preview.sameNameCounter : '')}</h3>
                                        <p>{formatDate(new Date())}</p>
                                    </div>

                                </section>

                                <section className="bottomForumMainTiles">
                                    <p>....</p>
                                </section>
                            </article>
                        </>
                    }

                    <button className="btn" type="submit">Create</button>

                </form>

            </div>
        </aside>
    );
}


export default DisplayNameRegister;







