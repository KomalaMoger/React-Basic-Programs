import { useState } from "react";
import SubmitBtn from "../CustomCompoent/SubmitBtn";
export default function FormData() {
  const [user, setUser] = useState(null);
  const handleSubmit = async (formData) => {
    const data = [formData.get("username"), formData.get("email")];

    // alternate
    // const { username, email, password } = Object.fromEntries(formData);
    // const data = { username, email, password };

    // Simulates a 2-second network request
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setUser(data);
  };
  console.log(user);
  return (
    <form action={handleSubmit}>
      <input type="text" placeholder="enter the name" name="username" />
      <br />
      <input type="email" placeholder="enter the email" name="email" />
      <SubmitBtn />
    </form>
  );
}
