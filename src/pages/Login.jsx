import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");   
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    fetch(`${process.env.REACT_APP_API_URL}/token/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: username,   
        password: password
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.access) {
          // 👇 access + refresh token localStorage এ save করো
          localStorage.setItem("access", data.access);
          localStorage.setItem("refresh", data.refresh);

          alert("Login successful!");
          navigate("/dashboard"); 
        } else {
          alert("Login failed: " + JSON.stringify(data));
        }
      })
      .catch(() => alert("Error connecting to server"));
  };

  return (
    <div className="bg-green-100 p-6 rounded-lg shadow-md max-w-md mx-auto">
      <h2 className="text-xl font-bold text-green-700 mb-4">Login</h2>
      <form onSubmit={handleLogin} className="space-y-4">
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full border p-2 rounded"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-2 rounded"
        />
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Login
        </button>
      </form>
    </div>
  );
}
