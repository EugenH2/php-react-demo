import { Link, Form } from "@inertiajs/react";
import { useCallback, useEffect, useContext } from "react"
import { ModalContext } from "../../../Contexts/modalContext";
import { UserContext } from "../../../Contexts/userContext";
import "../../../../css/styles/account/Authentication.css";

import { Spinner } from '@/components/ui/spinner';

import { store } from '@/routes/login';


function LoginB({ status = null, canResetPassword = true }) {
    const { setShowModals } = useContext(ModalContext);
    const { setCurrentUser } = useContext(UserContext);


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
        window.addEventListener("mousedown", clickedFormWrapperHandler, true);
        return () => { window.removeEventListener("mousedown", clickedFormWrapperHandler, true); };
    }, []);



    const handleClickSignUp = () => {
        window.removeEventListener("mousedown", clickedFormWrapperHandler, true);
        setShowModals({
            showLogin: false,
            showSignUp: true,
            showDisplayNameRegister: false
        });
    };

    const handleSubmit = async (event) => {
        setCurrentUser(null);
        window.removeEventListener("mousedown", clickedFormWrapperHandler, true);
        setShowModals({
            showLogin: false,
            showSignUp: false,
            showDisplayNameRegister: false
        });

    };


    return (
        <>
            <aside className="authenticationAside">
                <div className="formWrapper">

                    <h2>Log in</h2>

                    <Form {...store.form()}
                        onSuccess={handleSubmit}
                        resetOnSuccess={['password']}>
                        {({ processing, errors }) => (
                            <>
                                <p>
                                    <label htmlFor="email">E-Mail:</label>
                                    <input type="email" name="email" id="email" autoFocus autoComplete="email" placeholder="email@mail.com" autoCapitalize="off" autoCorrect="off" spellCheck="false" maxLength="80" required />
                                </p>
                                <p>
                                    <label htmlFor="password">Password:</label>
                                    <input type="password" id="password" name="password" autoComplete="current-password" autoCapitalize="off" autoCorrect="off" spellCheck="false" maxLength="80" required />
                                </p>

                                {errors.email && <div className="alert2">{errors.email}</div>}
                                {errors.password && <div className="alert2">{errors.password}</div>}

                                {canResetPassword && (
                                    <p className="formParagraph" id="formForgotPassword"><Link href={""}><span onClick={handleClickSignUp}>
                                        Forgot password?
                                    </span></Link></p>
                                )}

                                <button className="btn" type="submit" disabled={processing}>
                                    {processing ? <Spinner className="formSpinner"/> : "Log in"}
                                </button>

                                <p className="formParagraph">Don't have an account? <span onClick={handleClickSignUp}>Sign up</span></p>
                            </>
                        )}
                    </Form>

                    {status && (
                        <div className="alert1">
                            {status}
                        </div>
                    )}

                </div>
            </aside>
        </>
    );
}


export default LoginB;