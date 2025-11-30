import { useEffect, useCallback, useContext } from "react"
import { ModalContext} from "../../../Contexts/modalContext";
import { UserContext } from "../../../Contexts/userContext";
import "../../../../css/styles/forum/DropDownProfile.css";

import { logout } from '@/routes';

import axios from 'axios';


const DropDownProfile = (props) => {
  const { showModals, setShowModals } = useContext(ModalContext);
  const { setCurrentUser } = useContext(UserContext);

  const clickedFormWrapperHandler = useCallback(
    (event) => {
      //if (event.target.closest("#signUpButton") !== document.getElementById("signUpButton")) {
      if (event.target !== document.getElementById("dropdownProfile")) {
        if (event.target.closest(".dropdown-content") !== document.getElementById("dropdownProfile")) {
          if (event.target.closest("#profilButtonForumSidebar") !== document.getElementById("profilButtonForumSidebar")) {
            props.propShowMenus.setShowMenus(
              { ...props.propShowMenus.showMenus.showDropDownProfile, showDropDownProfile: false });
            window.removeEventListener("mousedown", clickedFormWrapperHandler, true);
          }
        }
        // }
      }
    }, [])

  useEffect(() => {
    window.addEventListener("mousedown", clickedFormWrapperHandler, true);
    return () => { window.removeEventListener("mousedown", clickedFormWrapperHandler, true); };
  }, []);


  const settingsHandler = () => {
    setShowModals({
      showLogin: false,
      showSignUp: false,
      showDisplayNameRegister: false,
      showSettings: true
    });

    props.propShowMenus.setShowMenus({ ...props.propShowMenus.showMenus, showDropDownProfile: false })
  }


  const logoutHandler = async () => {
    axios.post(logout().url
        ).then((response) => {

        }).catch((error) => {
            alert("Something went wrong.");
        });

    setCurrentUser(null);
    
    props.propShowMenus.setShowMenus({ ...props.propShowMenus.showMenus, showDropDownProfile: false })
  }

  return (
    <section id="dropdownProfile" className="dropdown-content">
      <div onClick={settingsHandler} className="forumSidebarIcons forumSidebarIcons--active">
        <h4>Settings</h4>
      </div>
      <div onClick={logoutHandler} className="forumSidebarIcons forumSidebarIcons--active">
        <h4>Logout</h4>
      </div>
    </section>
  )
}


export default DropDownProfile;