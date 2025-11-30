import { useContext, useEffect, useState, useRef, useLayoutEffect } from "react"
import { UserContext } from "../../../../Contexts/userContext";
import { ModalContext } from "../../../../Contexts/modalContext";
import { ArticlesContext } from "../../../../Contexts/articlesContext";
import { EventBusContext } from "../../../../Contexts/EventBusContext";
import "../../../../../css/styles/forum/forumMain/Comment.css";

import { loadNextComment } from '@/routes/comment';
import { loadPreviousComment } from '@/routes/comment';
import { store as storeLike } from '@/routes/like';
import { store as storeRecommend } from '@/routes/recommend';
import { asc as ascComment } from '@/routes/comment';
import { desc as descComment } from '@/routes/comment';

import axios from 'axios';
import { Avatar } from "@mui/material";
import ThumbUpOffAltRoundedIcon from '@mui/icons-material/ThumbUpOffAltRounded';
/*import RecommendRoundedIcon from '@mui/icons-material/RecommendRounded';*/
import ArticleIcon from '@mui/icons-material/Article';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import ThumbUpOutlinedIcon from '@mui/icons-material/ThumbUpOutlined';
import ThumbUpAltIcon from '@mui/icons-material/ThumbUpAlt';
import SwapVertRoundedIcon from '@mui/icons-material/SwapVertRounded';

import CommentPosting from "./CommentPosting";
import Comment from "./Comment";
import { formatDate, updateMessageLinks } from "../../../../utils/format";


const commentsPaginateLength = 20;

