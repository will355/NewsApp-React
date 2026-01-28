
import { createContext, useState, useEffect } from 'react';


export const ThemeContext = createContext();


export function ThemeProvider({ children }) {

    const [theme, setTheme] = useState(() => {
        const saved = localStorage.getItem('newsapp-theme');
        return saved || 'light';
    });


    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
    };


    useEffect(() => {
        localStorage.setItem('newsapp-theme', theme);

        document.body.className = theme;
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}
