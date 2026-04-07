function Checkout({ cart }) {
  const handleOrder = () => {
    alert("Order Placed!");
    console.log(cart);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Checkout</h1>

      <button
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