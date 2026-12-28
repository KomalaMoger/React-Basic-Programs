import userdata from "../data/commondata.json";
export default function DataDisplay() {
  return (
    <>
      <div>
        {userdata.map((user) => {
          return (
            <h5 style={{ color: user.status ? "red" : "green" }}>
              {user.id}-{user.title}-{user.status}
            </h5>
          );
        })}
      </div>
    </>
  );
}
