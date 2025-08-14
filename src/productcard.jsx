import React from "react";

export default function ProductCard({ image, name, price, description }) {
  const handleBuy = () => {
    console.log(`You clicked Buy Now for: ${name}`);
  };

  return (
    <div style={styles.card}>
      <img src={image} alt={name} style={styles.image} />
      <h2 style={styles.name}>{name}</h2>
      <p style={styles.price}>${price}</p>
      <p style={styles.description}>{description}</p>
      <button style={styles.button} onClick={handleBuy}>
        Buy Now
      </button>
    </div>
  );
}

const styles = {
  card: {
    width: "250px",
    padding: "15px",
    border: "1px solid #000000ff",
    borderRadius: "10px",
    textAlign: "center",
    boxShadow: "0px 4px 8px rgba(0,0,0,0.1)",
    backgroundColor: "#ebe3e3ff",
    margin: "auto",
  },
  image: {
    width: "100%",
    borderRadius: "8px",
  },
  name: {
    fontSize: "20px",
    margin: "10px 0 5px",
  },
  price: {
    fontWeight: "bold",
    color: "#28a745",
    marginBottom: "10px",
  },
  description: {
    fontSize: "14px",
    color: "#0a0303ff",
    marginBottom: "15px",
  },
  button: {
    backgroundColor: "#a80a0aff",
    color: "#fff",
    padding: "8px 12px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};
