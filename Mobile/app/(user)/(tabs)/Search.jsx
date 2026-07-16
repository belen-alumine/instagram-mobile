import { useRouter, useLocalSearchParams } from 'expo-router';
import { useState, useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { doSearch } from '../../../src/services/apiService.jsx';
import { UserResults } from '../../../src/components/UserResults.jsx';
import { PostGrid } from '../../../src/components/PostGrid.jsx';
import { SearchInput } from "../../../src/components/SearchInput.jsx";

export default function SearchScreen() {
  const router = useRouter();

  const { query } = useLocalSearchParams();

  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  
  useEffect(() => {
    if (!query) return;
    doSearch(query).then((data) => {
    setUsers(data.user || []);
    setPosts(data.posts || []);
    });
  }, [query]);

  const handleSearch = (text) => {
    router.push(`/Search?query=${encodeURIComponent(text.toLowerCase())}`);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }} edges={['top']}>
      <ScrollView style={styles.container}>
            <SearchInput onSearch={handleSearch} />
            {!query ? (
                <Text style={styles.title}>Escribí algo para buscar.</Text>
            ) : users.length === 0 && posts.length === 0 ? (
                <Text style={styles.title}>No se encontraron resultados.</Text>
            ) : (
                <View>
                  <Text style={styles.title}>{query}</Text>
                  <UserResults users={users} />
                  <PostGrid posts={posts}/>
                </View>
                )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        margin: 5,
        textAlign: 'center',
    },
});