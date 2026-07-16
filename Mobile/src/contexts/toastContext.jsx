import { createContext, useContext, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ToastContext = createContext();

export function ToastProvider({ children }) {
    const [message, setMessage] = useState('');
    const [visible, setVisible] = useState(false);

    const showToast = (message, duration=3000) => {
        setMessage(message);
        setVisible(duration);
        setTimeout(() => setVisible(false), duration);
    }

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            {visible && (
                <View style={styles.container}>
                <Text style={styles.text}>
                    {message}
                </Text>
            </View>)}
        </ToastContext.Provider>
    )
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 50,
        left: 20,
        right: 20,
        backgroundColor: "#292727",
        padding: 14,
        borderRadius: 8,
        alignItems: 'center',
    },
    text: {
        color: "#fff",
        fontSize: 14,
    }
})

export const useToast = () => useContext(ToastContext);