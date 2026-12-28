import userData from "../data/userdata.json";
import { useState } from "react";
import Table from "react-bootstrap/Table";
export default function EnterShowerUser() {
  const [user, setUser] = useState(userData);

  const handlechange = (selected) => {
    // old method
    // const input = prompt("enter name");
    // const result = user.filter((data) => data.name !== input);
    // selected.name === input ? setUser(result) : alert("invalid name");

    // updated code
    const input = prompt(`enter name to confirm deletion:`);

    // Exit quietly if the user clicks "Cancel"
    if (input === null) return;

    // Trim whitespace and compare safely
    if (input.trim() === selected.name.trim()) {
      // Filter by unique ID if available, otherwise fall back to name
      setUser((prevUsers) =>
        prevUsers.filter((data) =>
          selected.id ? data.id !== selected.id : data.name !== selected.name,
        ),
      );
    } else {
      alert("Invalid name. Deletion canceled.");
    }
  };

  return (
    <>
      <Table>
        <thead>
          <tr>
            <td>#id</td>
            <td>name</td>
            <td>show</td>
          </tr>
        </thead>
        <tbody>
          {user.map((ele) => (
            <tr>
              <td>{ele.id}</td>
              <td>{ele.name}</td>
              <td>
                <button
                  style={{
                    background: "#4c874c",
                    color: "white",
                    outline: "none",
                    border: "none",
                    borderRadius: "3px",
                    margin: "2px 2px",
                    padding: "2px 9px",
                  }}
                  onClick={() => handlechange(ele)}>
                  show
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
}
