import {postCommentSchema, postSchema} from '../Utils/schemasValidator.js';
import {simpleUser} from "../Utils/helperUsers.js";
import {getPostEdited, getPost} from "../Utils/helperPosts.js";
import {getComments, getLikes} from "../Utils/helpersComments.js";

class PostController {
  constructor(igSystem) {
      this.igSystem = igSystem;
  }

  createPost = (req, res) => {
    try {
      const draftPost = req.body;
      postSchema.validateSync(draftPost);
      const userId = req.user.id;
      const post = this.igSystem.addPost(userId, draftPost);

      const response = {
        ...post,
        user: simpleUser(post.user)
      };
      res.status(200).json(response);
    } catch (err) {
      res.status(422).json({ error: err.message});
    }
  };

  getPost = (req, res) => {
    const postId  = req.params.postId;
    try {
      const post = this.igSystem.getPost(postId);
      if (!post) return res.status(404).json({ err: 'Post not found' });
      return res.json({ 
        postId: post.id, 
        description: post.description, 
        image: post.image, 
        user: simpleUser(post.user),
        date: post.date,
        comments: getComments(post.comments),
        likes: getLikes(post.likes)
      })
    } catch (err) {
      res.status(400).json({ err: 'Post not found' }); 
    }
  }

  updatePost = (req, res) => {
    const { postId } = req.params;
    const currentUser = req.user;
    const body = req.body;
    try {
      postSchema.validateSync(body);
      const post = this.igSystem.getPost(postId);
      const posts = this.igSystem.getPostByUserId(currentUser.id);
      
      if (!post) return res.status(404).json({ err: 'Post not found' });

      const isOwner = posts.some(p => p && p.id === postId);
      if (!isOwner) return res.status(403).json({ err: 'Forbidden. The user is not owner.' });

      const postEdited = getPostEdited(post, body.image, body.description);

      this.igSystem.editPost(postId, postEdited);

      res.json(getPost(post, currentUser));
    } catch (err) {
      res.status(400).json({error: err.message});
    }
  }

  deletePost = (req, res) => {
    const { postId } = req.params;
    const currentUser = req.user;

    try {
      const post = this.igSystem.getPost(postId);
      const postOwnerId = post.user.id;
    
      if (postOwnerId !== currentUser.id) return res.status(403).json({ error: "Forbidden (User is not the owner of the post)" });
      
      this.igSystem.deletePost(postId);
      res.status(204).send(); 
    } catch (err) {
      res.status(404).json({ error: "Post not found" });
    }
  }

  updateLike = (req, res) => {
    const { postId } = req.params;
    const currentUser = req.user;
    try {
      const post = this.igSystem.getPost(postId);
      const alreadyLiked = post.likes.some(u => u.id === currentUser.id);

      if (alreadyLiked) {
         post.likes = post.likes.filter(u => u.id !== currentUser.id);
      } else {
        this.igSystem.updateLike(postId, currentUser.id);
      }
      res.json(getPost(post, post.user)); 
    } catch (err) {
      res.status(404).json({ error: "Post not found" });
    }     
  }

  updateComment = (req, res) => {
    const { postId } = req.params;
    const currentUser = req.user;

    try {
      const post = this.igSystem.getPost(postId);
      if (!post) return res.status(404).json({ error: "Post not found" });

      postCommentSchema.validateSync(req.body);

      this.igSystem.addComment(postId, currentUser.id, req.body);
      res.json(getPost(post, post.user));
    } catch (err) {
      res.status(422).json({ error: err.message });
    }
  }
}

export default PostController;