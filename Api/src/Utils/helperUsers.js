// Users info
import {getSimplePost} from "./helperPosts.js";

export const getSimpleUsers = (users) => {
    return users.map(user => simpleUser(user));
}

export const getSimpleFollowers = (user) => {
    return user.followers.map(follower => simpleUser(follower));
}

// simple user
export const simpleUser = (user) => {
    return {
        id: user.id,
        name: user.name,
        image: user.image }
}

export const getSimpleUserPost = (user, timeline) => {
    return ({
        id: user.id,
        email: user.email,
        name: user.name,
        image: user.image,
        followers: getSimpleFollowers(user),
        posts: getSimplePosts(timeline),
    });
}

const getSimplePosts = (posts) => {
    return posts.map(post => getSimplePost(post));
};

export const validateDiffUsers = (userFirst, userSecond) => {
    return userFirst === userSecond;
}