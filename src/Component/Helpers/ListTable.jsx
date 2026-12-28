import { useState } from "react";
import userdata from "../data/userdata.json";
import Table from "react-bootstrap/Table";

export default function ListTable() {
  const [user, setUser] = useState(userdata);
  // Single state manages both views, preventing impossible states (like both being true)
  const [viewmode, setViewmode] = useState("list");
  return (
    <>
      {/* Single dynamic heading instead of two conditional ones */}
      {/* <h1>{user.length}</h1> */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-evenly",
        }}>
        <label>
          <input
            type="radio"
            value="list"
            onChange={(e) => setViewmode(e.target.value)}
            checked={viewmode === "list"}
          />
          list view
        </label>
        <label>
          <input
            type="radio"
            value="table"
            onChange={(e) => setViewmode(e.target.value)}
            checked={viewmode === "table"}
          />
          table view
        </label>
      </div>
      {viewmode === "list" ? (
        <ul>
          {user.map((item) => (
            <li key={item.id}>
              {item.name}-{item.email}
            </li>
          ))}
        </ul>
      ) : (
        <Table
          style={{
            borderCollapse: "collapse",
          }}>
          <thead>
            <tr>
              <th>#id</th>
              <th>name</th>
              <th>email</th>
            </tr>
          </thead>
          <tbody>
            {user.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.email}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </>
  );
}
