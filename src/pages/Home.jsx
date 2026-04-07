import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

function Home({ addToCart }) {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Products</h1>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center"
        }}
      >
        {products.map((item) => (
          <ProductCard
            key={item.id}
            product={item}
            addToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;