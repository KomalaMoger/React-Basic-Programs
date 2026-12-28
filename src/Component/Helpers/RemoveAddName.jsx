import userData from "../data/commondata.json";
import Swal from "sweetalert2";

import { useState } from "react";
export default function RemoveAddName() {
  const [user, setUser] = useState(userData);

  // remove data
  const handleClick = async (selected) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: `you want to remove ${selected.title}`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    });
    // const confirmremove = window.confirm(
    //   `Are you sure you want to remove ${selected.title}`,
    // );
    if (result.confirmremove) {
      const data = user.filter((ele) => ele.id !== selected.id);
      setUser(data);
      Swal.fire("Deleted!", "Your file has been deleted.", "success");
    }
  };

  // add user
  const adduser = (formData) => {
    // console.log(formData.get("title"));
    const data = {
      id: Date.now(),
      title: formData.get("title"),
      status: false,
    };
    setUser((prevUser) => [...prevUser, data]);
  };

  // console.log(user);
  return (
    <>
      <div>
        <ul>
          {user.map((item) => (
            <li key={item.id}>
              <span>{item.title}</span>

              <button onClick={() => handleClick(item)}>remove</button>
            </li>
          ))}
        </ul>
      </div>

      <form action={adduser}>
        <label>Enter title</label>
        <input type="text" placeholder="enter the title" name="title" />
        <button type="submit">submit</button>
      </form>
    </>
  );
}
