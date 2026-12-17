import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigateCountdown } from '../hooks/useNavigateCountdown.js';

export default function ContactFormRHF() {
    const [status, setStatus] = useState('idle');
    const [error, setError] = useState('');
    const { secondsLeft, startCountdown } = useNavigateCountdown();

    const endpoint = 'https://jsonplaceholder.typicode.com/posts';

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset
    } = useForm({
        defaultValues: {
            name: '',
            email: '',
            message: ''
        },
        mode: 'onSubmit'
    });

    async function onValid(data) {
        if (secondsLeft > 0) return;
        setStatus('loading');
        setError('');

        try {
            const res = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            if (!res.ok) {
                const errJson = await res.json().catch(() => ({}));
                throw new Error(errJson.message || `HTTP ${res.status}`);
            }

            const json = await res.json();
            console.log('JSONPlaceholder:', json);

            setStatus('success');
            reset();
            startCountdown(5, '/', {
                replace: true,
                state: { from: 'contact-success' },
            });
        } catch (e) {
            setError(e.message || 'Network error');
            setStatus('error');
        }
    }

    function onInvalid(formErrors) {
        console.warn('Form errors:', formErrors);
    }

    return (
        <form
            className="contact-form"
            onSubmit={handleSubmit(onValid, onInvalid)}
            noValidate
        >
            <div className="contact-form__item">
                <label
                    htmlFor="rhf-name"
                    className="contact-form__label"
                >
                    ПІБ
                </label>

                <input
                    id="rhf-name"
                    className="contact-form__input"
                    placeholder="Ваше ПІБ"
                    {...register('name', {
                        setValueAs: value => value.trim(),
                        required: 'Вкажіть ПІБ',
                        minLength: {
                            value: 2,
                            message: 'Мінімум 2 символи'
                        }
                    })}
                />

                <small style={{ color: 'red' }}>
                    {errors.name?.message}
                </small>
            </div>

            <div className="contact-form__item">
                <label
                    htmlFor="rhf-email"
                    className="contact-form__label"
                >
                    Email
                </label>

                <input
                    id="rhf-email"
                    type="email"
                    className="contact-form__input"
                    placeholder="you@example.com"
                    {...register('email', {
                        setValueAs: value => value.trim(),
                        required: 'Email обов’язковий',
                        pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: 'Некоректний email'
                        }
                    })}
                />

                <small style={{ color: 'red' }}>
                    {errors.email?.message}
                </small>
            </div>

            <div className="contact-form__item">
                <label
                    htmlFor="rhf-message"
                    className="contact-form__label"
                >
                    Повідомлення
                </label>

                <textarea
                    id="rhf-message"
                    className="contact-form__textarea"
                    placeholder="Ваше повідомлення"
                    {...register('message', {
                        setValueAs: value => value.trim(),
                        required: 'Вкажіть повідомлення',
                        minLength: {
                            value: 10,
                            message: 'Мінімум 10 символів'
                        }
                    })}
                />

                <small style={{ color: 'red' }}>
                    {errors.message?.message}
                </small>
            </div>

            <button
                className="contact-form__button"
                disabled={isSubmitting || status === 'loading' || secondsLeft > 0}
            >
                Надіслати (JSON)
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
