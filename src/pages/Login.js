import { useState } from "react";
import axios from "axios";
import "./Login.css";
import bgImage from "./Images/loginimg.jpg";

function Login() {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:8080/api/auth/login",
        user
      );

      const token = res.data.token;
      localStorage.setItem("token", token);

      window.location.href = "/dashboard";
    } catch (err) {
      alert("Login failed");
    }
  };

  return (
    <div className="login-container">
  
  {/* Left Side Background */}
  <div
    className="left-panel"
    style={{
      backgroundImage: `url(${bgImage})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}
  ></div>

  {/* Right Glass Card */}
  <div className="right-panel">
    <div className="glass-card">
      <h1>Welcome back</h1>
      <p>Please enter your details</p>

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

      <button onClick={handleLogin}>Login</button>

      <p className="register-text">
        Don’t have an account? <a href="/register">Register here</a>
      </p>
    </div>
  </div>

</div>
  );
}

export default Login;