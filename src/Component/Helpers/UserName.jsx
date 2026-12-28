import { useState } from "react";
export default function UserName() {
  const [name, setName] = useState("");
  const handleAction = (formData) => {
    const data = formData.get("username");
    setName(data);
  };
  return (
    <>
      <span>{name}</span>
      <form action={handleAction}>
        <label>username</label>
        <input type="text" name="username" />
        <button type="submit">submit</button>
      </form>
    </>
  );
}
