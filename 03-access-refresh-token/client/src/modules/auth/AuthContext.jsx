import { Children, createContext,useContext, useState } from "react";

const AuthContext = createContext(null)

export const AuthProvider = ({Children})=>{
    const [user,setUser] = useState(null)
    const [accessToken,SetAccessToken] = useState(null)
    const [loading,setLoading] = useState(true)


    const value ={
        user,
        accessToken,
        loading,
        isAuthenticated : !!user,
        setUser,
        SetAccessToken,
        setLoading
    }

    return (
        <AuthContext.Provider value={value}>
        {Children}
        </AuthContext.Provider>
    )
}

export const useAuth = ()=>{
    const context = useContext(AuthContext)
    if(!context){
        throw new Error("UseAuth must be used within an AuthProvider")
    }
    return context
}
export default AuthContext