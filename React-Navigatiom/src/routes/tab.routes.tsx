import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Platform } from 'react-native';

import Home from '../screens/Home';
import Dashboard from "../screens/Dashboard";
import Profile from "../screens/Profile";
import Ferramentas from "../screens/Ferramentas";

const Tab = createBottomTabNavigator();

export default function TabRoutes() {
    const insets = useSafeAreaInsets();
    const baseHeight = 55; // altura base que você queria
    const bottomSpace = Platform.OS === "android" ? insets.bottom : insets.bottom + 5;
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarHideOnKeyboard: true,
                tabBarStyle: {
                    backgroundColor: "#2C2F4AFF", // fundo preto
                    borderTopColor: "transparent", // remove a linha de borda superior
                    height: baseHeight + bottomSpace,
                    paddingBottom: bottomSpace,
                   // paddingTop: 5,
                    elevation: 8, // evita que fique atrás dos botões do sistema

                },
                tabBarActiveTintColor: "#03A9F4", // cor do ícone/texto ativo (opcional)
                tabBarInactiveTintColor: "#FFF", // cor do ícone/texto inativo (opcional)
                tabBarLabelStyle: {
                    fontSize: 11,
                    marginBottom: 4,
                },
            }}
        >

            <Tab.Screen
                name="Home"
                component={Home}
                options={{
                    tabBarIcon: ({ color }) => (
                        <MaterialCommunityIcons name="home" size={25} color={color} />
                    ),
                }}
            />

            <Tab.Screen
                name="Dashboard"
                component={Dashboard}
                options={{
                    tabBarIcon: ({ color }) => (
                        <MaterialCommunityIcons name="chart-bar" size={25} color={color} />
                    ),
                }}
            />

            <Tab.Screen
                name="Perfil"
                component={Profile}
                options={{
                    tabBarIcon: ({ color }) => (
                        <MaterialCommunityIcons name="account" size={25} color={color} />
                    ),
                }}
            />

            <Tab.Screen
                name="Mais"
                component={Ferramentas}
                options={{
                    tabBarIcon: ({ color }) => (
                        <MaterialCommunityIcons name="view-grid-outline" size={25} color={color} />
                    ),
                }}
            />

        </Tab.Navigator>
    )
}