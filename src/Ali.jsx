import React from "react";

export default function Ali() {
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      background: "#f0f2f5",
      color: "#222",
      padding: "40px"
    }}>
      <div style={{
        background: "#fff",
        borderRadius: "12px",
        boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
        padding: "32px",
        maxWidth: "500px",
        width: "100%",
        textAlign: "center"
      }}>
        <img
          src="https://randomuser.me/api/portraits/men/32.jpg"
          alt="Ali"
          style={{
            width: "120px",
            height: "120px",
            borderRadius: "50%",
            marginBottom: "24px",
            objectFit: "cover",
            boxShadow: "0 2px 8px rgba(0,0,0,0.12)"
          }}
        />
        <h2 style={{ marginBottom: "12px" }}>Ali Ahmed</h2>
        <h4 style={{ color: "#555", marginBottom: "20px" }}>Frontend Developer</h4>
        <p style={{ fontSize: "1.1rem", marginBottom: "18px" }}>
          Ali is a passionate frontend developer with 4+ years of experience in building responsive and user-friendly web applications. He specializes in React, JavaScript, and modern CSS frameworks.
        </p>
        <p style={{ fontSize: "1rem", color: "#666" }}>
          Ali loves collaborating with teams, solving complex UI challenges, and continuously learning new technologies. In his free time, he enjoys photography and exploring new places.
        </p>
        <div style={{ marginTop: "24px" }}>
          <a
            href="mailto:ali.ahmed@email.com"
            style={{
              textDecoration: "none",
              color: "#1976d2",
              fontWeight: "bold",
              fontSize: "1rem"
            }}
          >
            Contact Ali
          </a>
        </div>
      </div>
    </div>
  )};