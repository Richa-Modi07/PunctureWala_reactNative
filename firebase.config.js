import AsyncStorage from "@react-native-async-storage/async-storage";
import { initializeApp } from "firebase/app";
import { getReactNativePersistence, initializeAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAigfzcBrVkGNqt-wl7IONPvWKs_Pm1tnw",
  authDomain: "myapp-ee722.firebaseapp.com",
  projectId: "myapp-ee722",
  storageBucket: "myapp-ee722.firebasestorage.app",
  messagingSenderId: "881222304560",
  appId: "1:881222304560:web:a171589cedf62ca4a9bef5",
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
