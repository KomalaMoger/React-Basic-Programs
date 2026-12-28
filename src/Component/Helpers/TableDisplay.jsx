import { useState } from "react";
import Table from "react-bootstrap/Table";
import userData from "../data/commondata.json";
export default function TableDisplay() {
  const [user, setUser] = useState(userData);
  const handleChecked = (selected) => {
    setUser((prevUser) =>
      prevUser.map((task) =>
        task.id === selected.id ? { ...task, status: !task.status } : task,
      ),
    );
  };
  return (
    <>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>checkbox</th>
            <th>title</th>
            <th>status</th>
          </tr>
        </thead>
        <tbody>
          {user.map((task) => (
            <tr key={task.id}>
              <td>
                <input
                  type="checkbox"
                  checked={task.status}
                  onChange={() => handleChecked(task)}
                />
              </td>
              <td>{task.title}</td>
              <td>{task.status ? "completed" : "pending"}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
}
