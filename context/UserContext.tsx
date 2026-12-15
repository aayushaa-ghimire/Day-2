"use client";     //so that we can use the hooks

import React, { createContext, useContext, useState } from "react";

//object has name and role
export type User ={
    name: string;
    role: string;
} | null;

type UserContextType = {
    user: User;
    setUser: React.Dispatch<React.SetStateAction<User>>
}

const UserContext = createContext<UserContextType | undefined>(undefined);   //This starts as undefined before we provide any content


export function UseContextProvider({children}:{children: React.ReactNode}) //can wrap react components as well
{
    const[user, setUser] = useState<User>(null);    //starting value null
    return(
        //gives context to the othyer components that gets wrapped around
        <UserContext.Provider value={{user, setUser}}>  
            {children}
        </UserContext.Provider>
    );
}


// Custom hook which throws an error if children is not wrapped
export  function useUser(): UserContextType{
    const context = useContext(UserContext);
    if(!context){
        throw new Error ('useUser must be inside UseContextProvider');
    }
    return context;

}