import { View, TextInput, Text, StyleSheet } from "react-native"

const Input = ({ value, onChange, placeholder, secureTextEntry = false, error}) => (
    <View style={styles.container}>
        <TextInput
            value={value}
            onChangeText={onChange}
            placeholder={placeholder}
            secureTextEntry={secureTextEntry}
            style={[styles.input, error && styles.inputError]}
        />
        {error ? <Text style={styles.errorText}> {error} </Text> : null}
    </View>
)

const styles = StyleSheet.create({
    container: {
        width: "100%",
        marginBottom: 12, 
    }, 
    input: {
        borderWidth: 1.5,
        borderColor: "#dbdbdb",
        backgroundColor: "#fafafa",
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 6,
        fontSize: 14,
    },
    inputError: {
        borderColor: "#ed4956",
    },
    errorText: {
        color: "#ed4956",
        fontSize: 12,
        marginTop: 4,
        marginLeft: 10,
    },
});

export default Input