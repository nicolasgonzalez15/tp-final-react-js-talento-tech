import {
    createContext,
    useContext,
    useState,
    useEffect
} from "react";

import {doc, getDoc } from "firebase/firestore";

import { auth, db} from "../firestore/config";

// Contexto para el Login
export const AuthContext = createContext();

//Consumer
export const useAuth = () => {// custom hook

    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth debe ser usado dentro de un AuthProvider');
    }

    return context;

};

//Provider
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const login = (email, password) => {
        return auth.signInWithEmailAndPassword(
        auth,
        email, 
        password);
    }

    const signup = (email, password) => {
        return auth.createUserWithEmailAndPassword(
        auth,
        email, 
        password);
    }

    const logout = () => {
        return auth.signOut();
    }

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged(
            async (currentUser) => {
                try {
                    if (currentUser) {
                        const userRef = doc(
                            db,
                            "usuariosRoles",
                            currentUser.uid
                        );
                        const userSnap = await getDoc(userRef);
                        const rol = userSnap.exists()
                            ? userSnap.data().rol
                            : "user";
                        setUser({
                            ...currentUser,
                            rol
                        });
                    } else {
                        setUser(null);
                    }
                } catch (error) {
            console.error(
                        "Error al obtener el usuario:",
                        error
                    );
                    setUser(null);
                } finally {
                    setLoading(false);
                }
            }
        );
        return () => unsubscribe();
    }, []);


    const value = {
        user,
        loading,
        login,
        signup,
        logout
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )


}