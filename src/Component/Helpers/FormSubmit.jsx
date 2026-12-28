import { useState } from "react";
export default function FormSubmit() {
  const [user, setUser] = useState({});
  const handleSubmit = (formData) => {
    const username = formData.get("username");
    const email = formData.get("email");
    const data = { username, email };
    setUser(data);
  };
  console.log(user);
  return (
    <>
      <form action={handleSubmit}>
        <label>username</label>
        <input type="text" name="username" />
        <br />
        <label>Email</label>
        <input type="email" name="email" />
        <br />
        <button>submit</button>
      </form>
    </>
  );
}
