import { Form } from "@inertiajs/react";
import { useCallback, useEffect, useContext } from "react";
import { ModalContext } from "../../../Contexts/modalContext";
import "../../../../css/styles/account/Authentication.css";

import { Spinner } from '@/components/ui/spinner';

import RegisteredUserController from '@/actions/App/Http/Controllers/Auth/RegisteredUserController';


const Register = () => {
    const { setShowModals } = useContext(ModalContext);


    const clickedFormWrapperHandler = useCallback(
        (event) => {
            //if (event.target.closest("#signUpButton") !== document.getElementById("signUpButton")) {
            if (event.target !== document.getElementsByClassName("formWrapper")[0]) {
                if (event.target.closest(".formWrapper") !== document.getElementsByClassName("formWrapper")[0]) {
                    setShowModals({
                        showLogin: false,
                        showSignUp: false,
                        showDisplayNameRegister: false
                    });

                    window.removeEventListener("mousedown", clickedFormWrapperHandler, true);
                }
                // }
            }
        }, [])

    useEffect(() => {
        //document.getElementById("buttonCreateAcount").disabled = false;
        window.addEventListener("mousedown", clickedFormWrapperHandler, true);
        return () => { window.removeEventListener("mousedown", clickedFormWrapperHandler, true); };
    }, []);


    const handleClickLogIn = () => {
        window.removeEventListener("mousedown", clickedFormWrapperHandler, true);
        setShowModals({
            showLogin: true,
            showSignUp: false,
            showDisplayNameRegister: false
        });

    };


    const handleSubmit = async (event) => {
        //setCurrentUser(null);
        window.removeEventListener("mousedown", clickedFormWrapperHandler, true);
        setShowModals({
            showLogin: false,
            showSignUp: false,
            showDisplayNameRegister: true
        });
    };


    return (
        <>
            <aside className="authenticationAside">
                <div className="formWrapper">

                    <h2>Create New Account</h2>

                    <Form
                        {...RegisteredUserController.store.form()}
                        onSuccess={handleSubmit}
                        resetOnSuccess={['password']}
                        disableWhileProcessing
                    >
                        {({ processing, errors }) => (
                            <>
                                <p>
                                    <label htmlFor="email">E-Mail:</label>
                                    <input type="email" name="email" id="email" autoFocus placeholder="email@mail.com" autoComplete="email" autoCapitalize="off" autoCorrect="off" spellCheck="false" maxLength="80" required />
                                </p>
                                <p>
                                    <label htmlFor="email_confirmation">Confirm E-Mail:</label>
                                    <input type="email" name="email_confirmation" id="email_confirmation" placeholder="email@mail.com" autoComplete="email" autoCapitalize="off" autoCorrect="off" spellCheck="false" maxLength="80" required />
                                </p>
                                <p>
                                    <label htmlFor="password">Password:</label>
                                    <input type="password" id="password" name="password" minLength="4" autoComplete="new-password" autoCapitalize="off" autoCorrect="off" spellCheck="false" maxLength="80" required />
                                </p>

                                <div className="formErrorDiv">
                                    {errors.email && <div className="alert2">{errors.email}</div>}
                                    {errors.password && <div className="alert2">{errors.password}</div>}
                                </div>

                                <button className="btn" id="buttonCreateAcount" type="submit" disabled={processing}>
                                    {processing ? <Spinner className="formSpinner" /> : "Create Account"}
                                </button>

                                <p className="formParagraph">Already have an account? <span onClick={handleClickLogIn}>Log in</span></p>
                            </>
                        )}
                    </Form>

                </div>
            </aside>
        </>
    );
}


export default Register;
