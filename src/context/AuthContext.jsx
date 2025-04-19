import {createContext, use, useContext, useState } from "react";
import {auth} from '../firebase/firebase.config'
import { useEffect } from "react";
import {getAuth, createUserWithEmailAndPassword,signInWithEmailAndPassword, GoogleAuthProvider ,signInWithPopup,signOut, onAuthStateChanged} from 'firebase/auth'
const AuthContext = createContext();
export const useAuth = ()=>{
    return useContext(AuthContext)
}

// authProvider 
export const AuthProvider = ({children})=>{
    const [currentUser , setCurrectUser] = useState(null);
    const [loading ,setLoading] = useState(true);
    //register a user
    const registerUser = async (email,password) => {
        return await createUserWithEmailAndPassword(auth,email,password)
    }
    const loginUser = async (email,password) =>{
        return await signInWithEmailAndPassword(auth,email,password)
    }
    const signInWithGoogle = async () => {
        const googleProvider = new GoogleAuthProvider();
        return await signInWithPopup(auth , googleProvider);
    }
    const logOut = () =>{
        return signOut(auth)
    }
    //manage user 
    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setCurrectUser(user);
            setLoading(false);
            if(user){
                const {email, displayName , photoUrl, password} = user;
                const userData = {
                    email,userName:displayName,photo:photoUrl
                }
            }
        })
        return () => unsubscribe();
    },[])
    const value = {
        currentUser,
        loading,
        registerUser,
        loginUser ,
        signInWithGoogle,
        logOut
    }    
    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}
