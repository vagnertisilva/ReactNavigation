import { StyleSheet, View, Text} from "react-native";

export default function Ferramentas() {
 
  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Configurações</Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1E1E2C",
  },
  header: {
    marginBottom: 15,
    alignItems: "center",
    marginTop: 50,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
  }
});