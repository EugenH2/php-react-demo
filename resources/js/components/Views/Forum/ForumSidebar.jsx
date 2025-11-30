import { Link } from "@inertiajs/react";
import { useContext } from "react"
import { UserContext } from "../../../Contexts/userContext";
import { ModalContext } from "../../../Contexts/modalContext";
//import { Link } from "react-router-dom"
import "../../../../css/styles/forum/ForumSidebar.css";

import DropDownProfile from "./DropDownProfile"

import { show } from '@/routes/forum';

import SearchIcon from "@mui/icons-material/Search";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import AutoStoriesOutlinedIcon from "@mui/icons-material/AutoStoriesOutlined";
//import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined'; //Profil
import { Avatar } from "@mui/material";
import FitbitOutlinedIcon from '@mui/icons-material/FitbitOutlined';


//<div className="forumSidebar">
function ForumSidebar(props) {
  const { showModals, setShowModals } = useContext(ModalContext);
  const { currentUser } = useContext(UserContext);


  function handleClickSignUp() {
    setShowModals({
      showLogin: false,
      showSignUp: true,
      showDisplayNameRegister: false
    });
  }

  function handleClickLogIn() {
    setShowModals({
      showLogin: true,
      showSignUp: false,
      showDisplayNameRegister: false
    });

  }

  function handleClickProfile() {
    if (!props.propShowMenus.showMenus.showDropDownProfile) {
      props.propShowMenus.setShowMenus(
        { ...props.propShowMenus.showMenus.showDropDownProfile, showDropDownProfile: true })
    }
    else {
      props.propShowMenus.setShowMenus(
        { ...props.propShowMenus.showMenus.showDropDownProfile, showDropDownProfile: false })
    }
  }

  return (
    <>
      <aside className="forumSidebarAside">
        <nav>
          <div className="forumSidebarSearchDiv forumSidebarIcons">
            <SearchIcon />
            <input
              className="forumSidebarSearchInput"
              type="search"
              placeholder="Search"
            />
          </div>

          <Link href={show("main").url}>
            <div className="forumSidebarIcons forumSidebarIcons--active">
              <HomeOutlinedIcon fontSize="large" />
              <h4>Main</h4>
            </div>
          </Link>

          <Link href={show("side").url}>
            <div className="forumSidebarIcons forumSidebarIcons--active">
              <FitbitOutlinedIcon fontSize="large" />
              <h4>Side</h4>
            </div>
          </Link>

          <div className="forumSidebarIcons forumSidebarIcons--active">
            <AutoStoriesOutlinedIcon fontSize="large" />
            <h4>Pages</h4>
          </div>

          {!currentUser ? (
            <div onClick={handleClickSignUp} className="forumSidebarIcons forumSidebarIcons--active">
              <Avatar />
              <h4 className="forumSidebarProfilH4">Sign&nbsp;in</h4>
            </div>
          ) : (
            <>
              <div onClick={handleClickProfile} id="profilButtonForumSidebar" className="forumSidebarIcons forumSidebarIcons--active" >
                <Avatar src={currentUser?.user?.avatar} />
                <h4 className="forumSidebarProfilH4">Profile</h4>
              </div>
              {props.propShowMenus.showMenus.showDropDownProfile && <DropDownProfile propShowMenus={props.propShowMenus} />}
            </>
          )}
        </nav>
      </aside>

      <div id="forumSidebarSpace">
        <div id="forumSidebarSpace2">
        </div>
      </div>
    </>
  );
}
/*
<IconButton>
                        <AddIcon />
                    </IconButton>
                    <IconButton>
                        <ForumIcon />
                    </IconButton>
                    <IconButton>
                        <NotificationsActiveIcon />
                    </IconButton>
                    <IconButton>
                        <ExpandMoreIcon />
                    </IconButton>
*/

export default ForumSidebar;
