import { Outlet, useLocation } from "react-router";
import Header from "../components/Header.jsx";
import Sidenav from "../components/Sidenav.jsx";
import Footer from "../components/Footer.jsx";

export default function RootLayout() {
    const location = useLocation();

    return (
        <div className="layout">
            <Header />
            <Sidenav />
            <main className="main">
                <Outlet />
                {location.pathname === "/" && location.state?.from === "contact-success" && (
                    <p role="status" style={{ marginTop: "1rem", color: "var(--brand)" }}>
                        Ви щойно надіслали форму зі сторінки "Контакти". Форму успішно надіслано.
                    </p>
                )}
            </main>
            <Footer />
        </div>
    );
}
