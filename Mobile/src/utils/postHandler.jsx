import { getCurrentUser, getPost, likePost, commentPost } from "../services/apiService.jsx";

export const normalizePost = ({ postId, id, ...rest }) => ({
  ...rest,
  id: postId || id,   
});

export const fetchTimeline = async () => {
  const timeline = await getCurrentUser();
  return timeline.posts.map(normalizePost);
};

export const fetchPostById = async (idPost) => {
  const post = await getPost(idPost);
  return normalizePost(post);
};

export const updatePostList = (posts, updatedPost) => {
  const normalized = normalizePost(updatedPost);
  return posts.map(p => (p.id === normalized.id ? { ...normalized, user: p.user } : p));
};

export const handleLike = async (postId, setPost, setPosts) => {
  try {
    const updatedPost = await likePost(postId);
    const normalized = normalizePost(updatedPost);

    if (setPost) setPost(prev => ({ ...prev, likes: normalized.likes }));
    if (setPosts) setPosts(prev => updatePostList(prev, normalized));
  } catch (e) {
    console.log(e.message);
  }
};

export const handleComment = async (postId, comment, setPost, setPosts) => {
  try {
    const updatedPost = await commentPost(postId, comment);
    const normalized = normalizePost(updatedPost);

    if (setPost) setPost(prev => ({ ...prev, comments: normalized.comments }));
    if (setPosts) setPosts(prev => updatePostList(prev, normalized));
  } catch (e) {
    console.log(e.message);
  }
};
