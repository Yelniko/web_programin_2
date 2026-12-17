import {useMemo, useState} from 'react';
import { ThemeContext } from './themeContext.js';

export function ThemeProvider({children, initial = 'light'}) {
    const [theme, setTheme] = useState(initial);
    const value = useMemo(() => ({
        theme,
        toggleTheme: () => setTheme(t => (t === 'light' ? 'dark' : 'light')),
    }), [theme]);

    return (
        <div data-theme={theme} className="app-theme-root">
            <ThemeContext value={value}>{children}</ThemeContext>
        </div>
    );
}
