import { StyleSheet, ScrollView } from 'react-native';
import UserAvatar from './UserAvatar';

export const UserResults = ({ users }) => {

    if (!users || users.length === 0) return null;

    return (
        <ScrollView style={styles.containerA} horizontal={true}>
            {users.map((user) => (
                <UserAvatar
                key={user.id}
                user={user}
                avatarSize={60}
                />
            ))}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    containerA: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 16,
        marginBottom: 20,
        marginLeft: 5,
        marginRight: 5,
    },
    item: {
        padding: 4,
    },
});

export default UserResults;