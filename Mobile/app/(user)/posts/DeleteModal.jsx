import { View, Text, Button, StyleSheet, TouchableOpacity } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { deletePost, getCurrentUser } from "../../../src/services/apiService.jsx";
import { useToast } from "../../../src/contexts/toastContext.jsx";

export default function DeleteModal() {
  const { postId } = useLocalSearchParams();
  const router = useRouter();
  const { showToast } = useToast();

  const handleConfirm = async () => {
    try {
      await deletePost(postId);
      await getCurrentUser();  
      router.replace("/(tabs)/Home");  
    } catch (err) {
      showToast("No se pudo eliminar");
    }
  };

  return (
    <View style={styles.overlay}>
      <View style={styles.modal}>
        <Text style={styles.title}>Eliminar Posteo</Text>
        <Text style={styles.subtitle}>
          ¿Estás seguro que queres eliminar el post?
        </Text>
        <View style={styles.actions}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.cancelText}>Cancelar</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.deleteButton} onPress={handleConfirm}>
            <Text style={styles.deleteText}>Borrar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)", // fondo oscuro
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 16,
    width: 345,
    gap: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: "500",
    color: "#000",
  },
  subtitle: {
    fontSize: 12,
    color: "#000",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 16,
    marginTop: 12,
  },
  cancelText: {
    fontSize: 12,
    color: "#000",
  },
  deleteButton: {
    backgroundColor: "#495DF9",
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  deleteText: {
    fontSize: 12,
    color: "#fff",
  },
});