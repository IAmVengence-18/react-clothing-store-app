import PropTypes from "prop-types";

function ProductCard({ product, addToCart }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "15px",
        margin: "10px",
        width: "200px",
        textAlign: "center",
        boxShadow: "2px 2px 5px rgba(0,0,0,0.1)"
      }}
    >
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>

      <button
        style={{
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          padding: "8px 12px",
          borderRadius: "5px",
          cursor: "pointer"
        }}
        onClick={() => addToCart(product)}
      >
        Add to Cart 🛒
      </button>
    </div>
  );
}

ProductCard.propTypes = {
  product: PropTypes.object.isRequired,
  addToCart: PropTypes.func.isRequired,
};

export default ProductCard;