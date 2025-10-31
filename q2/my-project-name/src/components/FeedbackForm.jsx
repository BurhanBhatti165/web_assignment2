import React, { useState } from "react";

export default function FeedbackForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedMessage) {
      alert("Please fill in both name and feedback message.");
      return;
    }

    // Log to console as requested
    console.log("Feedback submitted:", { name: trimmedName, message: trimmedMessage });

    // Clear inputs on successful submission
    setName("");
    setMessage("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ marginBottom: 8 }}>
        <label>
          Name:
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ marginLeft: 8 }}
          />
        </label>
      </div>

      <div style={{ marginBottom: 8 }}>
        <label>
          Feedback:
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            style={{ display: "block", width: "100%", marginTop: 6 }}
          />
        </label>
      </div>

      <div>
        <button type="submit">Submit</button>
      </div>
    </form>
  );
}
