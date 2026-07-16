import { useState, useCallback } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { useLocalSearchParams, useRouter, useFocusEffect, Stack } from "expo-router";
import { useSession } from "../../../src/contexts/sessionContext";
import { useToast } from "../../../src/contexts/toastContext.jsx";
import PostCard from '../../../src/components/PostCard.jsx'
import { fetchPostById, handleLike, handleComment } from "../../../src/utils/postHandler";

export default function PostScreen() {
  const router = useRouter();
  const { user } = useSession();
  const { showToast } = useToast();
  const params = useLocalSearchParams();
  const idPost = params.postId;

  const [post, setPost] = useState({ image: null, id: "", user: "", date: "", description: "", comments: [], likes: [] });
  const [isLoading, setIsLoading] = useState(true);
  const [isOwner, setIsOwner] = useState(false);

  useFocusEffect(
    useCallback(() => {
      if (user && idPost) {
        setIsLoading(true);
        fetchPostById(idPost)
          .then(p => {
            setPost(p);
            if (p?.user) setIsOwner(p.user.id === user.id);
          })
          .catch(() => showToast("Se produjo un error"))
          .finally(() => setIsLoading(false));
      }
    }, [idPost, user])
  );
  

  const handleLikePost = (id) => handleLike(id, setPost, null);
  const handleCommentPost = (id, comment) => handleComment(id, comment, setPost, null);


  return (
    <>
      <ScrollView>
        <Stack.Screen options={{ title: post ? `Publicación - ${post.user.name}` : 'Publicación' }} />
        <View style={styles.background}>
          <PostCard
            post={post}
            handleLike={handleLikePost}
            handleComment={handleCommentPost}
          />
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({

});