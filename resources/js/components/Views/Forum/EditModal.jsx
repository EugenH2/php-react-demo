import { useContext, useCallback, useEffect } from "react"
import { UserContext } from "../../../Contexts/userContext";
import "../../../../css/styles/forum/EditModal.css";

import { Avatar, Button } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

import { formatDate } from "../../../utils/format";


const EditModal = ({ input, setInput, handleSubmit, setShowEditModal, usingIn }) => {
    const { currentUser } = useContext(UserContext);


    const clickedFormWrapperHandler = useCallback(
        (event) => {
            if (event.target !== document.getElementsByClassName("createArticle")[0]) {
                if (event.target.closest(".createArticle") !== document.getElementsByClassName("createArticle")[0]) {
                    setShowEditModal({ isEditModal: false });
                }
            }
        }
        , [])


    useEffect(() => {
        window.addEventListener("mousedown", clickedFormWrapperHandler, true);
        return () => { window.removeEventListener("mousedown", clickedFormWrapperHandler, true); };
    }, []);


    return (
        <>
            <aside className="createArticleAside">
                <div className="forum">

                    <aside className="forumSidebarAside">
                        <nav>
                            <div className="forumSidebarIcons forumSidebarSearchDiv">
                                <SearchIcon />
                                <input
                                    className="forumSidebarSearchInput"
                                    type="search"
                                    placeholder="Search"
                                />
                            </div>
                        </nav>
                    </aside>


                    <div className="forumMain">
                        <article className="createArticle forumMainTiles" >
                            <section className="topForumMainTiles">

                                <Avatar src={currentUser?.user?.avatar} />
                                <div className="topInfoForumMainTiles">
                                    <h3>{currentUser?.username || "" + (currentUser?.sameNameCounter ? ' #' + (currentUser?.sameNameCounter + 1) : '')}</h3>
                                    <p>{formatDate(new Date(), false)}
                                    </p>
                                </div>

                            </section>

                            <section className="bottomForumMainTiles">
                                <form>
                                    <textarea placeholder={"Create a new " + usingIn} className="editModalInput" value={input}
                                        onChange={(e) => setInput(e.target.value)} rows="1000" cols="1000" autoFocus={true} autoComplete="off" maxLength="1000000" minLength="10" required spellCheck="true" >
                                    </textarea>

                                    <section className="ratingIconsForumMainTiles">
                                        <div className="nmbrRatingIconsForumMainTiles">
                                            <div className="ratingIconForumMainTiles">


                                            </div>

                                            <div className="ratingIconForumMainTiles">


                                            </div>
                                        </div>

                                        <Button onClick={handleSubmit} type="submit">Submit</Button>

                                        <div className="sendRatingIconsForumMainTiles">
                                            <div className="ratingIconForumMainTiles">

                                            </div>

                                            <div className="ratingIconForumMainTiles">


                                            </div>
                                        </div>
                                    </section>
                                </form>
                            </section>



                        </article >
                    </div>


                    <aside className="contactsSidebarAside">
                        <nav >
                            <div className="forumSidebarIcons forumSidebarIcons--active">
                                <h3>Join Discord</h3>
                            </div>
                        </nav>
                    </aside>
                </div>
            </aside>
        </>
    );
}

export default EditModal;