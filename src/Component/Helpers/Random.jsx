import { useState } from "react";

export default function Random() {
  const [random, setRandom] = useState(0);

  const handleclick = () => {
    const ran = Math.round(Math.random() * 100);
    setRandom(ran);
  };
  return (
    <div>
      <h1 className="text-success">{random}</h1>
      <button
        onClick={() => {
          handleclick();
        }}>
        random
      </button>
    </div>
  );
}
