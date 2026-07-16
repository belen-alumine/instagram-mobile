import { View, StyleSheet, ScrollView, Text } from 'react-native';
import { useSession } from '../../src/contexts/sessionContext.jsx';
import UserAvatar from './UserAvatar';
import { InfoUser } from './InfoUser';
import CustomButton from './CustomButton';
import { PostGrid } from './PostGrid';

export const Profile = ({ user, onPress, isFollowing: propIsFollowing }) => {
  const { user: loggedUser } = useSession();
  const currentUserId = loggedUser?.id;

  if (!user) {
    return (
      <View>
        <Text>Cargando perfil...</Text>
      </View>
    );
  }

  const isOwner = user.id === currentUserId && user.id === currentUserId;
  const isFollowing = isOwner ? false : (propIsFollowing ?? false);
  const buttonText = isOwner ? "Salir" : isFollowing ? "Dejar de seguir" : "Seguir";
  const actionType = isOwner ? "logout" : isFollowing ? "unfollow" : "follow";

  return (
    <ScrollView
      contentContainerStyle={{ flexGrow: 1, backgroundColor: '#fff' }}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.headerContainer}>
        <UserAvatar user={user} avatarSize={40} />

        <View style={styles.infoWrapper}>
          <InfoUser user={user} bold={true} />
        </View>

        <CustomButton
          text={buttonText}
          onPress={() => {
            onPress?.(actionType, user.id);
          }}
        />
      </View>

      <View style={styles.gridContainer}>
        <PostGrid posts={user.posts || []} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  infoWrapper: {
    flex: 1,
    paddingHorizontal: 8,
  },
  gridContainer: {
    flex: 1,
    paddingTop: 12,
  }
});