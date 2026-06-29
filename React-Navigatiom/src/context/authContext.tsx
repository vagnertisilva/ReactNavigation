// Importações essenciais do React. 
// createContext: cria o "espaço" global.
// PropsWithChildren: tipo do TypeScript para componentes que recebem elementos "filhos".
// useEffect: executa efeitos colaterais (como carregar dados ao abrir o app).
// useState: gerencia o estado local (variáveis que atualizam a tela).
import { createContext, PropsWithChildren, useEffect, useState } from "react";

// AsyncStorage funciona como o "disco rígido" do celular para o app. 
// Ele salva dados localmente para que não se percam quando o app é fechado.
import AsyncStorage from "@react-native-async-storage/async-storage"

// Definição da "forma" (tipagem) dos dados que o nosso contexto vai fornecer.
type AuthState = {
    isLoggedIn: boolean; // Diz se o usuário está logado ou não.
    isReady: boolean; // Diz se o aplicativo já terminou de carregar os dados salvos no celular.
    signIn: () => Promise<void>; // Função para logar.
    signOut: () => Promise<void>; // Função para deslogar.
}

// Chave padrão que usaremos para salvar e buscar os dados no AsyncStorage. 
// É uma boa prática usar uma constante para evitar erros de digitação depois.
const AUTH_STORAGE_KEY = "@MeusGastos:auth-state"

// Criando o Contexto em si. O "{} as AuthState" é apenas para enganar o TypeScript
// no momento da criação, já que os valores reais serão injetados pelo Provider abaixo.
export const AuthContext = createContext<AuthState>({} as AuthState)

// Este é o componente que vai "abraçar" o seu aplicativo (vimos ele no seu App.js).
export function AuthProvider({ children }: PropsWithChildren) {
    // Estado para guardar se o usuário está logado na sessão atual. Inicializa como FALSO.
    const [isLoggedIn, setIsLoggedIn] = useState(false)
    
    // Estado para avisar o aplicativo que a verificação no armazenamento já acabou. Inicializa como FALSO.
    const [isReady, setIsReady] = useState(false)

    // Função auxiliar que salva o status de login no armazenamento interno do celular.
    async function storageState(newState: { isLoggedIn: boolean }) {
        try {
            // AsyncStorage salva apenas strings. Por isso, usamos JSON.stringify para converter o objeto.
            await AsyncStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newState))
        } catch (error) {
            console.log("ERROR_SET_STORAGE_AUTH:", error)
        }
    }

    // Função chamada quando o usuário faz login com sucesso.
    async function signIn() {
        setIsLoggedIn(true); // 1. Atualiza o estado na memória do app (atualiza a tela imediatamente).
        await storageState({ isLoggedIn: true }); // 2. Salva no celular para não perder ao fechar o app.
    }

    // Função chamada quando o usuário quer sair.
    async function signOut() {
        setIsLoggedIn(false); // 1. Remove o usuário da memória do app.
        await storageState({ isLoggedIn: false }); // 2. Atualiza o celular dizendo que ele não está mais logado.
    }

    // useEffect com o array de dependências vazio "[]" significa: 
    // "Execute este código APENAS UMA VEZ, assim que o AuthProvider for montado (quando o app abrir)".
    useEffect(() => {
        async function loadStorageState() {
            try {
                // Tenta buscar no armazenamento do celular o estado de login anterior.
                const storedState = await AsyncStorage.getItem(AUTH_STORAGE_KEY)
                
                // Se encontrou algo salvo, converte de volta de String para Objeto (JSON.parse).
                // Se não encontrou (primeira vez abrindo o app), retorna nulo.
                const state = storedState ? JSON.parse(storedState) : null
                
                console.log("STORAGE =>", state)
                
                // Atualiza o estado da memória. O "??" (Nullish Coalescing) significa: 
                // "Se state.isLoggedIn for undefined/null, use false".
                setIsLoggedIn(state?.isLoggedIn ?? false)

            } catch (error) {
                console.log("ERROR_GET_STORAGE_AUTH:", error)
                setIsLoggedIn(false) // Em caso de erro, garante que por segurança o usuário não estará logado.
            } finally {
                // O bloco "finally" SEMPRE executa, dando erro (catch) ou dando certo (try).
                // Aqui nós avisamos o app: "Pronto, já terminamos de verificar o disco, pode seguir a vida".
                setIsReady(true)
            }
        }

        // Chama a função que acabamos de declarar acima.
        loadStorageState()
    }, [])

    return (
        // O Provider é o entregador. Ele disponibiliza a variável "value" 
        // com todas as funções e estados para qualquer componente "filho" que pedir.
        <AuthContext.Provider value={{ isLoggedIn, signIn, signOut, isReady }}>
            {children}
        </AuthContext.Provider>
    )
}