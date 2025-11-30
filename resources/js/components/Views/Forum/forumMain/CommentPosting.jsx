import { useContext, useState, useEffect, useRef } from "react"
import { UserContext } from "../../../../Contexts/userContext";
import { ModalContext } from "../../../../Contexts/modalContext";
import "../../../../../css/styles/forum/forumMain/CommentPosting.css";

import EditModal from "../EditModal"
import { navigationConform, SingleLocalStorage } from "../../../../utils/navigationConform";

import { store } from '@/routes/comment';

import axios from 'axios';
import { Avatar, Button } from "@mui/material";
//import AccountCircle from '@mui/icons-material/AccountCircle';
//<AccountCircle sx={{ color: 'action.active', width: 35, height: 35 }} /> https://mui.com/material-ui/react-text-field/

const defaultShowEditModal = {
    isEditModal: false
}


function CommentPosting({ articleId }) {
    const { setShowModals } = useContext(ModalContext);
    const { currentUser } = useContext(UserContext);
    const [input, setInput] = useState("");
    const [showEditModal, setShowEditModal] = useState(defaultShowEditModal);
    const createCommenRef = useRef(null);


    const storageMessageKey = "forum.comment." + articleId;
    navigationConform(input, storageMessageKey, createCommenRef);

    useEffect(() => {
        const item = SingleLocalStorage.getItem(storageMessageKey);
        if (item) {
            setInput(item);
            //SingleLocalStorage.deleteItem("forum." + forumCategory);
        }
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
            formData.append("comment", input);
            formData.append("article_id", articleId);

            axios.post(store().url, formData, {
                onUploadProgress: (progressEvent) => {
                    const progress = Math.round(
                        (progressEvent.loaded / progressEvent.total) * 100
                    );
                    //console.log(progress);             
                }
            }).then((response) => {
                if (response.data === "comment.created") {
                    setInput("");
                    setShowEditModal({ ...showEditModal, isEditModal: false });  
                    SingleLocalStorage.deleteItem(storageMessageKey);
                }
                event.target.disabled = false;

            }).catch((error) => {
                if (error.status == 429) {
                    //alert("To prevent abuse, only 2 articles are allowed to be created per 24h.")
                    alert("Because of the abusers, only 4 comments are allowed to be created within 24h.")
                }
                else {
                    alert("Something went wrong. Error: 806c");
                }

                event.target.disabled = false;
            });


        } catch (error) {
            if (error.status == 429) {
                //alert("To prevent abuse, only 2 articles are allowed to be created per 24h.")
                alert("Because of the abusers, only 4 comments are allowed to be created within 24h.")
            }
            else {
                alert("Something went wrong. Error: 806c");
            }

            event.target.disabled = false;
        }
    };


    return (
        <>
            <section className="commentPostingDiv">

                <Avatar src={currentUser?.user?.avatar} sx={{ width: 35, height: 35 }} />
                <form>
                    <input ref={createCommenRef} placeholder="Comment" id={"createCommentInput" + articleId} onClick={handleClickArticlePosting}
                        value={input} onChange={(e) => setInput(e.target.value)} autoComplete="off" />
                    <Button onClick={handleSubmit} type="submit">Submit</Button>
                </form>

            </section>

            {showEditModal.isEditModal &&
                <EditModal input={input} setInput={setInput} handleSubmit={handleSubmit} setShowEditModal={setShowEditModal} usingIn={"comment"} />}
        </>
    );
}

export default CommentPosting;