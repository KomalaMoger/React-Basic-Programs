import userData from "../data/userdata.json";
import { useState } from "react";
import Table from "react-bootstrap/Table";
export default function TabelShowUser() {
  const [user, setUser] = useState(userData);
  return (
    <>
      <Table>
        <thead>
          <tr>
            <th>#id</th>
            <th>username</th>
            <th>show</th>
          </tr>
        </thead>
        <tbody>
          {user.map((item) => {
            return (
              <tr>
                <td>{item.id}</td>
                <td>{item.name}</td>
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
                    onClick={() => alert(`${item.email}`)}>
                    show
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </Table>
    </>
  );
}
