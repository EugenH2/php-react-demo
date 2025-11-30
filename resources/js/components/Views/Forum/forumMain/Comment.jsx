import { useContext, useEffect, useState, useRef } from "react"
import { UserContext } from "../../../../Contexts/userContext";
import { ModalContext } from "../../../../Contexts/modalContext";
import { ArticlesContext } from "../../../../Contexts/articlesContext";
import "../../../../../css/styles/forum/forumMain/PostedArticles.css";

import { Avatar } from "@mui/material";
/*import ThumbUpOffAltRoundedIcon from '@mui/icons-material/ThumbUpOffAltRounded';
import RecommendRoundedIcon from '@mui/icons-material/RecommendRounded';
import ArticleIcon from '@mui/icons-material/Article';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import ThumbUpOutlinedIcon from '@mui/icons-material/ThumbUpOutlined';
import ThumbUpAltIcon from '@mui/icons-material/ThumbUpAlt';*/

import { formatDate, updateMessageLinks } from "../../../../utils/format";


function Comment({ commentId, user, timestamp, message, forumCategory }) {
    const { showModals, setShowModals } = useContext(ModalContext);
    const { currentUser } = useContext(UserContext);

    const [profilePic, setProfilePic] = useState();
    const [messageTiles, setMessageTiles] = useState([]);

    const pElementRef = useRef(null);
    const [overflowComment, setOverflowComment] = useState({ showExpand: false, showCollapse: false });


    useEffect(() => {
        async function updateUserData() {
            try {
                const textAndURLs = await updateMessageLinks(message);
                setMessageTiles(textAndURLs);
                setProfilePic(currentUser?.user?.avatar);
            }
            catch {
                //items.username = "Anonymous"
            }
        }

        updateUserData();
    }, []);


    useEffect(() => {
        if (pElementRef.current.clientHeight < pElementRef.current.scrollHeight) {
            setOverflowComment({ showExpand: true, showCollapse: false });
        }
    }, [messageTiles]);


    function handleExpandClick() {
        if (pElementRef.current.scrollHeight < 3000) {
            pElementRef.current.style.maxHeight = "fit-content";
        }
        else {
            pElementRef.current.style.maxHeight = "50rem";
            pElementRef.current.style.overflow = "auto";
        }

        setOverflowComment({ showExpand: false, showCollapse: true });
    }


    function handleCollapseClick() {
        pElementRef.current.style.maxHeight = "25.4rem";
        pElementRef.current.style.overflow = "hidden";

        setOverflowComment({ showExpand: true, showCollapse: false });
    }

    return (
        <>
            <article className="forumMainTiles commentMainTiles">

                <section className="topForumMainTiles">

                    <Avatar src={profilePic} sx={{ width: 35, height: 35 }} />
                    <div className="topInfoForumMainTiles">
                        <h3>{user?.username + (user?.sameNameCounter > 1 ? ' #' + user?.sameNameCounter : '')}</h3>
                        <p>{formatDate(new Date(timestamp))}</p>
                    </div>

                </section>

                <section className="bottomForumMainTiles">
                    {messageTiles.length == 0 ? (<p ref={pElementRef} className="bottomCommentMainTilesP">{message}</p>) : (
                        <p className="bottomCommentMainTilesP" ref={pElementRef}>
                            {messageTiles.map((messageTile) => {
                                if (messageTile.textType == 1) {
                                    return <span key={commentId + messageTile.pos}>{messageTile.text}</span>;
                                }
                                else if (!messageTile.textType) {
                                    return (
                                        <span key={commentId + messageTile.pos}>
                                            <a href={messageTile.text} target="_blank" rel="noopener noreferrer ugc">{messageTile.text}</a>
                                        </span>
                                    );
                                }
                                else if (messageTile.textType == 3) {
                                    return (
                                        <span key={commentId + messageTile.pos}>
                                            <a href={"//" + messageTile.text} target="_blank" rel="noopener noreferrer ugc">{messageTile.text}</a>
                                        </span>
                                    );
                                }
                                else if (messageTile.textType == 2) {
                                    return (
                                        <span key={commentId + messageTile.pos}>
                                            <a href={messageTile.text} target="_blank">{messageTile.text}</a>
                                            <span className="postedImages">
                                                <a href={messageTile.text} target="_blank" rel="noopener noreferrer ugc">
                                                    <img src={messageTile.text} alt={`Posted Image, link: ${messageTile.text}`} />
                                                </a>
                                            </span>
                                        </span>
                                    );
                                }
                            })}
                        </p>
                    )}
                </section>

                {overflowComment.showExpand && <p className="expandForumMainTiles" onClick={handleExpandClick}>Show more</p>}
                {overflowComment.showCollapse && <p className="expandForumMainTiles" onClick={handleCollapseClick}>Show less</p>}


            </article>
        </>
    );
}

export default Comment;