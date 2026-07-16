import { useState } from "react";
import { View, Text, TextInput, StyleSheet, Image } from "react-native";
import { useSession } from '../../src/contexts/sessionContext.jsx';
import CustomButton from '../../src/components/CustomButton.jsx';
import InstagramLogo from '../../assets/images/InstagramIcon.png'
import { Link } from "expo-router";

export default function LoginScreen() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState(null);

  const { login } = useSession();

  const allFiledsAreComplete = formData.email.trim() !== '' && formData.password.trim() !== '';

  const handleChange = (name, value) => {
    setFormData({ ...formData, [name]: name === 'email' ? value.toLowerCase() : value });
  };

  const handleSubmit = async () => {

    try {
      setError(null);
      await login(formData);
    } catch (err) {
      if (err.response) {
        const status = err.response.status;
        const msg = err.response.data.error;
        switch (status) {
          case 400:
            if (msg === 'Invalid email or password') setError('Usuario o contraseña incorrecta');
            else if (msg === 'Email is required') setError('Debe ingresar un correo electrónico');
            else if (msg === 'Password is required') setError('Los datos ingresados son incorrectos');
            else setError('Los datos ingresados son incorrectos.');
            break;
          case 404:
            setError('Usuario no encontrado');
            break;
          default:
            setError('Ocurrió un error al intentar ingresar.');
            break;
        }
      } else {
        setError(err.message);
      }
    }
  }

  return (
    <View style={styles.container}>
      {error && <Text style={{ color: 'red', marginBottom: 10 }}>{error}</Text>}
      <Image source={InstagramLogo} />
      <TextInput
        style={styles.input}
        placeholder="Correo electrónico"
        value={formData.email}
        onChangeText={(value) => handleChange('email', value)}
        keyboardType="email-address"
      />

      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        secureTextEntry
        value={formData.password}
        onChangeText={(value) => handleChange('password', value)}
      />

      <CustomButton
        text="Iniciar sesión"
        onPress={handleSubmit}
        disabled={!allFiledsAreComplete}
        size={{ width: 290, height: 35 }}
      />

      <Text style={styles.register}>
        ¿No tienes una cuenta? <Link href="/RegisterScreen" dismissTo style={styles.link}> Regístrate </Link>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center", 
    backgroundColor: "#fff",
    borderColor: "green", 
    borderWidth: 2
  },
  logo: { 
    fontSize: 32, 
    fontWeight: "bold", 
    marginBottom: 20     
  },
  input: { 
    width: "80%", 
    borderWidth: 1, 
    borderColor: "#ccc", 
    padding: 10, 
    marginVertical: 5, 
    borderRadius: 5 
  },
  register: { 
    marginTop: 20 
  },
  link: { 
    color: "#0095f6", 
    fontWeight: "bold" 
  }
});

