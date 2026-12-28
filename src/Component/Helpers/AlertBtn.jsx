export default function AlertBtn() {
  const user = [
    { id: 1, name: "komala", email: "komala@gmail.com" },
    { id: 2, name: "mamata", email: "mamat@gmail.com" },
  ];
  return (
    <ul>
      {user.map((ele, index) => {
        return (
          <div>
            <li key={index}>
              {ele.name}
              <button onClick={() => alert(`${ele.email}`)}>submit</button>
            </li>
          </div>
        );
      })}
    </ul>
  );
}
