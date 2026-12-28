import userData from "../data/userdata.json";
import { useState } from "react";
export default function RemoveName() {
  const [user, setUser] = useState(userData);
  const handleClick = (selected) => {
    const confirmremove = window.confirm(
      `Are you sure you want to remove ${selected.name}`,
    );
    if (confirmremove) {
      setUser((prevUser) =>
        prevUser?.filter((item) => item.id !== selected.id),
      );
    }
  };

  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "200px",
        }}>
        <ul>
          {user.map((data) => (
            <li key={data.id}>
              <span>
                {data.name}-{data.email}
              </span>
              <button
                onClick={() => {
                  handleClick(data);
                }}>
                remove
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
