function Checkout({ cart }) {
  const handleOrder = () => {
    alert("Order Placed!");
    console.log(cart);
  };
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Checkout</h1>

      {cart.length === 0 ? (
      <p>Cart is empty</p>) : (cart.map((item, index) => (
      <p key={index}>
      {item.name} - ₹{item.price}
      </p>
        ))
      )}
      <h2>Total: ₹{total}</h2>



      <button
        disabled={cart.length === 0}
        onClick={handleOrder}
        style={{
          padding: "10px 20px",
          backgroundColor: "purple",
          color: "white",
          border: "none",
          borderRadius: "5px"
        }}
      >
        Place Order
      </button>
    </div>
  );
}

export default Checkout;