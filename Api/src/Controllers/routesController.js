import express from 'express';
import AuthController from './authController.js';
import TokenController from './tokenController.js';
import { getInstagramSystem } from '@unq-ui/instagram-model-js/src/Data/data.js';
import PostController from './postController.js';
import UserController from './userController.js';
import SearchController from "./searchController.js";

import cors from 'cors';

const igSystem = getInstagramSystem();

const router  = express.Router();

router .use(express.urlencoded({ extended: true }));
router .use(express.json());

const tokenController = new TokenController(igSystem);
const authController = new AuthController(igSystem, tokenController);
const postController = new PostController(igSystem);
const userController = new UserController(igSystem);
const searchController = new SearchController(igSystem);

// AUTH
router.post('/login', tokenController.checkAuth("public"), authController.login);

router.post('/register', tokenController.checkAuth("public"), authController.register);

// POSTS
router.post('/posts', tokenController.checkAuth("private"), postController.createPost);

router.get('/posts/:postId', tokenController.checkAuth("public"), postController.getPost);

router.put('/posts/:postId', tokenController.checkAuth("private"), postController.updatePost);

router.delete('/posts/:postId', tokenController.checkAuth("private"), postController.deletePost);

router.put('/posts/:postId/like', tokenController.checkAuth("private"), postController.updateLike);


router.post('/posts/:postId/comment', tokenController.checkAuth("private"), postController.updateComment);

// USERS
router.get('/user', tokenController.checkAuth("private"), userController.getCurrentUser);

router.get('/user/:userId', tokenController.checkAuth("public"), userController.getUser);

router.put('/users/:userId/follow', tokenController.checkAuth("private"), userController.followUser);

// SEARCH 
router.get('/search',tokenController.checkAuth("public"), searchController.search);

export { router };