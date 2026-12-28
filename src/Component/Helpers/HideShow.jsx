import { useState } from "react";
export default function HideShow() {
  const [show, setShow] = useState(false);
  return (
    <>
      <h1>{show && "hello world"}</h1>
      <button onClick={() => setShow(!show)}>{show ? "hide" : "show"}</button>
    </>
  );
}
