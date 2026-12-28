import { church } from "@cepl/core/content/church";
import { StyleSheet, Text, View } from "react-native";

/** Tela provisória: mostra que o app já lê os mesmos dados do site. */
export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{church.denomination}</Text>
      <Text role="heading" style={[styles.text, styles.name]}>
        {church.name}
      </Text>
      <Text style={styles.text}>{church.tagline}</Text>
    </View>
  );
}

// Só preto e branco por enquanto: as cores da igreja entram na Fase 4.
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 24,
    backgroundColor: "white",
  },
  text: { fontSize: 16, color: "black", textAlign: "center" },
  name: { fontSize: 28, fontWeight: "bold" },
});
