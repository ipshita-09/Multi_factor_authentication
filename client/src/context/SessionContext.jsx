import React, { createContext, useState, useContext, useEffect } from "react";
const SessionContext = createContext();
export const useSession = () => useContext(SessionContext);

export const SessionProvider = ({ children }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [loading, setloading] = useState(true);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = JSON.parse(sessionStorage.getItem("user"));
        console.log("The useEffect run", storedUser);
        if (storedUser) {
            setIsLoggedIn(true);
            setUser(storedUser);
        }
        setloading(false);
    },[]);
    const login = (userData) => {  
        setIsLoggedIn(true);
        setUser(userData);
        sessionStorage.setItem("user", JSON.stringify(userData));
    };
    const logout = (data) => {
        if (data){
            setIsLoggedIn(false);
            setUser(null);
            sessionStorage.removeItem("user");
        }      
    };
    return (
        <SessionContext.Provider value={{ isLoggedIn, loading, user, login, logout }}>
            {children}
        </SessionContext.Provider>
    );
}