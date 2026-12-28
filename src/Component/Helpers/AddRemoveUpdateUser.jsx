import userdata from "../data/commondata.json";
import Swal from "sweetalert2";
import { useState } from "react";

export default function AddRemoveUpdateUser() {
  const [user, setUser] = useState(userdata);
  const [title, setTitle] = useState("");

  //   remove user
  const removeUser = async (selected) => {
    // const confirmremove = window.confirm(
    //   `Are you sure you want to remove ${selected.title}`,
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

  //   add user
  const addUser = (formData) => {
    const data = {
      id: Date.now(),
      title: formData.get("title"),
      status: false,
    };
    setUser([...user, data]);
    setTitle("");
  };

  //   update user
  const updateUser = async (selectedUpdate) => {
    // const confirmremove = window.confirm(
    //   `Are you sure?you want to update ${selectedUpdate.title}`,
    // );
    const result = await Swal.fire({
      title: "Are you sure?",
      text: `you want to update ${selectedUpdate.title}`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes,I want to update!",
    });
    if (result.confirmremove) {
      const updateData = user.map((task) => {
        if (task.id === selectedUpdate.id) {
          return { ...task, status: !task.status };
        } else {
          return { ...task };
        }
      });
      setUser(updateData);
      Swal.fire("Updated!", "Your file has been Updated.", "success");
    }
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
            <button onClick={() => removeUser(item)}>remove</button>
            <button onClick={() => updateUser(item)}>Update</button>
          </li>
        ))}
      </ul>
      <form action={addUser}>
        <label>username</label>
        <input
          text="type"
          name="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="enter the title"
        />
        <button type="text">Add</button>
      </form>
    </>
  );
}
