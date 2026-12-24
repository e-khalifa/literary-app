import { createContext, useState, type ReactNode } from "react";

interface ThemeContextType {
    theme: 'light' | 'dark';
    setTheme: (theme: "light" | "dark") => void;
}

export const ThemeContext = createContext<ThemeContextType>({theme:"light", setTheme: () => {}});

export const ThemeProvider= ({children}:{children: ReactNode})=>{
    const [theme,setTheme] = useState<"light" | "dark">("light");
    return (
        <ThemeContext.Provider value={{theme,setTheme}}>
            {children}
        </ThemeContext.Provider>
    );
}