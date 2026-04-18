import { useState } from "react";
import { StyleSheet, View } from "react-native";
import ParticipantInput from "../../components/ParticipantInput";
import ParticipantList from "../../components/ParticipantList";

export default function HomeScreen() {
  const [participants, setParticipants] = useState([]);
  const [winner, setWinner] = useState(null);

  const addParticipant = (name) => {
    setParticipants((current) => [...current, name]);
  };

  const selectWinner = () => {
    if (participants.length === 0) return;

    const randomIndex = Math.floor(Math.random() * participants.length);
    setWinner(participants[randomIndex]);
  };

  const resetRaffle = () => {
    setParticipants([]);
    setWinner(null);
  };

  return (
    <View style={styles.container}>
      {/* 🔴 SOLO UN INPUT */}
      <ParticipantInput onAdd={addParticipant} />

      {/* 🔴 LISTA + BOTONES */}
      <ParticipantList
        participants={participants}
        winner={winner}
        onSelectWinner={selectWinner}
        onReset={resetRaffle}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#ffe6f0",
  },
});
