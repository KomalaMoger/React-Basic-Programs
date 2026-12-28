import { useState } from "react";
import Swal from "sweetalert2";
import userData from "../data/commondata.json";
export default function AddRemoveCheck() {
  const [user, setUser] = useState(userData);
  const [title, setTitle] = useState("");

  // remove user
  const removeuser = async (selected) => {
    // const confirmRemove = window.confirm(
    //   `Are you sure you want to deleted ${selected.title}`,
    // );
    const result = await Swal.fire({
      title: "Are you sure?",
      text: `you want to remove ${selected.title}`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      const data = user.filter((ele) => ele.id !== selected.id);
      setUser(data);
      Swal.fire("Deleted!", "Your file has been deleted.", "success");
    }
  };

  // add user
  const addUser = (formData) => {
    const addData = {
      id: Date.now(),
      title: formData.get("title"),
      status: false,
    };
    setUser([...user, addData]);
    setTitle("");
  };

  // Update user
  const updateUser = (selectedUpdate) => {
    setTitle(selectedUpdate?.title || "");
    const confirmRemove = window.confirm(
      `Are you sure you want to update ${selectedUpdate.title}`,
    );
    if (confirmRemove) {
      setUser((prevUser) =>
        prevUser.map((task) =>
          task.id === selectedUpdate.id
            ? { ...task, status: !task.status }
            : task,
        ),
      );
    }
  };

  // checked user
  const handleChecked = (selectedData) => {
    setUser((prevUser) =>
      prevUser.map((task) =>
        task.id === selectedData.id ? { ...task, status: !task.status } : task,
      ),
    );
  };

  return (
    <>
      <ul>
        {user.map((item) => (
          <li key={item.id}>
            <span
              style={{
                color: item.status ? "#4c874c" : "red",
                fontWeight: "500",
                textDecoration: item.status ? "none" : "line-through",
              }}>
              {item.title}
            </span>
            <input
              type="checkbox"
              checked={item.status}
              onChange={() => {
                handleChecked(item);
              }}
            />
            <button onClick={() => removeuser(item)}>remove</button>
            <button onClick={() => updateUser(item)}>Update</button>
          </li>
        ))}
      </ul>
      <form action={addUser}>
        <label>username</label>
        <input
          type="text"
          name="title"
          value={title}
          placeholder="enter the title"
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit">add</button>
      </form>
    </>
  );
}
