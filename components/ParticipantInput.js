import { useState } from "react";
import {
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function ParticipantInput({ onAdd }) {
  const [name, setName] = useState("");

  const handleAdd = () => {
    const cleanName = name.trim();

    if (cleanName === "") {
      Alert.alert("Error", "Ingrese un nombre válido");
      return;
    }

    if (/\d/.test(cleanName)) {
      Alert.alert("Error", "No se permiten números");
      return;
    }

    if (!/^[A-Za-zÁÉÍÓÚáéíóúñÑ\s]+$/.test(cleanName)) {
      Alert.alert("Error", "Solo se permiten letras");
      return;
    }

    onAdd(cleanName);
    setName("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎀 Aplicación de Rifas</Text>

      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Ingrese nombre"
          value={name}
          onChangeText={setName}
          style={styles.input}
        />

        <TouchableOpacity style={styles.button} onPress={handleAdd}>
          <Text style={styles.buttonText}>Agregar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 15,
    color: "#d63384",
  },
  inputContainer: {
    flexDirection: "row",
    backgroundColor: "#fff0f5",
    padding: 10,
    borderRadius: 20,
    alignItems: "center",
  },
  input: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 15,
    padding: 10,
    marginRight: 10,
  },
  button: {
    backgroundColor: "#ff6fa5",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 15,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});
