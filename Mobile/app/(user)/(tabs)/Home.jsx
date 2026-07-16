import { View, Text, StyleSheet, FlatList } from "react-native";
import { useEffect, useState, useCallback } from "react";
import { useRouter, useFocusEffect } from "expo-router";
import PostCard from '../../../src/components/PostCard.jsx'
import { fetchTimeline, handleLike, handleComment } from "../../../src/utils/postHandler.jsx";
import { useToast } from '../../../src/contexts/toastContext.jsx';

export default function Home() {
  const router = useRouter();
  const [posts, setPosts] = useState([]);
  const { showToast } = useToast();

  useEffect(() => {
    fetchTimeline().
    then(setPosts).
    catch(err => showToast("Se produjo un error")); 
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchTimeline().
      then(setPosts).
      catch(err => showToast("Se produjo un error")); 
    }, [])
  );

  const handleLikePost = (id) => handleLike(id, null, setPosts);
  const handleCommentPost = (id, comment) => handleComment(id, comment, null, setPosts);


  return (
    <View style={styles.container}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PostCard 
            post={item}
            handleLike={handleLikePost}
            handleComment={handleCommentPost}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Aún no hay publicaciones para mostrar</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
        alignItems: "center",
        flex: 1,
        backgroundColor: '#ffffff',
        paddingHorizontal: 8,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 100,
    },
    emptyText: {
        fontSize: 16,
        color: '#888',
    },
});