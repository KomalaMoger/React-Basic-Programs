import userdata from "../data/commondata.json";
export default function StrikeData() {
  return (
    <>
      <ul>
        {userdata.map((user) => {
          return (
            <li key={user.id}>
              <h6
                style={{
                  color: user.status ? "green" : "red",
                  textDecoration: user.status ? "none" : "line-through",
                }}>
                {user.title}
              </h6>
            </li>
          );
        })}
      </ul>
    </>
  );
}
