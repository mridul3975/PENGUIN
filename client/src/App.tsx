import { useState } from "react";

function App() {
  const [response, setResponse] = useState("");

  const SERVER_URL = import.meta.env.VITE_SERVER_URL as string;
  if (!SERVER_URL)
    throw new Error(
      "VITE_SERVER_URL is not defined in the environment variables.",
    );

  function testSignup() {
    fetch(`${SERVER_URL}/user/signup`, {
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
      .catch((err) => setResponse(`Error: ${err.message}`));
  }

  function testlogin() {
    fetch(`${SERVER_URL}/user/login`, {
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
      .catch((err) => setResponse(`Error: ${err.message}`));
  }

  function testGetuser() {
    fetch(`${SERVER_URL}/user`, {
      method: "GET",
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => console.log(data));
  }

  return (
    <div className="bg-zinc-900 text-zinc-200 min-h-screen flex flex-col items-center justify-start gap-4 p-4">
      <div>
        <h1>API Tester</h1>

        <button type="button" className="" onClick={testSignup}>
          Test Signup{" "}
        </button>
        <button type="button" className="" onClick={testlogin}>
          Test Login
        </button>
        <button type="button" className="" onClick={testGetuser}>
          Get User
        </button>

        <p>Response: {response}</p>
      </div>
    </div>
  );
}

export default App;
