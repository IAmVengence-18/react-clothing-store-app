import { Link } from "react-router-dom";

function Cart({ cart }) {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Cart</h1>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <p
              key={index}
              style={{
                borderBottom: "1px solid #ccc",
                padding: "10px"
              }}
            >
              {item.name} - ₹{item.price}
            </p>
          ))}

          <Link to="/checkout">
            <button
              style={{
                marginTop: "20px",
                padding: "10px",
                backgroundColor: "green",
                color: "white",
                border: "none",
                borderRadius: "5px"
              }}
            >
              Go to Checkout
            </button>
          </Link>
        </>
      )}
    </div>
  );
}

export default Cart;