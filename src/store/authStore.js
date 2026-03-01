import { create } from "zustand";
import { auth } from "../services/firebase";
import { initializeAuth, onAuthStateChanged } from "firebase/auth";

export const useAuthStore = create ((set) => ({

    //estado inicial 
    user:null,
    loading: true,     //true mientras verifica si hay sesión

    //Actualiza el usuario autenticado
    setUser: (user) => set({user, loading: false}),

    //limpia al usuario
    cleanUser: () => set({user:null, loading:false}),

    //Cambios de autenticación en Firebase cuando el usuario: inicia/cierra sesiôn o recarga la página 
    initializeAuth: () => {
        onAuthStateChanged(auth, (user) =>{
            if(user){
                set({
                    user: {
                        uid: user.uid,
                        email: user.email,
                        displayName: user.displayName
                    },
                    loading:false
                });
            }else {
                set({user:null, loading:false});
            }
        });
    }
}));