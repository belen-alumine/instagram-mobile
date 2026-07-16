import {simpleUser} from "./helperUsers.js";
import {getComments, getLikes, getSimpleComment} from "./helpersComments.js";

export const getPost = (post, user) => {
    return {
        postId: post.id,
        description: post.description,
        image: post.image,
        user: simpleUser(user),
        date: post.date,
        comments: getComments(post.comments),
        likes: getLikes(post.likes)
    }
}

export const getSimplePosts = (posts) => {
    return posts.map(post => getSimplePost(post));
}

export const getSimplePost = (post) => {
    return {
        id: post.id,
        description: post.description,
        image: post.image,
        user: simpleUser(post.user),
        date: post.date,
        comments: post.comments.map(comment => getSimpleComment(comment)),
        likes: post.likes.map(like => simpleUser(like))
    };
}

export const getPostEdited = (post, image, description) => {
    return {
        id: post.id,
        description: description,
        image: image,
        user: post.user,
        date: post.date,
        comments: getComments(post.comments),
        likes: getLikes(post.likes)
    };
}

export const getPosts = (userId, userService) => {
    let posts = userService.getPostByUserId(userId);
    if (posts) {
        let listOfPosts = [];
        for (const p of posts) {
            const user = p.user;
            listOfPosts.push({
                id: p.id,
                description: p.description,
                image: p.image,
                user: simpleUser(user),
                date: p.date,
                comments: [
                    getComments(p.comments)
                ],
                likes: [
                    getLikes(p.likes)
                ]
            })
        }
        return listOfPosts;
    }
    return [];
}