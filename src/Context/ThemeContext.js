import { createContext, useState } from "react";
export const ThemeContext = createContext();

function ThemeProvider(Props){
    const [theme,setTheme] = useState('light')
    return(
        <ThemeContext.Provider value={{theme,setTheme}}>
            {Props.children}
 
        </ThemeContext.Provider>

    )
}
export default ThemeProvider;