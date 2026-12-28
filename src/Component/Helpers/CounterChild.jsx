import { useState } from "react";
export default function CounterChild() {
  const [char, setChar] = useState("");
  const handleChange = (e) => {
    setChar(e.target.value);
  };
  return (
    <>
      <Child char={char} handleChange={handleChange} />
    </>
  );
}
const Child = ({ handleChange, char }) => {
  return (
    <>
      {char && (
        <h1>
          {char}-{char && char.length}
        </h1>
      )}
      <input type="text" value={char} onChange={(e) => handleChange(e)} />
    </>
  );
};
