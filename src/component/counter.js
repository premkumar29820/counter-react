import { useState, useEffect, useRef } from 'react';
import crazySound from "../sound/crazy.mp3";

const RADIUS = 100;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const LOOP = 10; // gauge completes one lap every 10 counts, like a combo meter

function Counter() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");
  const [action, setAction] = useState(""); // "increment" | "decrement" | "reset"

  // Reuse a single Audio instance instead of creating a new one every render
  const soundRef = useRef(null);
  if (!soundRef.current) {
    soundRef.current = new Audio(crazySound);
  }

  // Toggle a body class whenever the last action changes,
  // so the page background reacts to it (see styles.css: body.state-*)
  useEffect(() => {
    if (!action) return;
    document.body.classList.remove('state-increment', 'state-decrement', 'state-reset');
    document.body.classList.add(`state-${action}`);
  }, [action]);

  const increment = () => {
    setCount(count + 1);
    setMessage("");
    setAction("increment");
  };

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
      setMessage("");
      setAction("decrement");
    } else {
      setCount(0); // force the gauge/number back to zero
      setMessage("😂 Crazy! You can't go below zero!");
      setAction("decrement");
      soundRef.current.play();
    }
  };

  const reset = () => {
    setCount(0);
    setMessage("");
    setAction("reset");
  };

  const progress = (Math.abs(count) % LOOP) / LOOP;
  const dashOffset = CIRCUMFERENCE * (1 - progress);

  return (
    <div className="container">
      <h1>Counter</h1>

      <div className="gauge">
        <svg viewBox="0 0 220 220" width="220" height="220">
          <circle className="gauge-track" cx="110" cy="110" r={RADIUS} />
          <circle
            className="gauge-progress"
            cx="110"
            cy="110"
            r={RADIUS}
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
          />
        </svg>

        {message ? (
          <img
            className="gauge-gif"
            src="https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExZ2hhMHdjbHNodnQ2NXJlcXpoMjVkZjluYjJxbGFsY2F1eXB3dWF0NyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/JsKV3HRpmmbKRHXy5E/giphy.gif"
            alt="GIF"
          />
        ) : (
          <h2>{count}</h2>
        )}
      </div>

      <div className="buttons">
        <button className="increment" onClick={increment}>
          <span className="glyph">+</span>
          Inc
        </button>
        <button className="reset" onClick={reset}>
          <span className="glyph">⟲</span>
          Reset
        </button>
        <button className="decrement" onClick={decrement}>
          <span className="glyph">−</span>
          Dec
        </button>
      </div>

      <div className={`message-wrap ${message ? 'active' : ''}`}>
        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
}

export default Counter;