import React from "react";
// Importa a função que cria a navegação em formato de pilha (uma tela empilhada sobre a outra).
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Importação das suas telas e do arquivo que contém as rotas das abas (Bottom Tabs).
import Splash from "../screens/Splash";
import SignIn from "../screens/SignIn";
import TabRoutes from "./tab.routes";

// Tipagem de rotas
export type RootStackParamList = {
  Splash: undefined;
  SignIn: undefined;
  TabRoutes: undefined;
};

// Cria o construtor do Stack já fortemente tipado com as rotas definidas acima.
const Stack = createNativeStackNavigator<RootStackParamList>();

export default function StackRoutes() {
  return (
    // O Navigator é o contêiner principal das telas dessa pilha.
    <Stack.Navigator
      initialRouteName="Splash" // Define a Splash como a primeira tela a ser carregada ao abrir o app.
      screenOptions={{
        headerShown: false, // Oculta a barra superior padrão (cabeçalho) nativa do iOS/Android.
        animation: "fade_from_bottom", // transição mais suave no Android
        gestureEnabled: true, // Permite voltar para a tela anterior arrastando o dedo na tela (swipe).
        fullScreenGestureEnabled: true, // Permite iniciar o gesto de swipe em qualquer lugar, não só na borda
      }}
    >
      <Stack.Screen name="Splash" component={Splash} />
      <Stack.Screen name="SignIn" component={SignIn} options={{animation: "none"}}/>
      <Stack.Screen name="TabRoutes" component={TabRoutes} options={{ gestureEnabled: false, animation: "none" }} />
    </Stack.Navigator>
  );
}
