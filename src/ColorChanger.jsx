import React, { useState } from "react";

function ColorChanger() {
  const [color, setColor] = useState("white");

  return (
    <div
      style={{
        backgroundColor: color,
        padding: "20px",
        border: "1px solid black",
      }}
    >
      <h3>Selected Color: {color}</h3>

      <button onClick={() => setColor("red")}>Red</button>
      <button onClick={() => setColor("green")}>Green</button>
      <button onClick={() => setColor("blue")}>Blue</button>
    </div>
  );
}

export default ColorChanger;