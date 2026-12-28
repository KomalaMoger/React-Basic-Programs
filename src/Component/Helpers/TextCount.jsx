import { useState } from "react";
export default function TextCount() {
  const [char, setChar] = useState("");

  return (
    <>
      {char && (
        <h1
          style={{
            color: "#4c874c",
          }}>
          {char}-{char && char.length}
        </h1>
      )}
      <input type="text" onChange={(e) => setChar(e.target.value)} />
    </>
  );
}
