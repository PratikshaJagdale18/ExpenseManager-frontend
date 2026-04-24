import { useState } from "react";
import axios from "axios";
import "./Login.css"; // reuse same CSS
import bgImage from "./Images/loginimg.jpg";

function Register() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleRegister = async () => {
    try {
      await axios.post("http://localhost:8080/api/auth/signup", user);
      alert("Registration successful!");
      window.location.href = "/";
    } catch (err) {
      alert("Registration failed");
    }
  };

  return (
    <div className="login-container">
      
      {/* LEFT SIDE BACKGROUND */}
      <div
        className="left-panel"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></div>

      {/* RIGHT GLASS CARD */}
      <div className="right-panel">
        <div className="glass-card">
          <h1>Create Account</h1>
          <p>Start your journey with us</p>

          <input
            name="name"
            placeholder="Enter your name"
            onChange={handleChange}
          />

          <input
            name="email"
            placeholder="Enter your email"
            onChange={handleChange}
          />

          <input
            name="password"
            type="password"
            placeholder="Enter your password"
            onChange={handleChange}
          />

          <button onClick={handleRegister}>Register</button>

          <p className="register-text">
            Already have an account? <a href="/">Login</a>
          </p>
        </div>
      </div>

    </div>
  );
}

export default Register;