import React, { useState } from "react";

export default function Profile() {
  const [showDetails, setShowDetails] = useState(true);
  const [theme, setTheme] = useState("light");

  const user = {
    name: "jojo ",
    description:
      "jojo is a software engineer with a passion for building interactive web apps. Loves coffee and cats.",
  };

  const themeStyles = {
    light: { backgroundColor: "#ffffff", color: "#000000" },
    dark: { backgroundColor: "#2b2b2b", color: "#f5f5f5" },
  };

  const switchTheme = (newTheme) => {
    if (newTheme === theme) return; 
    setTheme(newTheme);
  };

  return (
    <div
      style={{
        padding: 12,
        borderRadius: 6,
        ...themeStyles[theme],
      }}
    >
      <div style={{ marginBottom: 8 }}>
        <strong>{user.name}</strong>
      </div>

      <div style={{ marginBottom: 8 }}>
        <button onClick={() => setShowDetails((s) => !s)}>
          {showDetails ? "Hide Details" : "Show Details"}
        </button>
      </div>

      {/* conditional rendering of description */}
      {showDetails ? <p style={{ marginTop: 0 }}>{user.description}</p> : null}

      <div style={{ marginTop: 12 }}>
        <button
          onClick={() => switchTheme("light")}
          disabled={theme === "light"}
          style={{ marginRight: 8 }}
        >
          Light Mode
        </button>
        <button onClick={() => switchTheme("dark")} disabled={theme === "dark"}>
          Dark Mode
        </button>
      </div>
    </div>
  );
}
