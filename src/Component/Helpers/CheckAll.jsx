import { useState } from "react";
import userData from "../data/commondata.json";

export default function CheckAll() {
  const [user, setUser] = useState(userData);
  const [checkedAll, setCheckedAll] = useState(false);

  const handleChecked = (selected) => {
    setUser((prevUser) =>
      prevUser.map((ele) =>
        ele.id === selected.id ? { ...ele, status: !ele.status } : ele,
      ),
    );
  };

  const handleCheckAll = () => {
    setCheckedAll(!checkedAll);
    checkedfuncAll();
  };

  const checkedfuncAll = () => {
    if (!checkedAll) {
      const userdata = user.map((task) => {
        if (!task.status) {
          return { ...task, status: true };
        } else {
          return { ...task };
        }
      });
      setUser(userdata);
    } else {
      const userdata = user.map((task) => {
        if (!task.status) {
          return { ...task };
        } else {
          return { ...task, status: false };
        }
      });
      setUser(userdata);
    }
  };

  return (
    <>
      <h5>Mark all completed</h5>
      <table>
        <thead>
          <tr style={{ color: "#4c874c", fontWeight: "500" }}>
            <th>
              <input
                type="checkbox"
                onChange={handleCheckAll}
                checked={checkedAll}
              />
            </th>
            <th>id</th>
            <th>title</th>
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
      </table>
    </>
  );
}
