// Importa os módulos principais do Firebase
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Configurações do Firebase (substitua pelas suas do console Firebase)
const firebaseConfig = {
  apiKey: "AIzaSyCAwmxuGxfKd9mqQ9IRU22sUqkWm7_rUjo",
  authDomain: "meu-app-react-82bc8.firebaseapp.com",
  projectId: "meu-app-react-82bc8",
  storageBucket: "meu-app-react-82bc8.firebasestorage.app",
  messagingSenderId: "333374109567",
  appId: "1:333374109567:web:a6807855805a8beb680c4a",
};

// Inicializa o Firebase
const app = initializeApp(firebaseConfig);

// Exporta os serviços para usar nas páginas
export const auth = getAuth(app);
export const db = getFirestore(app);
