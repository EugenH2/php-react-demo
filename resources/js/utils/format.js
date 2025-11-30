export function formatDate(date, withTime = true) {
    try {

        const localDate = new Intl.DateTimeFormat(undefined, {
            day: "numeric",
            month: "long",
            year: "numeric",
            weekday: "short",
        }).format(new Date(date));

        const localTime = new Intl.DateTimeFormat(undefined, {

            hour: "numeric",
            minute: "numeric",
            second: "numeric",
            hour12: false
        }).format(new Date(date));

        return withTime ? localDate + ' ' + localTime : localDate;
    }
    catch (error) {
        console.log("Date error: ");
        return "  ";
    }
}


export function doesImageExist(url) {
    return new Promise((resolve) => {
        const img = new Image();

        img.src = url;
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
    });
}

export async function updateMessageLinks(message) {
    try {
        const textAndURLs = [];
        const linkRegex = /(.[^\s]{1,})\.([a-zA-Z][^\s]{0,})+/g
        // /(.{1,})\.[^\s]([a-zA-Z][^\s]{0,})+/g
        // /(https?\:\/\/)?(www\.)?[^\s]+(?=.*[a-zA-Z].*[a-zA-Z])\.[^\s]+/g
        // /(https?\:\/\/)?(www\.)?[^\s]+\.[^\s]+/g
        // const imageUrlRegex = /\.(jpeg|jpg|gif|png|webp)$/i;

        let match;
        while ((match = linkRegex.exec(message)) !== null) {
            textAndURLs.push({
                textType: 1,
                text: match.input.substring(textAndURLs[textAndURLs.length - 1]?.end, match.index),
                start: textAndURLs[textAndURLs.length - 1]?.end,
                end: match.index,
                pos: textAndURLs.length
            });

            /*if (imageUrlRegex.test(match[0])) {
                textAndURLs.push({ textType: 2, text: match[0], start: match.index, end: linkRegex.lastIndex, pos: textAndURLs.length });
            }*/
            //const response=await fetch(match[0],{mode: 'no-cors'})


            const ImageExistResponse = await doesImageExist(match[0])

            if (ImageExistResponse) {
                textAndURLs.push({ textType: 2, text: match[0], start: match.index, end: linkRegex.lastIndex, pos: textAndURLs.length });
            }
            else if (/^([^?]+?:)/.test(match[0])) {
                textAndURLs.push({ textType: 0, text: match[0], start: match.index, end: linkRegex.lastIndex, pos: textAndURLs.length });
            }
            else {
                textAndURLs.push({ textType: 3, text: match[0], start: match.index, end: linkRegex.lastIndex, pos: textAndURLs.length });
            }
        }

        textAndURLs.push({
            textType: 1,
            text: message.substring(textAndURLs[textAndURLs.length - 1]?.end),
            start: textAndURLs[textAndURLs.length - 1]?.end,
            end: message.length,
            pos: textAndURLs.length
        });


        return textAndURLs;
    }
    catch {

    }
}