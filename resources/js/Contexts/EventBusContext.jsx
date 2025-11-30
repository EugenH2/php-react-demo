import { createContext, useState } from "react"

export const EventBusContext = createContext();

export const EventBusProvider = ({ children }) => {
    const [events] = useState({ ["comment.created"]: {} });

    const emit = (data) => {
        events["comment.created"]?.[data.article_id]?.cb(data);
    };

    const on = (name, cb) => {
        events[name][cb.articleId] = cb;

        return () => {
            delete events[name][cb.articleId]
        };
    };

    return (
        <EventBusContext.Provider value={{ emit, on }}>
            {children}
        </EventBusContext.Provider>
    )
};