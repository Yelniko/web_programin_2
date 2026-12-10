import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";

export function useNavigateCountdown() {
    const navigate = useNavigate();
    const [secondsLeft, setSecondsLeft] = useState(0);
    const timerRef = useRef(null);
    const mountedRef = useRef(false);

    const startCountdown = useCallback(
        (seconds, to, options = {}) => {
            if (!mountedRef.current) return;

            if (timerRef.current !== null) {
                clearInterval(timerRef.current);
                timerRef.current = null;
            }

            let remaining = Math.max(0, Math.ceil(seconds));
            setSecondsLeft(remaining);

            if (remaining === 0) {
                navigate(to, options);
                return;
            }

            timerRef.current = setInterval(() => {
                remaining -= 1;
                setSecondsLeft(remaining);

                if (remaining === 0) {
                    clearInterval(timerRef.current);
                    timerRef.current = null;
                    navigate(to, options);
                }
            }, 1000);
        },
        [navigate]
    );

    useEffect(() => {
        mountedRef.current = true;

        return () => {
            mountedRef.current = false;
            if (timerRef.current !== null) {
                clearInterval(timerRef.current);
                timerRef.current = null;
            }
        };
    }, []);

    return { secondsLeft, startCountdown };
}
