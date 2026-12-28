import { useState } from "react";
export default function UpperCaseChar() {
  const [char, setChar] = useState("");

  return (
    <div>
      <h4>all letters are in capital</h4>
      <textarea
        type="text"
        value={char}
        onChange={(e) => setChar(e.target.value.toUpperCase())}
      />
    </div>
  );
}
