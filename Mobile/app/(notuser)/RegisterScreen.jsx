import { useState } from "react";
import { View, Text, TextInput, StyleSheet, Image } from "react-native";
import { useSession } from '../../src/contexts/sessionContext.jsx';
import CustomButton from '../../src/components/CustomButton.jsx';
import InstagramLogo from '../../assets/images/InstagramIcon.png'
import { Link } from "expo-router";

export default function RegisterScreen() {
  const [formData, setFormData] = useState({ name: '', email: '', image: '', password: '' })
  const [error, setError] = useState(null);

  const { register } = useSession();

  const allFiledsAreComplete = formData.name.trim() !== '' && formData.email.trim() && formData.image.trim() !== '' && formData.password.trim() !== '';

  const handleChange = (name, value) => {
    setFormData({ ...formData, [name]: name === 'email' ? value.toLowerCase() : value });
  };

  const handleSubmit = async () => {
    try {
      setError(null);
      await register(formData);
    } catch (err) {
      if (err.response) {
        const status = err.response.status;
        const msg = err.response.data.error;
        switch (status) {
          case 400:
            if (msg === 'Invalid email or password') setError('Usuario o contraseña incorrecta.');
            else if (msg === 'Email is required') setError('Debe ingresar un correo electrónico');
            else if (msg === 'Password is required') setError('Los datos ingresados son incorrectos');
            else setError('Los datos ingresados son incorrectos.');
            break;
          default:
            setError('Ocurrió un error al registrar usuario.');
            break;
        }
      } else {
        setError('No se pudo realizar el registro, vuelva a intentar.', err);
      }
    }
  }

  return (
    <View style={styles.container}>
      {error && <Text style={{ color: 'red', marginBottom: 10 }}>{error}</Text>}
      
      <Image source={InstagramLogo} />
      
      <Text style={styles.subtitle}>
        Regístrate para ver fotos y videos de tus amigos.
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nombre"
        value={formData.name}
        onChangeText={(value) => handleChange('name', value)}
        keyboardType="name"
      />

      <TextInput
        style={styles.input}
        placeholder="Correo electrónico"
        value={formData.email}
        onChangeText={(value) => handleChange('email', value)}
        keyboardType="email-address"
      />

      <TextInput
        style={styles.input}
        placeholder="Imagen"
        value={formData.image}
        onChangeText={(value) => handleChange('image', value)}
        keyboardType="image"
      />

      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        secureTextEntry
        value={formData.password}
        onChangeText={(value) => handleChange('password', value)}
      />

      <CustomButton
        text="Registrarte"
        onPress={handleSubmit}
        disabled={!allFiledsAreComplete}
        size={{ width: 290, height: 35 }}
      />

      <Text style={styles.register}>
        Al registrarte, aceptas nuestras <Link href="" dismissTo style={styles.link}>Condiciones</Link>, la <Link href="" dismissTo style={styles.link}>Política de privacidad</Link> y la <Link href="" dismissTo style={styles.link}>Política de cookies</Link>.
      </Text>

      <View style={styles.divider} />

      <Text style={styles.register}>
        ¿Tienes una cuenta? <Link href="/LoginScreen" dismissTo style={styles.link}> Inicia sesión </Link>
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
  subtitle: {
    color: "#242323",
    textAlign: "center"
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
    marginTop: 20,
    textAlign: "center"
  },
  divider: {
    width: "80%",
    height: 1,
    backgroundColor: "#ccc",
    marginVertical: 20
  },
  link: { 
    color: "#0095f6", 
    fontWeight: "bold" 
  }
});