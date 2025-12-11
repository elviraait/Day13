import { useState } from "react";

function MyComponent() {
  const [name, setName] = useState();
  const [count, setCount] = useState(0);
  const [quantity, setQuantity] = useState(0);
  const [comment, setComment] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [shipping, setShipping] = useState("Delivery");
  const [shippingDate, setShippingDate] = useState();

  const changeName = () => {
    setName(event.target.value);
  };
  const incrementCount = () => {
    setCount(count + 1);
  };
  const changeNumber = () => {
    setQuantity(event.target.value);
  };

  const handleCommentChange = (event) => {
    setComment(event.target.value);
  };
  //
  return (
    <div>
      <h1>Hello, Vite!</h1>

      <input type="text" onChange={changeName} placeholder="Enter your name" />
      <p>Hello {name}</p>

      <br />

      <input type="number" onChange={changeNumber} />
      <p>Quantity: {quantity}</p>

      <textarea
        value={comment}
        placeholder="Enter your comment"
        onChange={handleCommentChange}
      ></textarea>
      <p>Your comment: {comment}</p>

      <select
        value={paymentMethod}
        onChange={(e) => setPaymentMethod(e.target.value)}
      >
        <option value="">Select Payment Method</option>
        <option value="cash">Cash</option>
        <option value="card">Card</option>
        <option value="paypal">PayPal</option>
        <option value="crypto">Crypto</option>
      </select>
      <p>Selected Payment Method: {paymentMethod}</p>

      <label>
        <input
          type="radio"
          value="Delivery"
          checked={shipping === "Delivery"}
          onChange={(e) => setShipping(e.target.value)}
        />
        Delivery
      </label>

      <label>
        <input
          type="radio"
          value="Pickup"
          checked={shipping === "Pickup"}
          onChange={(e) => setShipping(e.target.value)}
        />
        Pickup
      </label>
      <p>Shipping Method: {shipping}</p>

      <input
        type="date"
        onChange={(e) => setShippingDate(e.target.value)}
        value={shippingDate}
      />
      <p>Shipping Date: {shippingDate}</p>
    </div>
  );
}
export default MyComponent;
