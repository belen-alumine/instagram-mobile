import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useSession } from '../contexts/sessionContext'
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';

const UserAvatar = ({ user, avatarSize, onPress }) => {
    const router = useRouter();
    const { user: loggedUser } = useSession();

    const goToProfile = () => {
        if (onPress) {
            onPress();
        } else if (user?.id) {
            if (user.id === loggedUser?.id) router.push("/(user)/(tabs)/Profile"); 
            else router.push(`/(user)/users/${user.id}/Profile`);
        }
    };

    const urlImage = user.image;
    return (
        <TouchableOpacity 
            style={styles.container} 
            onPress={goToProfile}
            disabled={!user?.id}
        >
        <View style={[
                    styles.avatarImageContainer, 
                    { width: avatarSize, height: avatarSize, borderRadius: avatarSize / 2 }
                ]}>
            <Image
                source={{ uri: urlImage }}
                style={[
                        styles.image, 
                        { width: avatarSize, height: avatarSize, borderRadius: avatarSize / 2 }
                    ]}
                contentFit="cover"
            />
        </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        margin: 5,
    },
    avatarImageContainer: {
        borderWidth: 2,
        borderColor: '#dbdbdb',
        overflow: 'hidden',
    },
    image: {
        backgroundColor: '#f0f0f0',
    },
});

export default UserAvatar;