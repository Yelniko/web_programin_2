import { useState } from 'react';
import { useNavigateCountdown } from '../hooks/useNavigateCountdown.js';

export default function ContactFormBasic() {
    const [status, setStatus] = useState('idle');
    const [error, setError] = useState('');
    const { secondsLeft, startCountdown } = useNavigateCountdown();

    const endpoint = '/echo/post';

    async function onSubmit(e) {
        e.preventDefault();
        if (status === 'loading' || secondsLeft > 0) return;

        setStatus('loading');
        setError('');

        const form = e.currentTarget;
        const fd = new FormData(form);

        try {
            const res = await fetch(endpoint, {
                method: 'POST',
                body: fd
            });

            if (!res.ok) {
                const errJson = await res.json().catch(() => ({}));
                throw new Error(errJson.message || `HTTP ${res.status}`);
            }

            const json = await res.json();
            console.log(json);

            setStatus('success');
            form.reset();
            startCountdown(5, '/', {
                replace: true,
                state: { from: 'contact-success' },
            });
        } catch (e) {
            setError(e.message || 'Network error');
            setStatus('error');
        }
    }

    return (
        <form className="contact-form" onSubmit={onSubmit}>
            <div className="contact-form__item">
                <label htmlFor="basic-name" className="contact-form__label">ПІБ</label>
                <input
                    id="basic-name"
                    name="name"
                    required
                    className="contact-form__input"
                    placeholder="Ваше ПІБ"
                />
            </div>

            <div className="contact-form__item">
                <label htmlFor="basic-email" className="contact-form__label">Email</label>
                <input
                    id="basic-email"
                    name="email"
                    type="email"
                    required
                    className="contact-form__input"
                    placeholder="you@example.com"
                />
            </div>

            <div className="contact-form__item">
                <label htmlFor="basic-message" className="contact-form__label">
                    Повідомлення
                </label>
                <textarea
                    id="basic-message"
                    name="message"
                    required
                    className="contact-form__textarea"
                    placeholder="Ваше повідомлення"
                />
            </div>

            <button
                className="contact-form__button"
                disabled={status === 'loading' || secondsLeft > 0}
            >
                Надіслати (FormData)
            </button>

            {status === 'loading' && (
                <small role="status">Надсилання...</small>
            )}

            {status === 'error' && (
                <small role="alert" style={{ color: 'red' }}>
                    Помилка: {error}
                </small>
            )}

            {status === 'success' && (
                <small role="status" style={{ color: 'var(--brand)' }}>
                    Відправлено! Перехід на головну через {secondsLeft} с.
                </small>
            )}
        </form>
    );
}
