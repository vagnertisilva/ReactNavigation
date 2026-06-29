import React, { useEffect } from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../routes/stack.routes";
import LottieView from "lottie-react-native";

// Importa o seu hook customizado que acessa o Contexto de Autenticação.
import { useAuth } from "../hooks/useAuth";

// Tipagem do React Navigation para garantir que o TypeScript conheça as rotas disponíveis.
type Props = NativeStackScreenProps<RootStackParamList, "Splash">;

export default function Splash({ navigation }: Props) {
  // Agora também pegamos o isReady do seu contexto!
  const { isLoggedIn, isReady } = useAuth();

  useEffect(() => {
    // Só inicia a contagem do tempo se o aplicativo já terminou de ler o armazenamento interno (isReady = true).
    if (isReady) {
      const timer = setTimeout(() => {
        // navigation.reset limpa o histórico de navegação. 
        // A tela de destino vira a "primeira" tela (index: 0).
        if (isLoggedIn) {
          navigation.reset({
            index: 0,
            routes: [{ name: 'TabRoutes' }], // Se estiver logado, vai direto para a parte interna do app.
          });
        } else {
          navigation.reset({
            index: 0,
            routes: [{ name: 'SignIn' }], // Se não estiver, manda para a tela de Login.
          });
        }
      }, 3000); // 3000ms = 3 segundos (corrigi o comentário que dizia 4s).

      // Função de limpeza do useEffect. Se por algum motivo o componente for destruído 
      // antes dos 3 segundos, isso cancela o timer para evitar erros de memória.
      return () => clearTimeout(timer);
    }
  }, [navigation, isLoggedIn, isReady]); // Adicionamos isReady na lista de dependências.

  return (
    <View style={styles.container}>
      {/* Logo da sua aplicação */}
      <Image
        source={require("../assets/PorquinhoLogo.png")}
        style={styles.logo}
        resizeMode="contain" // Garante que a imagem não vai ser cortada ou esticada desproporcionalmente.
      />

      {/* Animação de carregamento (Lottie) */}
      <LottieView
        source={require("../assets/animations/Loading_animation.json")}
        autoPlay // Faz a animação começar sozinha.
        loop     // Faz a animação repetir enquanto estiver na tela.
        style={{ width: 150, height: 150 }}
      />
    </View>
  );
}

// Folha de estilos padronizada
const styles = StyleSheet.create({
  container: {
    flex: 1, // Faz a View ocupar a tela inteira.
    backgroundColor: '#000000', // Fundo preto.
    justifyContent: 'center', // Centraliza o conteúdo verticalmente.
    alignItems: 'center', // Centraliza o conteúdo horizontalmente.
  },
  logo: { width: 200, height: 200 },
});