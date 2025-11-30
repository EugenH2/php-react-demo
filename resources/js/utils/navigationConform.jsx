
import { useEffect, useRef } from "react"


export class SingleCookie {
    static getCookie(cookieName) {
        const cookie = document.cookie
            .split("; ")
            .find((row) => row.startsWith(`${cookieName}=`));

        return cookie ? cookie.split("=")[1] : "";
    }

    static setCookie(cookieName, value, expiration, pathValidity) {
        document.cookie = `${cookieName}=${value}; max-age=${expiration}; path=${pathValidity}`//; SameSite=strict; Domain=/

    }

    static deleteCookie(cookieName, pathValidity) {
        document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=${pathValidity}`;
    }
}

export class SingleLocalStorage {
    static getItem(key) {
        return window.localStorage.getItem(key);
    }

    static setItem(key, value) {
        window.localStorage.setItem(key, value);
    }

    static deleteItem(key) {
        window.localStorage.removeItem(key);
    }
}

export const navigationConform = (input, key, createArticleRef) => {
    const preventNavigation = useRef(false);

    const beforeUnloadHandler = (event) => {
        const inputValue = createArticleRef?.current?.value;
        SingleLocalStorage.setItem(key, inputValue);
    };

    const beforeInertiaHandler = (event) => {
        const inputValue = createArticleRef?.current?.value;
        SingleLocalStorage.setItem(key, inputValue);
    };

    const visibilitychangeHandler = (event) => {
        // fires when user switches tabs, apps, goes to homescreen, etc.
        if (document.visibilityState == 'hidden') {
            const inputValue = createArticleRef?.current?.value;
            SingleLocalStorage.setItem(key, inputValue);
        }
    };

    const popstateHandler = (event) => {
        const inputValue = createArticleRef?.current?.value;
        SingleLocalStorage.setItem(key, inputValue);
    };

    const addEventListeners = () => {
        window.addEventListener('beforeunload', beforeUnloadHandler);
        window.addEventListener('popstate', popstateHandler);
        document.addEventListener('inertia:before', beforeInertiaHandler);
        document.addEventListener('visibilitychange', visibilitychangeHandler);
    };

    const removeEventListeners = () => {
        window.removeEventListener("beforeunload", beforeUnloadHandler);
        window.removeEventListener("popstate", popstateHandler);
        document.removeEventListener('inertia:before', beforeInertiaHandler);
        document.removeEventListener('visibilitychange', visibilitychangeHandler);
    };

    useEffect(() => {
        try {
            if (input !== '' && !preventNavigation.current) {
                addEventListeners();
                preventNavigation.current = true;

                return () => {
                    removeEventListeners();
                    preventNavigation.current = false;
                    if (createArticleRef?.current?.value === '') { SingleLocalStorage.deleteItem(key); }
                }
            }

            if (input === '' && preventNavigation.current) {
                removeEventListeners();
                preventNavigation.current = false;
                SingleLocalStorage.deleteItem(key);
            }
        }
        catch { }
    }, [input !== '']);
};
