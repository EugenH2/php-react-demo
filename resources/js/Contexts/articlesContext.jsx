import { usePage } from "@inertiajs/react";
import { createContext, useState, useEffect, useContext } from "react"
import { EventBusContext } from "./EventBusContext";


export const ArticlesContext = createContext({
    articles: [],
    setArticles: () => null,
    articleSystem: {},
    setArticleSystem: () => null
});

export const ArticlesProvider = ({ children }) => {
    //const currentURL = window.location.pathname;
    const group = usePage()?.props;
    //const forumCategory = "main";//const { forumCategory } = useParams();
    const [articles, setArticles] = useState([]);
    const [articleSystem, setArticleSystem] = useState({ loaded: false });
    const { emit } = useContext(EventBusContext);


    useEffect(() => {
        //const ForumCategory = forumCategory?.toLowerCase() || "main";
        setArticles({ forumCategory: group.forumCategory, articles: group.articles, errors: group.errors });
        setArticleSystem({ loaded: true })

        const channel = `article.group.${group?.forumCategory}`;
        Echo.channel(channel)
            .error((error) => {
                console.error(error);
            })
            .listen("SocketArticle", (e) => {
                if (e.event === "like.created") {
                    setArticles((prevArticles) => {
                        const index = prevArticles.articles.data.findIndex(
                            article => article.id === e.article_id
                        );

                        if (index === -1) { return prevArticles; } //unnecessary

                        prevArticles.articles.data[index].likes += 1;
                        prevArticles.articles.data[index].likes_exists = true;
                        prevArticles.articles.data[index].likesNames.push(e.ratingsName);
                        return { ...prevArticles }
                    });
                }
                else if (e.event === "like.deleted") {
                    setArticles((prevArticles) => {
                        const index = prevArticles.articles.data.findIndex(
                            article => article.id === e.article_id
                        );

                        if (index === -1) { return prevArticles; } //unnecessary

                        prevArticles.articles.data[index].likes -= 1;
                        prevArticles.articles.data[index].likes_exists = false;

                        const index2 = prevArticles.articles.data[index].likesNames.findIndex(
                            likesName => likesName.userId === e.ratingsName.userId
                        );
                        if (index !== -1) { prevArticles.articles.data[index].likesNames.splice(index2, 1); }
                        
                        return { ...prevArticles }
                    });
                }
                else if (e.event === "recommend.created") {
                    setArticles((prevArticles) => {
                        const index = prevArticles.articles.data.findIndex(
                            article => article.id === e.article_id
                        );

                        if (index === -1) { return prevArticles; } //unnecessary

                        prevArticles.articles.data[index].recommends += 1;
                        prevArticles.articles.data[index].recommends_exists = true;
                        prevArticles.articles.data[index].recommendsNames.push(e.ratingsName);
                        return { ...prevArticles }
                    });
                }
                else if (e.event === "recommend.deleted") {
                    setArticles((prevArticles) => {
                        const index = prevArticles.articles.data.findIndex(
                            article => article.id === e.article_id
                        );

                        if (index === -1) { return prevArticles; } //unnecessary

                        prevArticles.articles.data[index].recommends -= 1;
                        prevArticles.articles.data[index].recommends_exists = false;
                        
                        const index2 = prevArticles.articles.data[index].recommendsNames.findIndex(
                            recommendsName => recommendsName.userId === e.ratingsName.userId
                        );
                        if (index !== -1) { prevArticles.articles.data[index].recommendsNames.splice(index2, 1); }
                        
                        return { ...prevArticles }
                    });
                }
                else if (e.event === "article.created") {
                    setArticles((prevArticles) => {
                        prevArticles.articles.data = [e.article, ...prevArticles.articles.data]
                        return { ...prevArticles }
                    });
                }
                else {
                    emit(e);
                }
            });


        return () => {
            const channel = `article.group.${group?.forumCategory}`;
            Echo.leave(channel);
        };
    }, [group.forumCategory, group?.auth]);


    return <ArticlesContext.Provider value={{ articles, setArticles, articleSystem, setArticleSystem }}>
        {children}
    </ArticlesContext.Provider>;
};

