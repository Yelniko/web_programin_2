import { useMemo, useState } from "react";
import { useFetchEmployees } from "../hooks/useFetchEmployees";
import EmployeeCard from "../components/EmployeeCard";

const ENDPOINT = "https://jsonplaceholder.typicode.com/users";

export default function About() {
    const { data, loading, error } = useFetchEmployees(ENDPOINT);
    const [q, setQ] = useState("");

    const list = useMemo(() => {
        const items = Array.isArray(data) ? data : [];

        const n = q.trim().toLowerCase();

        if (!n)
            return items;

        return items.filter(u =>
            u.name.toLowerCase().includes(n) ||
            (u.company?.name || "").toLowerCase().includes(n)
        );
    }, [data, q]);

    return (
        <section className="team">
            <h2 className="team__title">Про нас</h2>

            <div className="team__search">
                <label htmlFor="employee-search">Пошук за ім’ям або компанією</label>
                <input
                    id="employee-search"
                    type="search"
                    placeholder="Пошук співробітника"
                    value={q}
                    onChange={e => setQ(e.target.value)}
                />
            </div>

            {loading ? (
                <p role="status">Завантаження...</p>
            ) : error ? (
                <p role="alert">{error}</p>
            ) : list.length === 0 ? (
                <p role="status">Нічого не знайдено</p>
            ) : (
                <div className="team__list">
                    {list.map(user => (
                        <EmployeeCard
                            key={user.id}
                            user={user}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}
