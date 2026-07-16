import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Icons } from './Icons.jsx';
import { Link } from "expo-router";

const PostActions = ({ isOwner, postId, onDelete, onEdit }) => {
    if (!isOwner) {
      return null; 
    }

    return (
      <View style={styles.options}>
          <Link
              href={{
                pathname: '/(user)/posts/DeleteModal',
                params: { postId }
              }}
              asChild
            >
            <TouchableOpacity>
              <Icons.Delete size={24} style={styles.actionIcon} />
            </TouchableOpacity>
          </Link>

          <TouchableOpacity onPress={onEdit} >
            <Icons.Edit size={24} style={styles.actionIcon} />
          </TouchableOpacity>
      </View>
    );
}

const styles = StyleSheet.create({
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end', 
  },
  hiddenActions: {
    display: 'none'
  },
  options: {
    flexDirection: 'row',
    gap: 8,
  },
  actionIcon: {
    width: 25,
    height: 25,
  }
});

export default PostActions;