import { Image, StyleSheet, Text, View } from 'react-native';
import { useLayoutEffect, useState } from 'react';
import { useNavigation, useRouter } from 'expo-router'; 
import CustomButton from '../../../src/components/CustomButton';
import Input from '../../../src/components/Input';
import { Icons } from '../../../src/components/Icons';
import { createPost } from '../../../src/services/apiService';

const AddPost = () => {
    const navigation = useNavigation();

    useLayoutEffect(() => {
        navigation.setOptions({ title: "Crear publicación" });
    }, []);

    const router = useRouter(); 
    const [description, setDescription] = useState("");
    const [error, setError] = useState("");
    const [imageUrl, setImageUrl] = useState(null);
    const [imageLoadError, setImageLoadError] = useState(false);
    const [isSubmit, setIsSubmit] = useState(false);

    const handleCreatePost = async() => {
        setIsSubmit(true);
        try {
            const newPost = await createPost({image: imageUrl, description});
            router.replace(`/posts/${newPost.id}`);
        } catch(err){
            console.log(err.message);
        } finally {
            setIsSubmit(false);
        }
    }

    return (
        <View style={styles.content}>
            <Input
                value={imageUrl}
                onChange={setImageUrl}
                placeholder="URL de la imagen"
                error={error}
            />
            <View style={styles.previewSection}>
                <View style={styles.imageDisplayArea}>
                    {!imageUrl ? (
                        <View style={styles.placeholderContent}>
                            <Icons.AddPhoto size={100} color="#8e8e8e" />
                            <Text style={styles.placeholderText}>Agregar imagen</Text>
                        </View>
                    ) : imageLoadError ? (
                        <View style={styles.placeholderContent}>
                            <Icons.ImageError size={80} color="#8e8e8e" />
                            <Text style={styles.placeholderText}>No se pudo cargar la imagen</Text>
                        </View>
                    ) : (
                        <Image
                            source={{uri: imageUrl}}
                            style={styles.postPreviewImage}
                            onError={() => setImageLoadError(true)}
                            resizeMode="contain"
                        />
                    )}
                </View>
            </View>
            <Input
                value={description}
                onChange={setDescription}
                placeholder="Agrega una descripción"
                error={error}
            />
            <CustomButton
                text="Publicar"
                onPress={handleCreatePost}
                disabled={false}
                size={{ width: '100%', height: 42 }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    content: { 
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 16,
        gap: 12,
        backgroundColor: '#ffffff',
    },
    previewSection: {
    width: '100%',
    flex: 1,
    maxHeight: 500,    // ← limita la altura del preview
    overflow: 'hidden',
},
    imageDisplayArea: { 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center',
    },
    postPreviewImage: { 
        width: '100%', 
        height: '100%',
    },
    placeholderContent: { 
        flex: 1,
        width: '100%',
        justifyContent: 'center', 
        alignItems: 'center',
        backgroundColor: '#f0f0f0',
        gap: 8,
    },
    placeholderText: {
        fontSize: 14,
        color: '#8e8e8e',
    },
});

export default AddPost;