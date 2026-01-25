import { useState } from "react";
import viteLogo from "/vite.svg";
import reactLogo from "./assets/react.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [apiData, setApiData] = useState<any>(null);

  const callAPI = async (e: React.FormEvent) => {
    e.preventDefault();

    const formData = new FormData(e.target as HTMLFormElement);
    const nameInput = formData.get("nameInput") as string;

    const queryParams = new URLSearchParams({
      name: nameInput || "kartik",
    });

    const apiResponse = await fetch(
      `http://localhost:8080/user?${queryParams}`,
    );

    const data = await apiResponse.json();
    setApiData(data);
  };

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank" rel="noopener">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank" rel="noopener">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>

      {apiData && apiData.id && (
        <div>
          <h3>Data from API:</h3>
          <p>ID: {apiData.id}</p>
          <p>Name: {apiData.name}</p>
        </div>
      )}

      <form onSubmit={callAPI}>
        <input id="nameInput" type="text" placeholder="Type your name" />
        <button type="submit">Submit</button>
      </form>

      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
