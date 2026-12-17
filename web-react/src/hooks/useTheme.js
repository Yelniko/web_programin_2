import { useContext } from 'react';
import { ThemeContext } from '../context/themeContext.js';

export function useTheme() {
    const ctx = useContext(ThemeContext);
    if (!ctx) throw new Error('useTheme повинна використовуватися тільки всередині ThemeProvider');
    return ctx;
}
