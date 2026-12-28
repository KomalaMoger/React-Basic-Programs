import { useState } from "react";
export default function RandomNameRemove() {
  let data = ["komala", "rovina", "sachin", "dev"];
  const [user, setUser] = useState(data);
  const [name, setName] = useState("");

  const handleClick = () => {
    // Empty check (if (user.length === 0)): Stops the function early once everyone has been picked so name doesn't get overwritten with undefined.
    if (user.length === 0) return; // Prevent errors if the array is empty

    // Math.floor(Math.random() * user.length): Safely generates a whole number between 0 and user.length - 1, never -1 or user.length.
    const randomIndex = Math.floor(Math.random() * user.length);

    const randomUser = user[randomIndex];

    // const data = user.filter((task) => task !== ran);
    // Removes only the single picked item by index (safe even with duplicate names)
    // In JavaScript, the underscore _ is a naming convention for a parameter that you have to accept, even though you don't plan to use it.
    const remainingUsers = user.filter((_, index) => index !== randomIndex);

    setUser(remainingUsers);
    setName(randomUser);
  };

  return (
    <>
      <div>
        <span
          style={{ color: "#0a58ca", fontSize: "25px ", fontWeight: "600" }}>
          Removed name-{name ? name : "Click below to remove a name"}
        </span>
      </div>

      {user.length == 0 ? (
        "No more username"
      ) : (
        <ul>
          {user.map((items, index) => (
            <li key={index} style={{ color: "#4c874c", fontWeight: "500" }}>
              {items}
            </li>
          ))}
        </ul>
      )}

      <button onClick={handleClick}>draw</button>
    </>
  );
}
