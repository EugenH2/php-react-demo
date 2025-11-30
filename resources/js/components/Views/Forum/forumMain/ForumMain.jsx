import { Link } from "@inertiajs/react";
import { useContext } from "react"
import { ArticlesContext } from "../../../../Contexts/articlesContext";
import "../../../../../css/styles/forum/forumMain/ForumMain.css";

import ArticlePosting from "./ArticlePosting"
import PostedArticles from "./PostedArticles"


function ForumMain() {
    const { articles, articleSystem } = useContext(ArticlesContext);

    return (
        <>
            <main className="forumMain">

                {articleSystem?.loaded && <ArticlePosting forumCategory={articles?.forumCategory} />}

                {articles && articles?.articles?.data?.map((article) => (
                    <PostedArticles key={article.id}
                        articleId={article.id}
                        user={article.user}
                        timestamp={article.timestamp}
                        message={article.article}
                        likesNames={article.likesNames}
                        recommendsNames={article.recommendsNames}
                        likes_exists={article.likes_exists}
                        recommends_exists={article.recommends_exists}
                        likes={article.likes}
                        recommends={article.recommends}
                        forumCategory={article.group_id}
                        commentsPerMessage={article.comments}
                    />

                ))}


                <div>
                    {articles.articles?.meta.total > 10 &&
                        <nav>
                            <ul className="pagination">
                                {articles.articles?.meta?.links.map((link, index) => {

                                    if (link.label === "&laquo; Previous") {
                                        if (!link.url) {
                                            return (
                                                <li key={"page." + link.label} className="disabled" aria-disabled="true" aria-label="pagination.previous">
                                                    <span aria-hidden="true">&lsaquo;</span>
                                                </li>
                                            );
                                        }
                                        else {
                                            return (
                                                <li key={"page." + link.label}>
                                                    <Link href={link.url} rel="prev" aria-label="pagination.previous">&lsaquo;</Link>
                                                </li>
                                            );
                                        }
                                    }

                                    if (link.label === "Next &raquo;") {
                                        if (!link.url) {
                                            return (
                                                <li key={"page." + link.label} className="disabled" aria-disabled="true" aria-label="pagination.next">
                                                    <span aria-hidden="true">&rsaquo;</span>
                                                </li>
                                            );
                                        }
                                        else {
                                            return (
                                                <li key={"page." + link.label}>
                                                    <Link href={link.url} rel="next" aria-label="pagination.next">&rsaquo;</Link>
                                                </li>
                                            );
                                        }
                                    }

                                    if (link.label === "...") {
                                        return (<li key={"page." + link.label + index} className="disabled" aria-disabled="true"><span>{link.label}</span></li>);
                                    }


                                    if (link.active === true) {
                                        return (<li key={"page." + link.label} className="active" aria-current="page"><span>{link.label}</span></li>);
                                    }
                                    else {
                                        return (<li key={"page." + link.label}><Link href={link.url}>{link.label}</Link></li>);
                                    }

                                })}
                            </ul>
                        </nav>
                    }
                </div>

            </main>
        </>
    );
}

export default ForumMain;