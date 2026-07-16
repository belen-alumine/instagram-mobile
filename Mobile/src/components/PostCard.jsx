import { View, Image, StyleSheet } from "react-native";
import { useState } from "react";
import PostHeader from "./PostHeader.jsx";
import PostBottom from "./PostBottom.jsx"
import CommentModal from "./CommentModal.jsx"

const PostCard = ({ post, handleLike, handleComment }) => {
    const [isCommentModalOpen, setIsCommentModalOpen] = useState(false);
    const openCommentModal = () => setIsCommentModalOpen(true);

    const like = () => {
        handleLike(post.id)
    }
    
    const postUser = post.user;
    const postDate = post.date;
    const postDescription = post.description;
    const postComments = post.comments;
    const postId = post.id;

    return (
        <View style={styles.card}>
            <PostHeader 
                postId = {postId}
                postUser={postUser}
                postDate={postDate} 
            />
            <Image
                source={{ uri: post.image }}
                resizeMode="cover"
                style={styles.postImage}
            />
            <PostBottom
                likes={post.likes}
                comments={postComments}
                description={postDescription}
                onLike ={like}
                commentAction={openCommentModal}
            />

            <CommentModal
                visible={isCommentModalOpen}
                onClose={() => setIsCommentModalOpen(false)}
                owner={postUser}
                postDate={postDate}
                comments={postComments}
                description={postDescription}
                onSubmit={(comment) => handleComment(post.id, comment)}
            ></CommentModal>
        </View>
    );
}


const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        marginBottom: 12,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    postImage: {
        width: '100%',
        height: 600,
    },
});

export default PostCard;