import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import UserAvatar from './UserAvatar';
import { useRouter } from 'expo-router'; 

const SingleComment = ({ user, body }) => {
  const router = useRouter(); 
  const goToProfile = (userId) => () => router.push(`/(user)/users/${userId}/Profile`);

  return (
    <View style={styles.container}>
      
      <UserAvatar
        user={user}
        avatarSize={40}
        onPress={goToProfile(user.id)}
      />
      
      <View style={styles.comment}>
        <TouchableOpacity onPress={goToProfile(user.id)} style={styles.user}>
          <Text style={styles.userName}> {user.name} </Text> 
        </TouchableOpacity>
        <Text style={styles.commentBody}> {body} </Text>
      </View>
    </View>
  );
};

export default SingleComment;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row', 
    alignItems: 'center',
    paddingVertical: 10,

  },
  comment: {
    flex: 1, 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    marginLeft: 15
  },
  user: {
    marginRight: 4, 
  },
  userName: {
    fontWeight: 'bold',
  },
  commentBody: {},
});