import userData from "../data/userdata.json";
import { useState } from "react";
export default function DeleteTableUser() {
  const [users, setUser] = useState(userData);
  const [email, setEmail] = useState("");

  const deleteUser = (e) => {
    e.preventDefault();
    // Case Sensitivity / Whitespace: If email comes from manual user typing, normalize both strings (email.trim().toLowerCase() !== data.email.toLowerCase())
    // so mismatches in capitalization or spaces don't prevent deletion.
    setUser((prevUsers) =>
      prevUsers.filter(
        (data) => email.trim().toLowerCase() !== data.email.toLowerCase(),
      ),
    );
    setEmail("");
  };
  return (
    <>
      <h2>user length-{users.length}</h2>
      <table>
        <thead>
          <tr>
            <th>id</th>
            <th>name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ marginTop: "10px" }}>
        <h4 style={{ color: "red" }}>delete user data</h4>
        <form onSubmit={deleteUser}>
          <label>Enter the email</label>
          <input
            type="email"
            placeholder="Enter the email"
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit">submit</button>
        </form>
      </div>
    </>
  );
}
