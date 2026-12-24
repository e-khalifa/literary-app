import { MdOutlineDarkMode, MdOutlineLightMode } from "react-icons/md";
import { useContext } from "react";
import { ThemeContext } from "../../context/theme";

export function NavBar() {
    const { theme, setTheme } = useContext(ThemeContext);
    return (
        <nav>
             <h1>My Literary App</h1>
           {theme === "dark" ? (
                <MdOutlineLightMode size={30} onClick={() => setTheme("light")}></MdOutlineLightMode>
            ) : (
                <MdOutlineDarkMode size={30} onClick={() => setTheme("dark")}></MdOutlineDarkMode>
            )
           } 
        </nav>
    )
}
 