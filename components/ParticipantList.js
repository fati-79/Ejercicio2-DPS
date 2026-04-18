import { useState } from "react";
import {
    FlatList,
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function ParticipantList({
  participants,
  winner,
  onSelectWinner,
  onReset,
}) {
  const [modalVisible, setModalVisible] = useState(false);

  const handleWinner = () => {
    if (participants.length === 0) return;
    onSelectWinner();
    setModalVisible(true);
  };

  return (
    <View style={styles.container}>
      {/* 🔹 LISTA DE PARTICIPANTES */}
      <FlatList
        data={participants}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <Text style={[styles.item, item === winner && styles.winnerItem]}>
            {item}
          </Text>
        )}
      />

      {/* 🔹 BOTONES */}
      <TouchableOpacity style={styles.button} onPress={handleWinner}>
        <Text style={styles.buttonText}>Seleccionar ganador</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.buttonSecondary} onPress={onReset}>
        <Text style={styles.buttonText}>Reiniciar rifa</Text>
      </TouchableOpacity>

      {/* 🔹 MODAL GANADOR */}
      <Modal visible={modalVisible} transparent>
        <View style={styles.modalContainer}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>🎉 ¡Tenemos ganador! 🎉</Text>

            <Text style={styles.winnerText}>{winner}</Text>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.buttonText}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff0f5",
    padding: 15,
    borderRadius: 15,
  },
  item: {
    padding: 12,
    backgroundColor: "#ffe4ec",
    marginBottom: 8,
    borderRadius: 12,
    fontSize: 16,
  },
  winnerItem: {
    backgroundColor: "#c8f7c5",
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#ff6fa5",
    padding: 12,
    borderRadius: 25,
    alignItems: "center",
    marginTop: 10,
  },
  buttonSecondary: {
    backgroundColor: "#ff9ac2",
    padding: 12,
    borderRadius: 25,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  modalBox: {
    backgroundColor: "white",
    padding: 25,
    borderRadius: 20,
    alignItems: "center",
    width: "80%",
  },
  modalTitle: {
    fontSize: 18,
    marginBottom: 10,
  },
  winnerText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#4CAF50",
  },
  closeButton: {
    backgroundColor: "#ff6fa5",
    padding: 10,
    borderRadius: 20,
    marginTop: 10,
  },
});
