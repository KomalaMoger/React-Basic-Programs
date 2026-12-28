import { useState } from "react";
import axios from "axios";
const baseUrl = `https://jsonplaceholder.typicode.com/users`;
export default function UserId() {
  const [user, setUser] = useState(null);

  const userIdAction = async (formData) => {
    const Id = formData.get("userid");
    // 1. Prevent empty requests
    if (!Id) {
      console.warn("User Id required");
      return;
    }
    try {
      const apiresponse = await axios.get(`${baseUrl}/${Id}`);
      setUser(apiresponse.data);
    } catch (err) {
      // Better error handling
      console.log("Failed to fetch user:", err.response?.data || err.message);
      setUser(null);
    }
  };
  console.log(user);
  return (
    <>
      <h4 style={{ color: "blue" }}>Get UserInfo</h4>
      <form action={userIdAction}>
        <label>Enter the UserId</label>
        <input type="number" name="userid" />
        <button>submit</button>
      </form>

      <div style={{ marginTop: "5px" }}>
        {!user ? (
          <span style={{ fontSize: "13px", color: "#9d790f" }}>
            Enter a User ID above to load profile details
          </span>
        ) : (
          <div className="userid-details">
            <p>Id-{user.id}</p>
            <p>Email-{user.name}</p>
            <p>City-{user.address?.city}</p>
            <p>phone-{user.phone}</p>
            <p>website-{user.website}</p>
            <p>Company-s{user.company?.name}</p>
          </div>
        )}
      </div>
    </>
  );
}
