import React, { Component } from "react";
import { Link } from "react-router-dom";

class Navbar extends Component {
  constructor(props) {
    super(props);
    this.state = { title: "Mom's Clothing Store" };
  }

  componentDidMount() {
    console.log("Navbar Mounted");
  }

  render() {
    return (
      <div
        style={{
          padding: "15px",
          backgroundColor: "#333",
          color: "white",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <h2>{this.state.title}</h2>

        <div>
          <Link style={{ color: "white", margin: "0 10px" }} to="/">
            Home
          </Link>
          <Link style={{ color: "white", margin: "0 10px" }} to="/cart">
            Cart
          </Link>
          <Link style={{ color: "white", margin: "0 10px" }} to="/checkout">
            Checkout
          </Link>
        </div>
      </div>
    );
  }
}

export default Navbar;