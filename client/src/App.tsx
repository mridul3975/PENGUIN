import React, { useState } from "react";
import "./App.css";
import "./index.css";

function App() {
  const [response, setResponse] = useState("");

  function testSignup() {
    fetch("http://localhost:3000/user/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "test",
        email: "test9@gmail.com",
        password: "123456",
        age: 24,
      }),
      credentials: "omit",
    })
      .then((res) => res.json())
      .then((data) => setResponse(JSON.stringify(data)))
      .catch((err) => setResponse("Error: " + err.message));
  }

  function testlogin() {
    fetch("http://localhost:3000/user/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "test9@gmail.com",
        password: "123456",
      }),
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => setResponse(JSON.stringify(data)))
      .catch((err) => setResponse("Error: " + err.message));
  }

  function testGetuser() {
    fetch("http://localhost:3000/user", {
      method: "GET",
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => console.log(data));
  }

  return (
    <div className="bg-blue-100 min-h-screen flex flex-col items-center justify-start gap-4 p-4">
      <div>
        <h1>API Tester</h1>

        <button className="bg-white" onClick={testSignup}>
          Test Signup{" "}
        </button>
        <button className="bg-white" onClick={testlogin}>
          Test Login
        </button>
        <button className="bg-white" onClick={testGetuser}>
          Get User
        </button>

        <p>Response: {response}</p>
      </div>
    </div>
  );
}

export default App;
