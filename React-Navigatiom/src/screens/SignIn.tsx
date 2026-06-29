import React from "react";
import { StyleSheet, View, Text, Button } from "react-native";

// Tipagens do React Navigation para garantir que o TypeScript valide as rotas.
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../routes/stack.routes";

// O seu hook customizado que dá acesso às funções do AuthContext.
import { useAuth } from "../hooks/useAuth";

// Define que esta tela ("SignIn") obedece às regras de rotas do RootStackParamList.
// Isso garante que a variável 'navigation' tenha os métodos corretos disponíveis.
type Props = NativeStackScreenProps<RootStackParamList, "SignIn">;

export default function SignIn({ navigation }: Props) {
  // Extrai a função signIn do seu contexto de autenticação.
  const { signIn } = useAuth();

  // Função assíncrona que lida com o clique do botão de Entrar.
  async function Logar() {
    // 1. Aguarda o processo de login terminar (atualizar os estados e salvar no AsyncStorage).
    await signIn();
    
    // 2. Muda de tela de forma segura usando o 'replace'.
    // Diferente do 'navigate', o 'replace' destrói a tela atual (SignIn) e coloca 
    // a nova tela (TabRoutes) no lugar dela. Isso impede que o usuário aperte o 
    // botão "voltar" do Android e caia na tela de login novamente.
    navigation.replace("TabRoutes");
  }

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Login</Text>
      </View>

      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Button title="Entrar" onPress={Logar} />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1E1E2C", // Um tom escuro e moderno para o fundo.
  },
  header: {
    marginBottom: 15,
    alignItems: "center", // Centraliza o texto "Login" no meio do cabeçalho.
    marginTop: 50, // Afasta o título do topo para não colar na barra de status do celular.
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold", // Deixa a fonte em negrito.
  }
});