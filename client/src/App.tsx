import { useState } from "react";
import "./App.css";

function App() {
  const [formType, setFormType] = useState<"Login" | "Signup">("Login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (formType === "Login") {
      //call login API
    } else {
      //call SIgnup API
    }
  }

  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      <h2>{formType === "Login" ? "Login" : "Signup"}</h2>
      <form onSubmit={handleSubmit}>
        {formType === "Signup" && (
          <div>
            <label>Username:</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
        )}
        <div>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">
          {formType === "Login" ? "Login" : "Signup"}
        </button>
      </form>
      <p>
        {formType === "Login"
          ? "Don't have an account?"
          : "Already have an account?"}
        <button
          onClick={() => setFormType(formType === "Login" ? "Signup" : "Login")}
        >
          {formType === "Login" ? "Signup" : "Login"}
        </button>
      </p>
    </div>
  );
}

export default App;
