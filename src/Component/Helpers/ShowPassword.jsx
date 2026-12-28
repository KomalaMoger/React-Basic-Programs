import { useState } from "react";
import { useFormStatus } from "react-dom";

export default function ShowPassword() {
  // Updated code 2026
  //   Initialized user as an array useState([]), then updated it with an object setUser(data).
  //    Initialize it as null or an empty object instead
  const [user, setUser] = useState(null);
  const [checked, setChecked] = useState(false);

  const handleChange = (e) => {
    setChecked(e.target.checked);
  };

  const handleAction = async (formData) => {
    // alternate
    // const username = formData.get("username");
    // const email = formData.get("email");
    // const password = formData.get("password");

    // alternate
    // Object.fromEntries() is a built-in JavaScript method that transforms a list of key-value pairs into a new plain object.
    // It acts as the inverse of Object.entries().
    const { username, email, password } = Object.fromEntries(formData);

    // alternate
    // const [username, email, password] = ["username", "email", "password"].map(
    //   (key) => formData.get(key),
    // );

    const data = { username, email, password };

    // Simulates a 2-second network request
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setUser(data);
  };
  console.log(user);
  return (
    <>
      <form action={handleAction}>
        <label>Username</label>
        <input type="text" name="username" required />
        <br />

        <label>Email</label>
        <input type="email" name="email" required />
        <br />

        <label>Password</label>
        <input type={checked ? "text" : "password"} name="password" required />

        <label>
          <input type="checkbox" checked={checked} onChange={handleChange} />
          Show password
        </label>
        <br />

        <SubmitBtn />
      </form>
    </>
  );
}

function SubmitBtn() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending}>
      {pending ? "Logging in..." : "Log In"}
    </button>
  );

  // OLD CODE-2025

  // const [username, setUsername] = useState("");
  // const [password, setPassword] = useState("");
  // const [show, setShow] = useState(false);
  // let formData;
  // const handleChangeInput = (e) => {
  //   setUsername(e.target.value);
  // };
  // const handleChangePassword = (e) => {
  //   setPassword(e.target.value);
  // };
  // const handleCheckbox = (e) => {
  //   setShow(!show);
  // };
  // const handelSubmit = () => {
  //   formData = {
  //     username: username,
  //     password: password,
  //   };
  //   console.log(formData, "formData");
  // };
  // return (
  //   <form onSubmit={handelSubmit}>
  //     <label>username</label>
  //     <input
  //       type="text"
  //       onChange={(e) => {
  //         handleChangeInput(e);
  //       }}
  //     />
  //     <br />
  //     <label>password</label>
  //     <input
  //       type={show ? "text" : "password"}
  //       onChange={(e) => {
  //         handleChangePassword(e);
  //       }}
  //     />
  //     <br />
  //     <label>showpassword</label>
  //     <input
  //       type="checkbox"
  //       onChange={(e) => {
  //         handleCheckbox(e);
  //       }}
  //     />
  //     <input type="submit" />
  //   </form>
  // );
}
