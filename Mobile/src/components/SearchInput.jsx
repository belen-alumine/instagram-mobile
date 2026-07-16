import { useState } from "react";
import { View, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { Icons } from './Icons.jsx';

export const SearchInput = ({ onSearch }) => {
    const [query, setQuery] = useState("");

    const handleSubmit = () => {
        if (query.trim()) {
            onSearch(query.trim());
            setQuery("");
        }
    };
    
    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="Buscar"
                placeholderTextColor="#696c72"
                value={query}
                onChangeText={setQuery}
                returnKeyType="search"
                onSubmitEditing={handleSubmit} 
            />
            
            <TouchableOpacity
                style={styles.button}
                onPress={handleSubmit}
                activeOpacity={0.6}
            >
                <Icons.Search name="search" size={20} color="#696c72" />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignSelf: "center",
        alignItems: "center",
        backgroundColor: "#f5f3f3ff",
        borderRadius: 5,
        borderWidth: 1,
        borderColor: "#9ca3af75",
        paddingHorizontal: 5,
        height: 38,
        width: '95%',
        marginTop: 16,
        marginBottom: 16,
    },
    input: {
        flex: 1,
        fontSize: 15,
        color: "#252525",
    },
    button: {
        paddingLeft: 8,
        paddingVertical: 4,
    },
});

export default SearchInput;