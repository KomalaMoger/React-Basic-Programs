import Table from "react-bootstrap/Table";
export default function GrandTotal() {
  const Lineitems = [
    { id: 1, name: "KL", price: 150, quantity: 2 },
    { id: 2, name: "TN", price: 250, quantity: 1 },
  ];
  let GrandTotal = 0;
  Lineitems.map((items) => (GrandTotal += items.price * items.quantity));

  // 1. First item (2 Books at ₹300 each):
  // 	• 300 * 2 = 600
  // 	• Grandtotal becomes 0 + 600 (600).
  // 2. Second item (3 Pens at ₹50 each):
  // 	• 50 * 3 = 150

  return (
    <>
      <Table>
        <thead>
          <tr>
            <th>#id</th>
            <th>name</th>
            <th>price</th>
            <th>Quantity</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {Lineitems.map((items) => (
            <tr>
              <td>{items.id}</td>
              <td>{items.name}</td>
              <td>{items.price}</td>
              <td>{items.quantity}</td>
              <td>{items.price * items.quantity}</td>
            </tr>
          ))}
        </tbody>
      </Table>
      <h5>GrandTotal={GrandTotal}</h5>
    </>
  );
}
