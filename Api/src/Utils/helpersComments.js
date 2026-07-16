import {simpleUser} from "./helperUsers.js";

export const getComments = (comments) => {
    if (comments) {
        let listOfComments = [];
        for (const c of comments) {
            const user = c.user;
            listOfComments.push({
                id: c.id,
                body: c.body,
                user: simpleUser(user)
            })
        }
        return listOfComments;
    }
    return [];
}

export const getSimpleComment = (comment) => {
    return ({
        id: comment.id,
        body: comment.body,
        user: simpleUser(comment.user),
    })
}

export const getLikes = (likes) => {
    if (likes) {
        let listOfLikes = [];
        for (const l of likes) {
            listOfLikes.push(simpleUser(l))
        }
        return listOfLikes;
    }
    return [];
}
