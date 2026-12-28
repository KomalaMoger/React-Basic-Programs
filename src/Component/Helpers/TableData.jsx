import userdata from "../data/commondata.json";

export default function TableData() {
  return (
    <table>
      <thead>
        <tr>
          <th>title</th>
          <th>status</th>
        </tr>
      </thead>
      <tbody>
        {userdata.map((e) => {
          return (
            <tr>
              <td>{e.title}</td>
              <td>{e.status}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
