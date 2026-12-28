import { useState } from "react";
export default function CharWord() {
  const [text, setText] = useState("");

  // Derive values directly on render instead of storing them in state
  const charCount = text.length;

  // Accurate Word Counting: Your original text.split(" ").length - 1 only counted spaces,
  //  which breaks if a user types multiple spaces, tabs, or newlines.
  //  Using text.trim().split(/\s+/)handles all whitespace properly and returns 0 when the box is empty.

  const wordCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;

  // The pattern /\s+/ is a JavaScript regular expression (regex) that matches one or more whitespace characters in a row.
  // When passed to .split(), it breaks a string into an array of words wherever any gap appears.

  return (
    <>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something..."
      />
      <p>Characters: {charCount}</p>
      <p>Words: {wordCount}</p>
    </>
  );
}
