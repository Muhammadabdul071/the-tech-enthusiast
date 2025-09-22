import React from "react";

const Romaisa = () => {
    return (
        <div style={{ maxWidth: 600, margin: "40px auto", padding: 24, boxShadow: "0 2px 8px rgba(0,0,0,0.1)", borderRadius: 8 }}>
            <h1>Romaisa's Details</h1>
            <img
                src="https://via.placeholder.com/150"
                alt="Romaisa"
                style={{ borderRadius: "50%", marginBottom: 24 }}
            />
            <ul style={{ listStyle: "none", padding: 0, fontSize: 18 }}>
                <li><strong>Name:</strong> Romaisa Khan</li>
                <li><strong>Age:</strong> 22</li>
                <li><strong>Email:</strong> romaisa@example.com</li>
                <li><strong>Location:</strong> Lahore, Pakistan</li>
                <li><strong>Profession:</strong> Web Developer</li>
            </ul>
            <p style={{ marginTop: 24 }}>
                Romaisa is a passionate web developer with experience in React, JavaScript, and UI/UX design. She enjoys building modern, responsive web applications and learning new technologies.
            </p>
        </div>
    );
};

export default Romaisa;