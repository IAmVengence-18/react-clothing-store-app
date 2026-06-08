import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";

function Home({ addToCart }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState(""); 
  const [products, setProducts] = useState([]);
  const addProduct = async () => {
    try{
      const response = await axios.post("http://localhost:5000/products", {
        name,
        price: Number(price)
      });
      console.log("Product added:", response.data);
      setProducts([...products, response.data]);
      setName("");
      setPrice("");
    } catch (error) {
      console.error("Error adding product:", error);
    }
  }
  useEffect(() => {  
    axios.get("http://localhost:5000/products")
      .then((response) => {
        setProducts(response.data);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
      });
  }, []);

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Products</h1>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Product Name" />
      <input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Product Price" />
      <button onClick={addProduct}>Add Product</button>
      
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