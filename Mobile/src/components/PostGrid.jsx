import { View, Image, StyleSheet, FlatList, TouchableOpacity, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { Icons } from './Icons.jsx'; 

export const PostGrid = ({ posts }) => {
    const router = useRouter(); 

    if (!posts?.length) return null;
    
    const goToPostDetail = (postId) => {
        router.push(`/posts/${postId}`);
    };

    const renderItem = ({ item }) => { 
        const imageUri = item.image;

        return (
            <TouchableOpacity
            style={styles.imageWrapper}
            onPress={() => goToPostDetail(item.id)}
            activeOpacity={0.8}
            >
                { imageUri ? (
                    <Image
                        source={{ uri: imageUri }}
                        style={styles.postImage}
                        resizeMode="cover"
                    />
                ) : (
                    <View style={styles.placeholder}>
                        <Icons.ImageError size={40} color="#aaa" />
                        <Text> Sin imagen</Text>
                    </View>
                )}
            </TouchableOpacity>
        );
    };

    return (
        <FlatList
            data={posts}
            renderItem={renderItem}
            keyExtractor={(item) => item.id.toString()}
            numColumns={3}
            scrollEnabled={false}
            columnWrapperStyle={styles.row}
        />
    );
};

const styles = StyleSheet.create({
    row: {
        justifyContent: 'flex-start',
    },
    imageWrapper: {
        flex: 1/3,
        aspectRatio: 3 / 4,
        borderWidth: 1, 
        borderColor: 'white', 
        overflow: 'hidden',
    },
    postImage: {
        width: '100%',
        height: '100%',
    },
    placeholder: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: "#f0f0f0"
    }
});
