import { useState } from 'react';

export default function ContactFormBasic() {
    const [status, setStatus] = useState('idle');
    const [error, setError] = useState('');

    const endpoint = '/echo/post';

    async function onSubmit(e) {
        e.preventDefault();

        setStatus('loading');
        setError('');

        const form = e.target;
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
        } catch (e) {
            setError(e.message || 'Network error');
            setStatus('error');
        }
    }

    return (
        <form className="contact-form" onSubmit={onSubmit}>
            <div className="contact-form__item">
                <label className="contact-form__label">ПІБ</label>
                <input
                    name="name"
                    required
                    className="contact-form__input"
                    placeholder="Ваше ПІБ"
                />
            </div>

            <div className="contact-form__item">
                <label className="contact-form__label">Email</label>
                <input
                    name="email"
                    type="email"
                    required
                    className="contact-form__input"
                    placeholder="you@example.com"
                />
            </div>

            <div className="contact-form__item">
                <label className="contact-form__label">
                    Повідомлення
                </label>
                <textarea
                    name="message"
                    required
                    className="contact-form__textarea"
                    placeholder="Ваше повідомлення"
                />
            </div>

            <button
                className="contact-form__button"
                disabled={status === 'loading'}
            >
                Надіслати (FormData)
            </button>

            {status === 'loading' && (
                <small>Надсилання...</small>
            )}

            {status === 'error' && (
                <small style={{ color: 'red' }}>
                    Помилка: {error}
                </small>
            )}

            {status === 'success' && (
                <small style={{ color: 'green' }}>
                    Відправлено! Перевір відповідь у консолі.
                </small>
            )}
        </form>
    );
}