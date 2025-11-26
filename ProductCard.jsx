import React from "react";

function ProductCard({ item }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "15px",
        textAlign: "center",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
        background: "#fff"
      }}
    >
      <img
        src={item.images?.[0]}
        alt={item.title}
        style={{
          width: "100%",
          height: "180px",
          objectFit: "cover",
          borderRadius: "10px"
        }}
      />

      <h3>{item.title}</h3>
      <p style={{ fontWeight: "bold", marginBottom: "8px" }}>${item.price}</p>

      <p style={{ fontSize: "14px", color: "#666" }}>
        {item.description?.substring(0, 80)}...
      </p>
    </div>
  );
}

export default ProductCard;
