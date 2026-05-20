import { createContext,useContext,useState } from "react";
const AuthContext=createContext();
export function useAuth(){
    return useContext(AuthContext);
}
export function AuthProvider({children}){
    const [token, setToken]=useState(localStorage.getItem('token'));
    const [user,setUser]=useState(
        JSON.parse(localStorage.getItem('user'))
    );
    const login=(userData,token)=>{
        setUser(userData);
        setToken(token);
        localStorage.setItem('token',token);
        localStorage.setItem('user',JSON.stringify(userData));
    };
    const logout=()=>{
        setUser(null);
        setToken(null);
        localStorage.removeItem('token');
    };
    return(
        <AuthContext.Provider value={{user,token,login,logout}}>
            {children}
        </AuthContext.Provider>
    );
}