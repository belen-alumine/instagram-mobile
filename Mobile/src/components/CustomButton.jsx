import { StyleSheet, Text, TouchableOpacity } from "react-native";

const CustomButton = ({ text, onPress, disabled, size }) => {
    const customSizeStyle = size ? { width: size.width, height: size.height } : null;

    return (
        <TouchableOpacity
            onPress={onPress}
            disabled={disabled}
            style={[styles.button, disabled && styles.buttonDisabled, customSizeStyle]}
            activeOpacity={0.7}
        >
            <Text style={styles.text}>{text}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        backgroundColor: "#808efb",
        paddingVertical: 10,      
        paddingHorizontal: 12,    
        borderRadius: 12,
        alignItems: "center",
        justifyContent: 'center',        
        maxWidth: 370
        
    },
    buttonDisabled: {
        opacity: 0.6,
    },
    text: {
        color: "#FFFFFF",
        fontSize: 14,             
        textAlign: "center",
    },
});

export default CustomButton;