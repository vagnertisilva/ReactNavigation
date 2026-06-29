import React from "react";
import { StyleSheet, View, Text, Button } from "react-native";
import { useAuth } from "../hooks/useAuth";

// Importa o hook useNavigation. Diferente da tela de SignIn, onde a navegação 
// veio pelas 'props', aqui você optou por usar o hook para acessar o navegador.
import { useNavigation } from "@react-navigation/native";
// Tipagens para garantir que o TypeScript valide as rotas no useNavigation.
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../routes/stack.routes";

// Define o tipo da navegação baseado nas rotas cadastradas no seu StackRoutes.
// Isso evita que você tente navegar para uma tela que não existe.
type NavigationProps = NativeStackNavigationProp<RootStackParamList>;

export default function Home() {
  // Inicializa o hook de navegação passando a tipagem que acabamos de criar.
  // Agora o objeto 'navigation' sabe exatamente quais rotas são válidas.
  const navigation = useNavigation<NavigationProps>();
  
  // Extrai apenas a função signOut (deslogar) do seu contexto de autenticação.
  const { signOut } = useAuth();

  // Função assíncrona acionada quando o usuário clica no botão "Sair".
  async function Deslogar() {
    // 1. Chama a função que limpa os dados do usuário da memória e do AsyncStorage.
    await signOut();

    // 2. Reseta a árvore de navegação do aplicativo.
    // Isso é crucial para a segurança: apaga o histórico de telas e coloca a 
    // tela 'SignIn' como a primeira e única tela disponível na pilha (index: 0).
    // Assim, é impossível o usuário deslogado usar o gesto de voltar para acessar a Home.
    navigation.reset({
      index: 0,
      routes: [{ name: 'SignIn' }]
    });
  }

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Home</Text>
      </View>

      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Button title="Sair" onPress={Deslogar} />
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