function PostedArticles({ articleId, user, timestamp, message,
    likesNames, recommendsNames, likes_exists, recommends_exists, likes, recommends,
    forumCategory, commentsPerMessage }) {

    const { setShowModals } = useContext(ModalContext);
    const { currentUser } = useContext(UserContext);
    const { setArticles } = useContext(ArticlesContext);
    const { on } = useContext(EventBusContext);

    const [profilePic, setProfilePic] = useState();
    const [messageTiles, setMessageTiles] = useState([]);

    const [isCommentsSection, setIsCommentsSection] = useState(false);

    const orderAscDesc = useRef("desc"); //to change asc as default: in useEffect()[] remove scrollTop=scrollHeight, change to ->oldest() and remove ->reverse() in commentresource 'comments' backend
    const commentsSectionRef = useRef(null);
    const scrollTo = useRef(false);
    const loadIntersectBottom = useRef(null);
    const loadIntersectTop = useRef(null);
    const noMoreMessagesRef = useRef(false);


    useLayoutEffect(() => {
        setIsCommentsSection(commentsSectionRef.current && true);
    }, []);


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


        if (commentsSectionRef.current) {
            commentsSectionRef.current.scrollTop = commentsSectionRef.current.scrollHeight;
        }
    }, []);

    useEffect(() => {
        const offCreated = on("comment.created", { articleId: articleId, cb: onCommentPosting });

        return () => {
            offCreated();
        };
    }, [currentUser]);


    const handleClickRating = (fieldName) => {
        if (!currentUser) {
            setShowModals({
                showLogin: false,
                showSignUp: true,
                showDisplayNameRegister: false
            });

            return;
        }

        //const routePost = fieldName  + ".store"
        const routePost = fieldName === "like" ? storeLike().url : storeRecommend().url;
        const formData = new FormData();
        formData.append("article_id", articleId);

        axios.post(routePost, formData
        ).then((response) => {

        }).catch((error) => {
            alert("Something went wrong. Error: 808");
        });
    }


    const getCommentAscDesc = (AscDesc) => {
        //const routeName = "comment." + AscDesc;
        const routeGet = AscDesc === "asc" ? ascComment(articleId).url : descComment(articleId).url;

        axios.get(routeGet)
            .then(({ data }) => {
                noMoreMessagesRef.current = false;
                if (orderAscDesc.current === "asc") { scrollTo.current = "asc"; }
                else { scrollTo.current = "desc"; }

                setArticles((prevArticles) => {
                    const index = prevArticles.articles.data.findIndex(
                        article => article.id === articleId
                    );

                    if (index === -1) { return prevArticles; } //unnecessary

                    prevArticles.articles.data[index].comments =
                        AscDesc == "desc" ? data.data.reverse() : data.data;

                    return { ...prevArticles };
                });
            })
    }

    const handleClickAscDesc = () => {
        let ascDesc = orderAscDesc.current === "desc" ? "asc" : "desc"

        if (commentsSectionRef.current.scrollTop >
            commentsSectionRef.current.scrollHeight - commentsSectionRef.current.offsetHeight - 10) {
            ascDesc = "asc";
        }

        if (commentsSectionRef.current.scrollTop == 0) {
            ascDesc = "desc";
        }

        orderAscDesc.current = ascDesc;
        getCommentAscDesc(ascDesc);
    }

    const onCommentPosting = (data) => {
        if (data.event === "comment.created") {
            if (currentUser?.user?.id == data.comment.user.userId) {
                orderAscDesc.current = "desc";
                getCommentAscDesc("desc");
            }
            else {
                if (orderAscDesc.current === "desc" || noMoreMessagesRef.current || commentsPerMessage.length < commentsPaginateLength) {

                    setArticles((prevArticles) => {
                        const index = prevArticles.articles.data.findIndex(
                            article => article.id === articleId
                        );

                        if (index === -1) { return prevArticles; } //unnecessary

                        prevArticles.articles.data[index].comments =
                            [...prevArticles.articles.data[index].comments, data.comment]


                        if (commentsSectionRef.current.scrollTop >
                            commentsSectionRef.current.scrollHeight - commentsSectionRef.current.offsetHeight - 10) {
                            scrollTo.current = "desc";
                        }
                        return { ...prevArticles }
                    });
                }
            }
        }
    }


    const loadPreviousMessages = () => {
        if (noMoreMessagesRef.current) {
            return;
        }
        const firstComment = commentsPerMessage[0];
        axios.get(loadPreviousComment(firstComment.id).url)
            .then(({ data }) => {
                if (data.data.length === 0) {
                    noMoreMessagesRef.current = true;
                    return;
                }

                setArticles((prevArticles) => {
                    const index = prevArticles.articles.data.findIndex(
                        article => article.id === articleId
                    );

                    prevArticles.articles.data[index].comments =
                        [...data.data, ...prevArticles.articles.data[index].comments]

                    return { ...prevArticles }
                });
            })
    };

    const loadMoreMessages = () => {
        if (noMoreMessagesRef.current) {
            return;
        }
        const lastComment = commentsPerMessage[commentsPerMessage.length - 1];
        axios.get(loadNextComment(lastComment.id).url)
            .then(({ data }) => {
                if (data.data.length === 0) {
                    noMoreMessagesRef.current = true;
                    return;
                }

                setArticles((prevArticles) => {
                    const index = prevArticles.articles.data.findIndex(
                        article => article.id === articleId
                    );

                    prevArticles.articles.data[index].comments =
                        [...prevArticles.articles.data[index].comments, ...data.data]

                    return { ...prevArticles }
                });
            })
    };

    useEffect(() => {
        if (scrollTo.current) {
            if (scrollTo.current === "desc") {
                if (commentsSectionRef.current) {
                    commentsSectionRef.current.scrollTop = commentsSectionRef.current.scrollHeight;
                }
            }
            else {
                if (commentsSectionRef.current) {
                    commentsSectionRef.current.scrollTop = 0;
                }
            }

            scrollTo.current = false;
        }

        if (noMoreMessagesRef.current || commentsPerMessage.length < commentsPaginateLength - 1) { // -1 tolerance
            return;
        }

        if (orderAscDesc.current === "asc") {
            const observer = new IntersectionObserver(
                (entries) =>
                    entries.forEach(
                        (entry) => entry.isIntersecting && loadMoreMessages()
                    ),
                {
                    scrollMargin: "0px 0px 300px 0px",
                }
            );

            if (loadIntersectBottom.current) {
                setTimeout(() => {
                    observer.observe(loadIntersectBottom.current);
                }, 100);
            }

            return () => {
                observer.disconnect();
            };
        }
        else {
            const observer = new IntersectionObserver(
                (entries) =>
                    entries.forEach(
                        (entry) => entry.isIntersecting && loadPreviousMessages()
                    ),
                {
                    scrollMargin: "300px 0px 0px  0px",
                }
            );

            if (loadIntersectTop.current) {
                setTimeout(() => {
                    observer.observe(loadIntersectTop.current);
                }, 100);
            }

            return () => {
                observer.disconnect();
            };
        }
    }, [noMoreMessagesRef, commentsPerMessage]);


    return (
        <>
            <article className="forumMainTiles">

                <section className="topForumMainTiles">

                    <Avatar src={profilePic} />
                    <div className="topInfoForumMainTiles">
                        <h3>{user?.username + (user?.sameNameCounter > 1 ? ' #' + user?.sameNameCounter : '')}</h3>
                        <p>{formatDate(new Date(timestamp))}</p>
                    </div>

                </section>

                <section className="bottomForumMainTiles">
                    {messageTiles.length == 0 ? (<p className="bottomForumMainTilesP">{message}</p>) : (
                        <p className="bottomForumMainTilesP">
                            {messageTiles.map((messageTile) => {
                                if (messageTile.textType == 1) {
                                    return <span key={articleId + messageTile.pos}>{messageTile.text}</span>;
                                }
                                else if (!messageTile.textType) {
                                    return (
                                        <span key={articleId + messageTile.pos}>
                                            <a href={messageTile.text} target="_blank" rel="noopener noreferrer ugc">{messageTile.text}</a>
                                        </span>
                                    );
                                }
                                else if (messageTile.textType == 3) {
                                    return (
                                        <span key={articleId + messageTile.pos}>
                                            <a href={"//" + messageTile.text} target="_blank" rel="noopener noreferrer ugc">{messageTile.text}</a>
                                        </span>
                                    );
                                }
                                else if (messageTile.textType == 2) {
                                    return (
                                        <span key={articleId + messageTile.pos}>
                                            <a href={messageTile.text} target="_blank" rel="noopener noreferrer ugc">{messageTile.text}</a>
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

                <section className="ratingIconsForumMainTiles">
                    <div className="nmbrRatingIconsForumMainTiles">
                        {likes > 0 &&
                            <div className="ratingIconForumMainTiles">
                                <ThumbUpOffAltRoundedIcon className="recommendsRatingIconForumMainTiles" fontSize="inherit" />
                                <p>{likes}</p>
                            </div>}

                        {recommends > 0 &&
                            <div className="ratingIconForumMainTiles">
                                <ArticleIcon className="recommendsRatingIconForumMainTiles" fontSize="inherit" />
                                <p>{recommends}</p>
                            </div>}
                    </div>

                    <div className="sendRatingIconsForumMainTiles">

                        <div onClick={handleClickRating.bind(null, "like")} className="ratingIconForumMainTiles">
                            {currentUser && likes_exists ?
                                <ThumbUpAltIcon fontSize="inherit" /> :
                                <ThumbUpOutlinedIcon fontSize="inherit" />}
                            <p>Like</p>
                        </div>
                        <div onClick={handleClickRating.bind(null, "recommend")} className="ratingIconForumMainTiles">
                            {currentUser && recommends_exists ?
                                <ArticleIcon fontSize="inherit" /> :
                                <ArticleOutlinedIcon fontSize="inherit" />}
                            <p id="wordBreakRatingIconRecommend">Recommend reading</p>
                        </div>
                        <div onClick={handleClickAscDesc} className="ratingIconForumMainTiles">
                            {(!isCommentsSection ||
                                commentsSectionRef?.current?.scrollHeight > commentsSectionRef?.current?.clientHeight)
                                && <SwapVertRoundedIcon />}
                        </div>
                    </div>

                </section>


                <section className="commentsSectionForumMainTiles" ref={commentsSectionRef}>
                    <div ref={loadIntersectTop}></div>
                    {commentsPerMessage?.map((docSnapshot) =>
                        <Comment key={docSnapshot.id} commentId={docSnapshot.id} {...docSnapshot} forumCategory={forumCategory} />)
                    }
                    <div ref={loadIntersectBottom}></div>
                </section>

                <CommentPosting articleId={articleId} />


            </article>
        </>
    );
}

export default PostedArticles;