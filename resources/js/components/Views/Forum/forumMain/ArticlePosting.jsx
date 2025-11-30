import { useState, useCallback, useEffect, useContext, useRef } from "react"
import { ModalContext } from "../../../../Contexts/modalContext";
import { UserContext } from "../../../../Contexts/userContext";
import "../../../../../css/styles/forum/forumMain/ArticlePosting.css";

import EditModal from "../EditModal"
import { navigationConform, SingleLocalStorage } from "../../../../utils/navigationConform";

import { store } from '@/routes/article';

import axios from 'axios';
import { Avatar, Button } from "@mui/material";
/*import SearchIcon from "@mui/icons-material/Search";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import AutoStoriesOutlinedIcon from "@mui/icons-material/AutoStoriesOutlined";*/


const defaultShowEditModal = {
    isEditModal: false
}


function ArticlePosting({ forumCategory }) {
    const { setShowModals } = useContext(ModalContext);
    const [input, setInput] = useState("");
    const [showEditModal, setShowEditModal] = useState(defaultShowEditModal);
    const { currentUser } = useContext(UserContext);
    const createArticleRef = useRef(null);

    const storageMessageKey = "forum." + forumCategory;
    navigationConform(input, storageMessageKey, createArticleRef);

    useEffect(() => {
        const item = SingleLocalStorage.getItem(storageMessageKey);
        if (item) {
            setInput(item);
            //SingleLocalStorage.deleteItem("forum." + forumCategory);
        }
    }, []);


    const clickedFormWrapperHandler = useCallback(
        (event) => {
            if (event.target !== document.getElementsByClassName("createArticle")[0]) {
                if (event.target.closest(".createArticle") !== document.getElementsByClassName("createArticle")[0]) {
                    setShowEditModal({ ...showEditModal, isEditModal: false });
                }
            }
        }, []);


    useEffect(() => {
        window.addEventListener("mousedown", clickedFormWrapperHandler, true);
        return () => { window.removeEventListener("mousedown", clickedFormWrapperHandler, true); };
    }, []);


    const handleClickArticlePosting = () => {
        setShowEditModal({ isEditModal: true });
    }

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!currentUser) {
            setShowModals({
                showLogin: false,
                showSignUp: true,
                showDisplayNameRegister: false
            });
    
            setShowEditModal({ ...showEditModal, isEditModal: false });
            return;
        }

        try {
            event.target.disabled = true;

            const formData = new FormData();
            formData.append("article", input);
            formData.append("group_id", forumCategory);

            axios.post(store().url, formData, {
                onUploadProgress: (progressEvent) => {
                    const progress = Math.round(
                        (progressEvent.loaded / progressEvent.total) * 100
                    );
                    //console.log(progress);             
                }
            }).then((response) => {
                if (response.data === "article.created") {
                    setInput("");
                    setShowEditModal({ ...showEditModal, isEditModal: false });                
                    SingleLocalStorage.deleteItem(storageMessageKey);
                }
                event.target.disabled = false;

            }).catch((error) => {
                if (error.status == 429) {
                    //alert("To prevent abuse, only 2 articles are allowed to be created per 24h.")
                    alert("Because of the abusers, only 2 articles are allowed to be created within 24h.")
                }
                else {
                    alert("Something went wrong. Error: 806");
                }

                event.target.disabled = false;
            });

        } catch (error) {
            if (error.status == 429) {
                //alert("To prevent abuse, only 2 articles are allowed to be created per 24h.")
                alert("Because of the abusers, only 2 articles are allowed to be created within 24h.")
            }
            else {
                alert("Something went wrong. Error: 806");
            }

            event.target.disabled = false;
        }
    };

    return (
        <>
            <section className="forumMainTiles articlePostingDiv">
                <Avatar src={currentUser?.user?.avatar} />
                <form >

                    <input ref={createArticleRef} placeholder="Create a new article" id="createArticleInput" onClick={handleClickArticlePosting} value={input}
                        onChange={(e) => setInput(e.target.value)} autoComplete="off" minLength="10" required />
                    <Button onClick={handleSubmit} type="submit">Submit</Button>

                </form>

            </section>

            {showEditModal.isEditModal &&
                <EditModal input={input} setInput={setInput} handleSubmit={handleSubmit} setShowEditModal={setShowEditModal} usingIn={"article"} />}
        </>
    );
}

export default ArticlePosting;