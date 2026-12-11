import { useEffect, useState } from "react";
import "./error_styling.css";

function Numbers() {
    const [count, setCount] = useState(0);
    const [message, setMessage] = useState(null);
    const [messageVisible, setMessageVisible] = useState(false);

    useEffect(() => {
        if (!message) return;
    
        setMessageVisible(true);
    
        const fadeTimer = setTimeout(() => setMessageVisible(false), 3000);
        const clearTimer = setTimeout(() => setMessage(null), 3300);
    
        return () => {
            clearTimeout(fadeTimer);
            clearTimeout(clearTimer);
        };
    }, [message]);
    
        const changeCount = (amount) => {
        const attemptedCount = count + amount;
        const newCount = Math.max(0, Math.min(100, attemptedCount));
        setCount(newCount);
        if (attemptedCount < 0) {
            setMessage({ text: "Count cannot go below 0." });
        }
        else if (attemptedCount > 100) {
            setMessage({ text: "Count cannot exceed 100." });
        }
        else {
            setMessage(null);
            setMessageVisible(false);
        }
    }

    return (
        <div>
            <h1>Count: {count}</h1>
            <p>Limit: 0 - 100</p>
            <button onClick={() => changeCount(-10)}>
                -10
            </button>

            <button onClick={() => changeCount(-5)}>
                -5
            </button>
             <button onClick={() => changeCount(-1)}>
                -1
            </button>
            
            <button onClick={() => changeCount(1)}>
                +1
            </button>

            <button onClick={() => changeCount(5)}>
                +5
            </button>

            <button onClick={() => changeCount(10)}>
                +10
            </button>
            <p
                className={`notice ${messageVisible ? "notice--visible" : ""}`}
                role="status"
            >
                {message ? message.text : ""}
            </p>
        </div>
    );
}

export default Numbers;