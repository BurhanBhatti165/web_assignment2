import React, { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const [stepInput, setStepInput] = useState("1");

  // parse step and ensure at least 1
  const step = Math.max(1, parseInt(stepInput, 10) || 1);

  const increment = () => {
    setCount((prev) => prev + step);
  };

  const decrement = () => {
    setCount((prev) => Math.max(0, prev - step));
  };

  return (
    <div>
      <div style={{ marginBottom: 8 }}>
        <strong>Count:</strong> {count}
      </div>

      <div style={{ marginBottom: 12 }}>
        <label style={{ marginRight: 8 }}>
          Step:
          <input
            type="number"
            min="1"
            value={stepInput}
            onChange={(e) => setStepInput(e.target.value)}
            style={{ width: 80, marginLeft: 6 }}
          />
        </label>
      </div>

      <div>
        <button onClick={increment} style={{ marginRight: 8 }}>
          +{step}
        </button>
        <button onClick={decrement} disabled={count === 0}>
          -{step}
        </button>
      </div>
    </div>
  );
}
