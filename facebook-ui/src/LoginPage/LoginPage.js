import React, { useState } from "react";
import "./LoginPage.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/users/login",
        {
          email,
          password,
        }
      );

      // ✅ Save token
      localStorage.setItem("token", res.data.token);

      // ✅ Save user (optional but useful)
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert(res.data.message);

      // ✅ Redirect after login
      if (res.data.message === "Login successful") {
        navigate("/HeaderArea");
      }

    } catch (err) {
      console.log(err.response?.data);
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="Login">
      
      {/* Left side */}
      <div>
        <div className="facebooktext">facebook</div>

        <div className="title">
          Facebook helps you connect and share
          <br />
          with the people in your life.
        </div>
      </div>

      {/* Right side */}
      <div className="LoginContainer">

        <input
          type="text"
          placeholder="Email address"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="button" className="btn" onClick={loginUser}>
          Login
        </button>

        <div className="forget">
          <a href="Create Account">Forgotten password?</a>
        </div>

        <hr />

        <Link to="/register">
          <button>Create new account</button>
        </Link>

        <div className="page">
          <b>Create a Page</b> for a celebrity, brand or business.
        </div>

      </div>
    </div>
  );
}

export default LoginPage;