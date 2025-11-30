import "../../../../css/styles/forum/ContactsSidebar.css";

/*import SearchIcon from "@mui/icons-material/Search";
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import AutoStoriesOutlinedIcon from '@mui/icons-material/AutoStoriesOutlined';
//import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined'; //Profil
import { Avatar, IconButton } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import ForumIcon from  "@mui/icons-material/Forum";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import ExpandMoreIcon from  "@mui/icons-material/ExpandMore";*/

//<div className="forumSidebar">

/*<div className="forumSidebarIcons forumSidebarIcons--active">
    <Avatar/><h4>name</h4>
</div>*/

function ContactsSidebar() {
    return (
            <aside className="contactsSidebarAside">
                <nav >
                    <div className="forumSidebarIcons forumSidebarIcons--active">
                        <h3>Join Discord</h3>
                    </div>
            
                </nav>
            </aside>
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
                    


export default ContactsSidebar;