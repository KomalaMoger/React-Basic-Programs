export default function Child({ color, setColor }) {
  return (
    <>
      <input
        type="text"
        value={color}
        onChange={(e) => setColor(e.target.value)}
      />
    </>
  );
}
