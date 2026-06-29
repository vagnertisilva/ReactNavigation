import { NavigationContainer } from "@react-navigation/native";
import StackRoutes from "./src/routes/stack.routes";
import { AuthProvider } from "./src/context/authContext";

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <StackRoutes />
      </NavigationContainer>
    </AuthProvider>
  );
}
