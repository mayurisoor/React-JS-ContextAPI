import { createContext, useContext } from "react";

// steps
// 1. Create Context
// 2. Create Provider (Provider is the warehouse, any component can access data from this warehouse)
// 3. Consumer (useContext)
// Note: In our case Home.jsx is consumer

// Context Component
export const BioContext = createContext();

// Provider Component
// Pass the values to the provider so that its available to child component to access it
// Note: The value should be passed in {{ }} braces.
// Note : Do not forget to pass {children} to provider (it won't if you don't write)
export const BioProvider = ({children}) => {

    const name = 'Sheena';
    const age = 20;

    return <BioContext.Provider value={{name, age}}>
        {children}
    </BioContext.Provider>
}

export const useTempContext = () => {
    const ctx = useContext(BioContext);
    if (ctx === undefined){
        throw new Error("Component must be wrapped inside Provider");
        
    }
    return ctx
}