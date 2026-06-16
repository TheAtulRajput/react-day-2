import React, { useState } from "react";

function TextUpdater() {
  const [text, setText] = useState("");

  return (
    <div>
      <input
        type="text"
        placeholder="Enter text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <h3>You typed: {text}</h3>
    </div>
  );
}

export default TextUpdater;