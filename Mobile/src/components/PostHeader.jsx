import { View, StyleSheet } from 'react-native';
import UserAvatar from './UserAvatar.jsx';
import InfoPostHeader from './InfoPostHeader.jsx';
import PostActions from './PostActions.jsx';
import { useSession } from '../contexts/sessionContext.jsx';
import { useRouter } from 'expo-router';

const PostHeader = ({ postId, postUser, postDate }) => {
    const { user: sessionUser } = useSession();
    const router = useRouter();
    const isOwner = sessionUser?.id === postUser?.id;

    const handleEdit = () => router.push(`/posts/edit/${postId}`);

    return (
    <View style={styles.postHeader}>
        <UserAvatar user={postUser} avatarSize={50}/>
        <InfoPostHeader name={postUser.name} date={postDate}/>
        <View style={styles.actions}>
            <PostActions
                isOwner={isOwner}
                postId={postId}
                onDelete={() => {}}
                onEdit={handleEdit}
            />
        </View>
    </View>
    );
}
const styles = StyleSheet.create({
    postHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 10,
        gap: 10,
    },
    actions: {
        marginLeft: 'auto',
    },
});

export default PostHeader;