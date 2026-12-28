import { useState } from "react";
export default function FormDataLength() {
  const [username, setUsername] = useState("");

  const handleSubmit = (formData) => {
    const data = formData.get("username");
    console.log(data, "data");
  };

  return (
    <form action={handleSubmit}>
      <label>username</label>
      <input
        type="text"
        onChange={(e) => setUsername(e.target.value)}
        name="username"
      />
      <input type="submit" />
      <br />
      <span>username-length-{username.length}</span>
    </form>
  );
}
