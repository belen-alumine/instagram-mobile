import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Icons } from "./Icons.jsx";
import { useSession } from "../contexts/sessionContext.jsx";

const PostBottom = ({ likes, comments, description, onLike, commentAction }) => {
    const { user }= useSession()
    const isLiked = likes.some(u => u.id === user.id);
    const LikeIcon = isLiked ? Icons.LikeFill : Icons.Like;

    return (
        <View>
            <View style={styles.actionsRow}>
                <TouchableOpacity style={styles.actionButton} onPress={onLike   }>
                    <LikeIcon size={24} color="#333" style={[styles.actionButton, isLiked ? styles.liked : null]} />
                    <Text style={styles.actionText}>{likes.length}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton} onPress={commentAction}>
                    <Icons.Comment size={22} color="#333" />
                    <Text style={styles.actionText}>{comments.length }</Text>
                </TouchableOpacity>
            </View>
                <Text style={styles.description}>{description}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    actionsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingTop: 10,
        gap: 16,
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    actionText: {
        fontSize: 14,
        color: '#333',
    },
    description: {
        fontSize: 14,
        color: '#333',
        paddingHorizontal: 12,
        paddingTop: 6,
        paddingBottom: 12,
    },
    liked:{
        color:'#ed4956',
    }
});

export default PostBottom;