import { useTheme } from "../hooks/useTheme.js";

export default function Header({ onNavigate }) {
    const { theme, toggleTheme } = useTheme();

    function go(e, page) {
        e.preventDefault();
        onNavigate(page);
    }

    return (
        <header className="header">
            <h1 className="header__title">Лабораторна робота № 11</h1>
            <nav className="nav" aria-label="Головна навігація">
                <a className="nav__link" href="#" onClick={e => go(e, "home")}>
                    Головна
                </a>

                <a className="nav__link" href="#" onClick={e => go(e, "about")}>
                    Про нас
                </a>

                <a
                    href="#contacts"
                    onClick={(e) => go(e, 'contacts')}
                >
                    Контакти
                </a>

                <button
                    className="nav__link nav__link--cta"
                    type="button"
                    onClick={toggleTheme}
                    aria-label="Темна тема"
                    aria-pressed={theme === "dark"}
                >
                    {theme === "light" ? "Темна" : "Світла"}
                </button>
            </nav>
        </header>
    );
}
