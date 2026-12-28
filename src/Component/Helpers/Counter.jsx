import { useState } from "react";
export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h5>{count}</h5>
      <button onClick={() => setCount(count + 1)}>click</button>
    </div>
  );
}
