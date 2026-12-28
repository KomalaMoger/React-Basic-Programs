import { useState, useEffect } from "react";
import userData from "../data/commondata.json";
export default function ProgressBar() {
  const [user, setUser] = useState(userData);
  const [taskpercent, setTaskpercent] = useState("");

  const handleProgress = (selected) => {
    const data = user.map((task) => {
      if (task.id === selected.id) {
        return { ...task, status: !task.status };
      } else {
        return task;
      }
    });
    setUser(data);
  };

  useEffect(() => {
    const completedCount = user.filter((taskuser) => taskuser.status).length;
    const percent = user.length >= 0 ? (completedCount / user.length) * 100 : 0;
    setTaskpercent(percent);
  }, [user]);

  // console.log(taskpercent);
  return (
    <>
      <div className="progress">
        <div
          className="progress-bar bg-success"
          role="progressbar"
          aria-valuemin="0"
          aria-valuemax="100"
          style={{ width: `${taskpercent}%` }}>
          {taskpercent}%
        </div>
      </div>
      <ul>
        {user.map((item) => (
          <li key={item.id}>
            <span
              style={{
                color: item.status ? "#4c874c" : "red",
                fontWeight: "500",
              }}>
              {item.title}
            </span>
            <input
              type="checkbox"
              checked={item.status}
              onChange={() => handleProgress(item)}
            />
          </li>
        ))}
      </ul>
    </>
  );
}
