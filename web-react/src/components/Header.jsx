import { useTheme } from "../hooks/useTheme.js";
import { NavLink } from "react-router";

const baseClass = "nav__link";

function getNavLinkClass({ isActive, isPending }) {
    let classes = baseClass;

    if (isPending) {
        classes += " nav__link--pending";
    }

    if (isActive) {
        classes += " nav__link--active";
    }

    return classes;
}

export default function Header() {
    const { theme, toggleTheme } = useTheme();

    return (
        <header className="header">
            <h1 className="header__title">Лабораторна робота № 12</h1>
            <nav className="nav" aria-label="Головна навігація">
                <NavLink
                    to="/"
                    end
                    className={getNavLinkClass}
                >
                    Головна
                </NavLink>

                <NavLink
                    to="/about"
                    className={getNavLinkClass}
                >
                    Про нас
                </NavLink>

                <NavLink
                    to="/contacts"
                    className={getNavLinkClass}
                >
                    Контакти
                </NavLink>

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
