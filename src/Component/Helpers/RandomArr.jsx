import { useState } from "react";

export default function RandomArr() {
  const [random, setRandom] = useState("");
  const [arr, setArr] = useState([]);

  const handldeClick = () => {
    const Ran = Math.round(Math.random() * 100);
    setArr((arr) => [...arr, Ran]);
    setRandom(Ran);
  };
  return (
    <div>
      <h1 className="text-primary">{random}</h1>
      <button
        onClick={() => {
          handldeClick();
        }}>
        random
      </button>
      <ul>
        {arr.map((e) => {
          return <li className="text-success">{e}</li>;
        })}
      </ul>
    </div>
  );
}
